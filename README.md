# Hit Combination

A Telugu cinema card game for 2 to 8 players, each on their own phone. Everything lives in one file, `index.html`.

## Put it online with GitHub Pages (about 5 minutes, free)

1. Sign in at github.com and click **New repository**. Name it, for example, `hit-combination`, set it to **Public**, and click **Create repository**.
2. On the new repo page, click **uploading an existing file**, drag in `index.html` (and this README if you like), then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then click **Save**.
4. Wait a minute and refresh that page. It shows your link, something like `https://YOUR-USERNAME.github.io/hit-combination/`.

To update the game later, upload the new `index.html` to the same repo. Pages redeploys on its own.

## Playing

- One person opens the link, types a name and taps **Open a table**. They get a 5-letter room code and a **Copy link** button.
- Everyone else opens the link (or the copied invite link), types a name and the code, and taps **Join**.
- The host picks the mode, can fill empty seats with bots, and taps **Start**.
- The host's phone runs the game, so the host keeps the page open until the game ends. If someone drops out, a bot covers their seat until they rejoin with the same name.

Phones connect directly to each other through PeerJS's free public relay, so nobody needs an account. On a few strict networks (some office or college Wi-Fi) the direct connection can fail; mobile data usually works.

There is also a **Pass one phone around** option on the same page for playing on a single device.

## Rules in short

Play a card that worked on the same film as the face-up card (acted in, directed or composed it) and type the film from memory. If the built-in list of 374 films confirms it, it goes through. If not, the other players get 20 seconds to accept or reject it, and you never vote on your own claim. First to empty their hand wins. The page's Rules tab explains all 7 modes.
