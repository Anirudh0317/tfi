/* Run a game's host logic in Node without a browser.
   const {cfg, room} = require('./harness')('emoji.html');
   const R = room(4, {rounds:2});            // 4 players p0..p3, p0 hosts; calls cfg.start
   R.act('p1','guess',{text:'pokiri'});      // run an action as player p1 (then views are rebuilt)
   R.tick(); R.view('p2'); R.render('p2');   // tick, a player's view, and the html they would see
   R.toasts                                  // messages sent with R.tell
   R.advance(ms)                             // move the clock forward (Date.now is faked) */
const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=function(file){
  const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).pop();
  let now=1.8e12;
  const FakeDate=class extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}};
  const ctx={console,setTimeout,clearTimeout,setInterval:()=>0,Date:FakeDate,Math,JSON,Set,Map,Object,Array,String,Number,
    location:{search:'',href:'http://x/'},document:{getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[]},toasts:[]};
  ctx.window=ctx;ctx.toast=m=>ctx.toasts.push(m);vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..','data.js'),'utf8'),ctx);
  let cfg;ctx.Game=c=>{cfg=c;return{}};
  vm.runInContext(inline,ctx);
  function room(n,opts={}){
    const players=Array.from({length:n},(_,i)=>({id:'p'+i,name:'Player'+i,on:true}));
    const R={cfg,pid:'p0',role:'host',players,G:null,V:null,opts,skew:0,toasts:ctx.toasts,solo:n===1};
    R.ids=()=>players.map(p=>p.id);R.name=id=>(players.find(p=>p.id===id)||{}).name||'Someone';
    R.on=id=>!!(players.find(p=>p.id===id)||{}).on;R.isHost=()=>R.pid==='p0';
    R.until=ms=>now+ms;R.left=u=>Math.max(0,u-now);R.timer=u=>`<b>${Math.ceil(R.left(u)/1000)}</b>`;
    R.tell=(id,m)=>ctx.toasts.push(id+': '+m);R.update=()=>{};R.draw=()=>{};
    R.act=(id,type,d={})=>{cfg.action(R,id,type,d);JSON.stringify(R.G);return R};
    R.tick=()=>cfg.tick?cfg.tick(R):false;
    R.view=id=>JSON.parse(JSON.stringify(cfg.view(R,id)));
    R.render=id=>{const old=R.pid;R.pid=id;R.V=R.view(id);const h=cfg.render(R);R.pid=old;return h};
    R.advance=ms=>{now+=ms;return R};
    R.G=cfg.start(R,opts);JSON.stringify(R.G);
    return R;
  }
  return{cfg,room,ctx};
};
