# Your 12-Day Birthday Game Boy Calendar — Step by Step

No coding needed. You only ever edit **config.js**, and drop files into **photos/** and **videos/**.

## 1. Fill in the details (config.js)
Open `config.js` in any text editor (Notepad / TextEdit is fine). Change:
- `herName`, `fromName`
- `unlockMode` — `"all"` (everything open at once, current setting) or `"daily"` (one day unlocks per day starting at `startDate`).
- Each gift's `title`, `blurb` (a sentence or two), `sprite` (pixel icon), and `caption` for the photo.
Keep the "quotes" and commas exactly as they are.

## 2. Add your videos (photos are already in)
- Videos: save as `videos/day1.mp4` … `videos/day12.mp4` (phone videos are fine; **under ~1 minute each** loads fastest).
- Photos: already chosen from Lauren's folder (`photos/day1.jpg` … `day12.jpg`). To swap one, replace the file with the same name. They get an 8-bit look; tapping a photo shows the real one.
- Missing a file? It shows "COMING SOON" — nothing breaks.

## 3. Preview it on your computer
Double-click `index.html`. (To see all 12 days unlocked for testing, use the hosted link and add `?unlock=all` to the end.)

## 4. Put it online so you can share it (free, ~2 minutes)
1. Go to **https://app.netlify.com/drop** and make a free account.
2. Drag the whole **birthday-calendar** folder onto the page.
3. You get a link like `https://something.netlify.app`. Rename it in Site settings → "Change site name" (e.g. `hannahs-21st`).
4. Send her that link. On a phone, the **SHARE** button on the Game Boy opens the share sheet (text, AirDrop, etc.). On a computer it copies the link.
To update later (new videos), drag the folder onto the same site's "Deploys" page again.

**Privacy:** anyone with the link can see the photos and videos, so only send it to people you trust.
**Tip for iPhone/Android:** open the link → Share → "Add to Home Screen" and it becomes an app icon.

## Controls
D-pad / arrow keys = move · A / Enter = select · B / Esc = back · HOME = menu · SHARE = send link
