# AYESHA — MY FOREVER | New Year 2027

A lightweight, mobile-first, static celebration website made for Ayesha by Tariq.

## Run locally
No build tools or backend are required.
1. Extract the ZIP.
2. Open `index.html` in a browser, or serve the folder with a local static server.
3. Edit `content.js` to change names, the note, captions, and the 10 message cards.

## Add photos
Put your own optimized `.webp`, `.avif`, `.jpg`, or `.png` images in `assets/photos/`.
Then edit the `memories` array in `content.js`, for example:
```js
{ image: "assets/photos/our-photo.webp", caption: "A caption you choose." }
```
The current gallery intentionally uses placeholders; no real photos or memories are invented.

## Publish publicly
### GitHub Pages
1. Create a GitHub repository and upload the extracted project files.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then Save.
5. GitHub will provide a public URL after deployment.

### Vercel
1. Sign in to Vercel and choose **Add New → Project**.
2. Import the GitHub repository containing these files.
3. Choose **Other** / static site; leave the build command empty and set output directory to `.`.
4. Deploy. Vercel will provide a public shareable URL.

## Notes
- Countdown target: 2027-01-01 00:00:00 Asia/Dhaka (UTC+06:00).
- After the target time, the countdown switches to `HAPPY NEW YEAR 2027` and never becomes negative.
- Audio is an original, simple synthesized chime and only starts after the visitor taps the sound control. Browsers may require a user gesture.
- Reduced-motion preferences are respected.
- This static version uses CSS-based 3D-inspired effects rather than WebGL, to keep it smooth on lower-powered Android phones.
- The Google Fonts import requires an internet connection; system fallbacks are included.
- This is a starter release. Test the deployed URL on your own Android and iPhone before sharing.
