A LITTLE PLACE CALLED YOU ♡ — how to customise

RUN IT: double-click index.html (or run `python3 -m http.server` in this folder and open localhost:8000).
DEPLOY: upload the whole folder to Netlify Drop, GitHub Pages or Vercel (free).

MUSIC: replace assets/background.mp3 with your own file (same name).
PHOTOS: put files in assets/photos/ and add a line to the MEDIA array at the top of script.js:
  { type:"photo", src:"assets/photos/photo3.jpg", caption:"Your caption" },
VIDEOS: put files in assets/videos/ and add:
  { type:"video", src:"assets/videos/video5.mp4", poster:"assets/videos/video5.jpg", caption:"Your caption" },
  (poster = optional thumbnail image; keep videos as .mp4 H.264 for phones)
REMOVE: delete its line. REORDER: move the line.
TEXT: letters are in index.html; cards and sticky notes are the CARDS / NOTES arrays in script.js.
Section 8 background: FOREVER_BG in script.js.
