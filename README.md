# TFI Party Games

Seven Telugu cinema party games for 2 to 8 players, each on their own phone. Live at https://anirudh0317.github.io/tfi/

| Game | Players | What it is |
|---|---|---|
| Hit Combination | 2–8 | Card matching: play a star who worked on the same film as the face-up card and name the film. 7 modes. |
| Producer Auction | 3–8 | Bid ₹100 crore on a hero, heroine, villain, comedian, director and music director. Real past pairings score big. |
| Duplicate Fan | 4–8 | Everyone has the same film except one duplicate. Clues, then vote out the fake. |
| Brahmi Number | 1–8 | Link two stars through films and co-stars, typed from memory. Shortest chain wins. |
| Masala Story | 3–8 | Fill a masala story's blank with a star card and a twist; the producer picks the best. |
| Emoji Cinema | 3–8 | Describe a film in emojis only; first to type the title scores. |
| Release Clash | 3–8 | Five festivals, three theatres: release alone for the whole pot, clash and only the strongest earns. |

## Playing online

One person opens a game, types a name and taps **Open a table** to get a 5-letter room code and an invite link. Everyone else opens the link (or the game and the code) on their own phone, types a name and joins. The host's phone runs the game; if anyone reloads, the page reconnects them to the same table. Phones connect through PeerJS's free public relay, so nobody needs an account. On some strict office or college Wi-Fi the connection can fail; mobile data usually works.

Films are never picked from a menu: anything you name is typed from memory and checked against a hand-built list of 374 films from 2005 on. The list has gaps, so in Hit Combination the other players vote on claims it cannot confirm.

## Files

- `index.html`: the game menu
- `combination.html`, `auction.html`, `duplicate.html`, `brahmi.html`, `masala.html`, `emoji.html`, `clash.html`: one page per game
- `data.js`: the 150 cards, the film list, photo credits and shared helpers
- `net.js`: online rooms (host, join, reconnect, save on reload)
- `tfi.css`: shared look
- `test/harness.js`: runs a game's logic in Node for testing

## Updating the site

Edit the files and push to `main`; GitHub Pages redeploys in about a minute.

Card photos come from Wikimedia Commons under free licences, credited on each card's details and on the Hit Combination rules page.
