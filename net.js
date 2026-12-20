/* Online rooms shared by the Telugu cinema party games.
   One phone opens a table and runs the game; the others join with a 5-letter code.
   Phones talk directly through PeerJS's free public relay, so nobody needs an account.
   Each device remembers its table, so a reload reopens (host) or rejoins (player).

   A game calls Game({...}) with:
     id, title, te (Telugu title), blurb, rules[], min, max, solo (bool), lateJoin (bool)
     options(R) -> html for host-only settings (ids are read by readOptions)
     readOptions() -> plain object
     optionsText(opts) -> short summary shown to players in the lobby
     start(R, opts) -> G            (host only; R.ids() lists players at the table)
     action(R, pid, type, data)     (host only; change R.G)
     tick(R) -> true if G changed   (host only; runs every second)
     view(R, pid) -> what that player may see (plain JSON)
     render(R) -> html for the game screen, from R.V (this device's view)
     ui: {actName(el, R)}           (local click handlers; anything else is sent as an action)
*/
(function(){
const {esc}=TFI;
const $=s=>document.querySelector(s);
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let toastT;
function toast(m){const t=$('#toast');if(!t)return;t.textContent=m;t.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',3200)}
const rid=n=>Array.from({length:n},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.random()*31|0]).join('');
const randCode=()=>Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');
const cleanName=s=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,16);
const fresh=t=>t&&Date.now()-t<6*3600e3;

window.toast=toast;window.store=store;
window.Game=function(cfg){
  const KH='tfi-'+cfg.id+'-host',KC='tfi-'+cfg.id+'-client',PREFIX='tfi-party-'+cfg.id+'-';
  let pid=store.get('tfi-pid');if(!pid){pid=rid(10);store.set('tfi-pid',pid)}
  const R={cfg,pid,role:null,code:'',players:[],G:null,V:null,opts:{},skew:0,status:'',peer:null,conns:{},host:null,solo:false};
  const qp=(new URLSearchParams(location.search).get('room')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
  window.R=R;

  /* ---------- helpers games use ---------- */
  R.ids=()=>R.players.map(p=>p.id);
  R.name=id=>(R.players.find(p=>p.id===id)||{}).name||'Someone';
  R.on=id=>!!(R.players.find(p=>p.id===id)||{}).on;
  R.isHost=()=>R.role==='host';
  R.myName=()=>cleanName(store.get('tfi-name'))||'';
  R.until=ms=>Date.now()+ms;                        // host: a deadline ms from now
  R.left=until=>Math.max(0,until+R.skew-Date.now()); // any device: ms left on a host deadline
  R.timer=until=>`<b data-until="${until}">${Math.ceil(R.left(until)/1000)}</b>`;
  R.tell=(id,m)=>{if(id===R.pid)return toast(m);const c=R.conns[id];if(c&&c.open)c.send({t:'toast',m})};
  R.act=(a,d={})=>{
    if(R.role==='host')return handleAct(R.pid,a,d);
    if(R.host&&R.host.open)R.host.send({t:'act',a,d});else toast('Not connected to the host yet.');
  };

  /* ---------- host side ---------- */
  function handleAct(id,a,d){
    if(!R.G)return;
    try{cfg.action(R,id,String(a),d&&typeof d==='object'?d:{})}catch(e){console.error(e)}
    R.update();
  }
  const lastSent={};
  R.update=()=>{
    if(R.role!=='host')return draw();
    if(!R.solo)store.set(KH,{code:R.code,players:R.players.map(p=>({id:p.id,name:p.name})),G:R.G,opts:R.opts,t:Date.now()});
    else store.set(KH,{solo:true,players:R.players.map(p=>({id:p.id,name:p.name})),G:R.G,opts:R.opts,t:Date.now()});
    const players=R.players.map(p=>({id:p.id,name:p.name,on:p.on}));
    R.players.forEach(p=>{
      if(p.id===R.pid)return;
      const V=R.G?cfg.view(R,p.id):null;
      const body=JSON.stringify({V,players,opts:R.opts});
      if(lastSent[p.id]===body)return;
      const c=R.conns[p.id];if(c&&c.open){lastSent[p.id]=body;c.send({t:'state',V,players,opts:R.opts,now:Date.now()})}
    });
    R.V=R.G?cfg.view(R,R.pid):null;
    draw();
  };
  function hostOpen(tries=0,keep=null){
    if(!window.Peer){toast('Online play could not load. Check the internet connection.');return}
    closePeer();
    Object.assign(R,{role:'host',code:keep||randCode(),status:keep?'Reopening your table…':'Opening the table…',solo:false});
    const me=R.players.find(p=>p.id===R.pid);
    if(me){me.on=true;me.name=R.myName()||me.name}else R.players.unshift({id:R.pid,name:R.myName(),on:true});
    const peer=R.peer=new Peer(PREFIX+R.code.toLowerCase());
    peer.on('open',()=>{R.status=keep?'Table reopened. Players are reconnecting…':'';R.update();if(keep)setTimeout(()=>{if(R.status.startsWith('Table reopened')){R.status='';draw()}},6000)});
    peer.on('connection',conn=>{
      conn.on('data',d=>onHostData(conn,d));
      conn.on('close',()=>dropConn(conn));conn.on('error',()=>dropConn(conn));
    });
    peer.on('disconnected',()=>{try{peer.reconnect()}catch(e){}});
    peer.on('error',e=>{
      if(e.type==='unavailable-id'&&keep&&tries<10){R.status='Reopening your table…';draw();return setTimeout(()=>hostOpen(tries+1,keep),2500)}
      if(e.type==='unavailable-id'&&tries<3)return hostOpen(tries+1);
      if(['network','server-error','socket-error','socket-closed'].includes(e.type)&&tries<10){R.status='Connection dropped. Retrying…';draw();return setTimeout(()=>hostOpen(tries+1,R.code),3000)}
      R.status='Connection problem ('+e.type+'). Try opening the table again.';draw();
    });
    R.update();
  }
  function onHostData(conn,d){
    if(!d||typeof d!=='object')return;
    if(d.t==='hello'){
      const id=String(d.pid||'').slice(0,20)||rid(10),name=cleanName(d.name)||'Player';
      let p=R.players.find(x=>x.id===id);
      if(!p&&R.G&&!R.G.over){
        p=R.players.find(x=>!x.on&&x.name===name&&x.id!==R.pid);
        if(!p&&!cfg.lateJoin){conn.send({t:'reject',m:'A game is already running at this table. Join when the host starts the next one.'});return}
      }
      if(!p){
        if(R.players.length>=(cfg.max||8)){conn.send({t:'reject',m:`This table is full (${cfg.max||8} players).`});return}
        p={id,name,on:true};R.players.push(p);
        if(R.G&&cfg.onJoin)cfg.onJoin(R,id);
      }
      const old=R.conns[p.id];if(old&&old!==conn)try{old.close()}catch(e){}
      p.on=true;p.name=name;conn._pid=p.id;R.conns[p.id]=conn;delete lastSent[p.id];
      R.update();return;
    }
    if(d.t==='act'&&conn._pid)handleAct(conn._pid,d.a,d.d);
  }
  function dropConn(conn){
    const id=conn._pid;if(!id||R.conns[id]!==conn)return;
    delete R.conns[id];delete lastSent[id];
    const p=R.players.find(x=>x.id===id);
    if(p){if(R.G&&!R.G.over)p.on=false;else R.players=R.players.filter(x=>x!==p)}
    if(R.G&&cfg.onLeave)cfg.onLeave(R,id);
    R.update();
  }
  setInterval(()=>{if(R.role==='host'&&R.G&&cfg.tick){let ch=false;try{ch=cfg.tick(R)}catch(e){console.error(e)}if(ch)R.update()}},1000);

  /* ---------- player side ---------- */
  let retryT=null;
  function join(code,tries=0){
    if(!window.Peer){toast('Online play could not load. Check the internet connection.');return}
    clearTimeout(retryT);closePeer();
    Object.assign(R,{role:'client',code,status:tries?'Lost the host. Reconnecting…':'Connecting…'});
    store.set(KC,{code,t:Date.now()});
    const retry=()=>{if(R.role!=='client'||R.code!==code)return;if(tries>=40){R.status='Could not reach the host. Check the code, or ask the host to reopen the table.';return draw()}
      R.status='Lost the host. Reconnecting…';draw();retryT=setTimeout(()=>join(code,tries+1),3000)};
    const peer=R.peer=new Peer();
    peer.on('open',()=>{
      const conn=R.host=peer.connect(PREFIX+code.toLowerCase(),{reliable:true});
      conn.on('open',()=>{tries=0;R.status='';conn.send({t:'hello',pid:R.pid,name:R.myName()});draw()});
      conn.on('data',onClientData);
      conn.on('close',()=>{if(R.host===conn){R.host=null;retry()}});
    });
    peer.on('error',e=>{
      if(e.type==='peer-unavailable'&&!tries&&!R.V&&!R.players.length){R.status=`No table with code ${code}. Check the code with your host.`;store.del(KC);R.role=null;return draw()}
      retry()});
    draw();
  }
  function onClientData(d){
    if(!d||typeof d!=='object')return;
    if(d.t==='state'){R.V=d.V;R.players=Array.isArray(d.players)?d.players:[];R.opts=d.opts||{};R.skew=Date.now()-(+d.now||Date.now());draw();return}
    if(d.t==='toast')return toast(String(d.m||'').slice(0,200));
    if(d.t==='reject'){store.del(KC);closePeer();Object.assign(R,{role:null,V:null,players:[]});R.status=String(d.m||'').slice(0,200);draw()}
  }
  function closePeer(){try{R.peer&&R.peer.destroy()}catch(e){}R.peer=null;R.host=null;R.conns={}}
  function leave(){
    clearTimeout(retryT);store.del(KH);store.del(KC);closePeer();
    Object.assign(R,{role:null,code:'',players:[],G:null,V:null,status:'',solo:false});draw();
  }

  /* ---------- screens ---------- */
  function lobbyHTML(){
    const st=R.status?`<p class="msg">${esc(R.status)}</p>`:'';
    const rules=`<details class="netbox" style="margin-top:14px" ${R.role?'':'open'}><summary><b>How to play ${esc(cfg.title)}</b></summary><ol>${cfg.rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></details>`;
    if(!R.role){
      const nm=esc(R.myName());
      const joinB=`<div class="netbox"><h3>Join a table</h3><label>Your name <input type="text" id="name-join" maxlength="16" value="${nm}" placeholder="e.g. Sita" autocomplete="nickname"></label><label>Room code <input type="text" id="room-code" maxlength="5" value="${esc(qp)}" placeholder="K7QXM" style="text-transform:uppercase" autocomplete="off" data-enter="join"></label><button class="btn red" data-act="join">Join</button></div>`;
      const hostB=`<div class="netbox"><h3>Open a table</h3><p class="note">You host on this phone. ${cfg.min>1?`Needs ${cfg.min} to ${cfg.max} players.`:`1 to ${cfg.max} players.`}</p><label>Your name <input type="text" id="name-host" maxlength="16" value="${nm}" placeholder="e.g. Ravi" autocomplete="nickname"></label><button class="btn gold" data-act="host">Open a table</button>${cfg.solo?' <button class="btn" data-act="solo">Practise solo</button>':''}</div>`;
      return`${heroHTML()}<div class="wrap"><div class="netgrid">${qp?joinB+hostB:hostB+joinB}</div>${st}${rules}</div>`;
    }
    const names=R.players.map(p=>`<li>${esc(p.name)}${p.id===R.players[0]?.id?' (host)':''}${p.id===R.pid?' · you':''}${p.on===false?' · away':''}</li>`).join('');
    const n=R.players.length;
    if(R.role==='client')return`${heroHTML()}<div class="wrap"><div class="netbox"><p>Room code</p><p class="code">${esc(R.code)}</p>${st}<h3>At the table (${n})</h3><ol>${names}</ol>${cfg.optionsText?`<p>${esc(cfg.optionsText(R.opts||{}))}</p>`:''}<p class="msg">Waiting for the host to start…</p><button class="btn" data-act="leave">Leave</button></div>${rules}</div>`;
    const link=location.href.split('#')[0].split('?')[0]+'?room='+R.code;
    return`${heroHTML()}<div class="wrap"><div class="netbox">${R.solo?'<h3>Solo practice</h3>':`<p>Room code</p><p class="code">${esc(R.code)}</p>${st}
      <p>Friends open this page and type the code, or send them the link:</p>
      <div class="act"><input type="text" readonly id="room-link" value="${esc(link)}" aria-label="Invite link"><button class="btn" data-act="copy">Copy link</button></div>`}
      <h3 style="margin-top:16px">At the table (${n}/${cfg.max})</h3><ol>${names}</ol>
      ${cfg.options?`<div class="opts">${cfg.options(R)}</div>`:''}
      <div class="act"><button class="btn gold" data-act="start" ${n<cfg.min&&!R.solo?'disabled':''}>Start ${esc(cfg.title)}</button><button class="btn" data-act="leave">${R.solo?'Back':'Close table'}</button></div>
      ${n<cfg.min&&!R.solo?`<p class="note">Waiting for at least ${cfg.min} players.</p>`:''}</div>${rules}</div>`;
  }
  function heroHTML(){return`<section class="ghero"><div class="wrap"><p class="te">${esc(cfg.te||'')}</p><h1>${esc(cfg.title)}</h1><p class="lead">${esc(cfg.blurb)}</p></div></section>`}
  function gameHTML(){
    const chips=R.players.map(p=>`<span class="seat ${p.on===false?'out':''}">${esc(p.name)}${p.id===R.pid?' <small>(you)</small>':''}${p.on===false?' <span class="bot">away</span>':''}</span>`).join('');
    const foot=R.V&&R.V.over&&R.role==='host'?`<div class="act" style="margin-top:14px"><button class="btn gold" data-act="again">Play again</button><button class="btn" data-act="lobby">Back to lobby</button></div>`:R.V&&R.V.over?'<p class="note">Waiting for the host to start another game.</p>':'';
    const quit=R.role==='host'?`<button class="btn" data-act="${R.solo?'leave':'lobby'}" style="margin-left:auto">${R.solo?'Quit':'End game'}</button>`:'<button class="btn" data-act="leave" style="margin-left:auto">Leave</button>';
    return`<div class="wrap"><div class="gamehead"><h2>${esc(cfg.title)}</h2>${R.solo?'':`<span class="chip2">Room ${esc(R.code)}</span>`}${R.status?`<span class="msg">${esc(R.status)}</span>`:''}${quit}</div><div class="seats">${chips}</div>${cfg.render(R)}${foot}</div>`;
  }
  function draw(){
    const app=$('#app');if(!app)return;
    const f=document.activeElement&&document.activeElement.id;const vals={};
    app.querySelectorAll('input[id],textarea[id]').forEach(e=>{if(e.type!=='checkbox'&&e.type!=='radio')vals[e.id]=e.value});
    app.innerHTML=R.V?gameHTML():lobbyHTML();
    Object.entries(vals).forEach(([id,v])=>{const e=document.getElementById(id);if(e&&!e.readOnly&&e.dataset.fresh==null)e.value=v});
    if(f){const e=document.getElementById(f);if(e){e.focus();try{e.setSelectionRange(e.value.length,e.value.length)}catch(x){}}}
    tickClocks();
  }
  R.draw=draw;
  function tickClocks(){document.querySelectorAll('[data-until]').forEach(e=>{e.textContent=Math.ceil(R.left(+e.dataset.until)/1000)})}
  setInterval(tickClocks,250);

  /* ---------- events ---------- */
  function needName(which){const e=$('#name-'+which);const v=cleanName(e&&e.value);if(!v){toast('Type your name first, so the table knows who you are.');e&&e.focus();return false}store.set('tfi-name',v);return true}
  const BASE={
    host:()=>{if(needName('host')){R.players=[];R.G=null;hostOpen()}},
    join:()=>{if(!needName('join'))return;const c=($('#room-code')?.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<4)return toast('Type the room code your host sees.');R.players=[];R.V=null;join(c)},
    solo:()=>{if(!needName('host'))return;closePeer();Object.assign(R,{role:'host',solo:true,code:'',players:[{id:R.pid,name:R.myName(),on:true}],G:null});R.update()},
    leave:()=>leave(),
    copy:()=>{const i=$('#room-link');const ok=()=>toast('Link copied. Send it to your friends.');if(navigator.clipboard)navigator.clipboard.writeText(i.value).then(ok,()=>{i.select();toast('Select the link and copy it.')});else{i.select();toast('Select the link and copy it.')}},
    start:()=>{if(R.role!=='host')return;const on=R.players.filter(p=>p.on!==false);if(on.length<cfg.min&&!R.solo)return toast(`Needs at least ${cfg.min} players.`);R.players=on;R.opts=cfg.readOptions?cfg.readOptions():{};R.G=cfg.start(R,R.opts);R.update()},
    again:()=>BASE.start(),
    lobby:()=>{if(R.role!=='host')return;R.G=null;R.players=R.players.filter(p=>p.on!==false);R.update()}
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
    const a=b.dataset.act;
    if(BASE[a])return BASE[a](b);
    if(cfg.ui&&cfg.ui[a])return cfg.ui[a](b,R);
    const d={...b.dataset};delete d.act;R.act(a,d);
  });
  document.addEventListener('keydown',e=>{
    const a=e.target.dataset&&e.target.dataset.enter;if(e.key!=='Enter'||!a)return;
    e.preventDefault();const b=document.querySelector(`[data-act="${a}"]`);if(b)b.click();else if(BASE[a])BASE[a]();
  });
  document.addEventListener('change',e=>{if(R.role==='host'&&!R.G&&cfg.readOptions&&e.target.closest('.opts')){R.opts=cfg.readOptions();R.update()}});
  addEventListener('beforeunload',e=>{if(R.role==='host'&&!R.solo&&R.G&&!R.G.over){e.preventDefault();e.returnValue=''}});

  /* ---------- boot: restore a saved table ---------- */
  const h=store.get(KH),c=store.get(KC);
  if(h&&fresh(h.t)&&!(qp&&h.code&&qp!==h.code)){
    R.players=(h.players||[]).map(p=>({...p,on:p.id===R.pid}));R.G=h.G||null;R.opts=h.opts||{};
    if(h.solo){Object.assign(R,{role:'host',solo:true});R.update()}
    else if(h.code)hostOpen(0,h.code);
  }else if(c&&fresh(c.t)&&c.code&&(!qp||qp===c.code))join(c.code,0);
  else draw();
  return R;
};
})();
