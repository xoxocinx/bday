# Aziel's 1st Birthday Invitation

Edit your details at the top of `script.js` (the `CONFIG` block). Everything else updates automatically.

## Folder layout (exact names, including spaces and lowercase)
```
index.html  style.css  script.js  README.md
assets/images/image 1.png   (main photo)
assets/images/image 2.png   assets/images/image 3.png   assets/images/image 4.png
assets/audio/love.mp3
```
**The photos and music are NOT included.** Upload your own original files with these exact names.

## Publish on GitHub Pages
1. Sign in at github.com, click **+** > **New repository**. Name it (e.g. `aziel-birthday`), choose **Public**, click **Create repository**.
2. Click **uploading an existing file**. Drag in `index.html`, `style.css`, `script.js`, `README.md`. Click **Commit changes**.
3. Click **Add file > Create new file**. In the name box type `assets/images/placeholder.txt` (typing `/` makes folders), add any text, commit. Then open `assets/images/` and click **Add file > Upload files**; drag in your 4 photos named exactly `image 1.png` ... `image 4.png`. Commit. (You can delete placeholder.txt afterwards.)
4. Repeat for audio: create `assets/audio/placeholder.txt`, then upload `love.mp3` into `assets/audio/`.
5. Go to **Settings > Pages**. Under **Build and deployment**, Source: **Deploy from a branch**. Branch: **main**, folder: **/ (root)**. Click **Save**.
6. Wait 1-2 minutes, refresh the Pages screen. Your link appears at the top: `https://YOUR-USERNAME.github.io/aziel-birthday/`.

## Test it
- Open the link on your phone and desktop. Loading screen, then the envelope.
- Check all four photos: main photo (twice: invitation and final section) plus 3 in the gallery. A missing photo means a filename/folder typo.
- Tap the envelope: the music should start at the same moment. If it doesn't, tap anywhere on the screen and it will start.
- Scroll through all sections: the music must keep playing without restarting.
- Test "Save invitation as image" on the published link (it may fail if opened as a local file).

## Notes
- **RSVP**: GitHub Pages can't store responses. Create a free form endpoint (e.g. Formspree), paste its URL into `rsvpEndpoint`. Until then the site honestly says RSVP is unavailable.
- **Thank-you screen**: after the party set `thankYou.enabled` to `true`.
- File names are case-sensitive on GitHub: `love.mp3`, `image 1.png`.
