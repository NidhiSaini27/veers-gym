# Strength Studio

## Run locally
1. Extract the ZIP archive.
2. Open the `strength-studio` folder itself in VS Code (the folder containing `package.json`).
3. In the VS Code terminal, run `npm install`.
4. Run `npm run dev`.
5. Open the exact `http://localhost:....` URL printed in the terminal.

Do not double-click `index.html`; Vite/React needs to be started through the terminal.

If you still see a blank page, open browser DevTools with F12, click Console, and share the first red error.

## Add your reels
Copy the reel videos (.mp4) into `src/reels/`. See the note in that folder.


## Instagram reels

The homepage carousel uses the three Instagram reel URLs in `src/config.js`.
Cards rotate automatically; hover or keyboard focus pauses the carousel. Instagram
controls playback inside each embedded card, so visitors may need to tap Play.
Instagram can restrict embeds in some browsers or privacy settings; the Open reel
link takes visitors directly to the original post.
