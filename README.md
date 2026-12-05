# 💕 Our Little World

A mobile-first romantic scrapbook website for Fatima — pure HTML, CSS and vanilla JavaScript. No build step, no backend, no frameworks. Just open `index.html`.

---

## 📁 Folder Structure

```
our-little-world/
  index.html              ← Open this in a browser
  data.js                 ← ALL content lives here (edit this!)
  css/
    style.css             ← Design variables, layout, components
    animations.css        ← All keyframe animations
  js/
    app.js                ← Navigation, rendering, lightbox, counters
    utils.js              ← Helper functions
  media/
    photos/               ← Memory photos (.jpg, .webp)
    videos/               ← Video files (.mp4)
    wedding/              ← AI wedding images
    music/                ← Background music (song.mp3)
  assets/
    fatima-calligraphy.png  ← ★ Her name as calligraphy artwork (see below)
    icons/                ← Optional extra SVG icons
```

---

## 🎨 Calligraphy Name Artwork

The hero shows her name as a **calligraphy artwork PNG** using a CSS mask. This lets you use your own Arabic/Urdu calligraphy image and recolor it with CSS gradients.

### How it works
1. The site loads `assets/fatima-calligraphy.png` using a JavaScript Image preload.
2. If the file **exists** → it's applied as a CSS `mask-image`, filled with a bright gold-to-pink gradient and a glowing `drop-shadow` animation.
3. If the file is **missing** → the text "فاطمہ" renders in `Aref Ruqaa` calligraphy font with a pink glow — the hero is never empty.

### Preparing your PNG
- Format: **transparent PNG** (the calligraphy strokes should be white or any light colour on a transparent background)
- Size: at least **800×300 px** at 2× for crispness (the site uses `min(82vw, 400px)` width)
- The CSS mask fills the transparent areas, so only the stroke shape is visible
- Place it at: `assets/fatima-calligraphy.png`

### Adjusting aspect ratio
If your image is taller or wider than expected, edit `css/style.css`:
```css
.hero-calligraphy-name {
  aspect-ratio: 3 / 1;  /* ← change this to match your PNG's width:height ratio */
}
```
For example, if your PNG is 600×400, use `aspect-ratio: 3 / 2`.

### Changing the colour theme
In `data.js`:
```js
nameStyle: "gold",   // → gold → blush → white-pink gradient
// nameStyle: "pink", // → deep pink → blush → white-pink gradient
```

---

## 🌐 Single-Page Structure

All sections are stacked vertically in one long scrollable page. The bottom navigation **smooth-scrolls** to each section:

| Section ID | Nav Button    |
|------------|---------------|
| `#home`    | Home          |
| `#memories`| Memories      |
| `#notes`   | Notes         |
| `#foryou`  | For You       |
| `#names`   | More → Her Names |
| `#videos`  | More → Videos |
| `#moments` | More → Special Moments |
| `#history` | More → Our History |
| `#wedding` | More → Our Wedding |

Direct links work too: `index.html#wedding` scrolls straight to the Wedding section.

A **scroll-spy** highlights the correct nav button as you scroll, and updates the URL hash. A **floating ♡ button** appears after scrolling past the hero and returns to the top.

---

## 🚀 Preview Locally

**Option A — Just open the file:**
```
Double-click index.html
```
Works in Chrome and Edge. Note: Chrome blocks `file://` audio, so music needs a local server.

**Option B — Local server (recommended):**
```bash
# Python
python -m http.server 8080
# → open http://localhost:8080

# Node / npx
npx serve .
# → open http://localhost:3000
```

---

## ✏️ How to Edit Content

Open `data.js` — everything is in one place, fully commented.

### Change the basics
```js
config: {
  startDate:  new Date(2024, 2, 15),  // March 15 2024 (month is 0-indexed!)
  meetDate:   new Date(2025, 11, 25), // Set to null to hide countdown
  nameImage:  "assets/fatima-calligraphy.png",
  nameStyle:  "gold",   // "gold" or "pink"
  musicSrc:   "media/music/song.mp3",
  passcode:   "",       // set e.g. "1234" for the soft diary lock
}
```

### Add a photo
1. Copy your file to `media/photos/memory1.jpg`
2. In `data.js` → `photos` array, set `src`:
```js
{ src: "media/photos/memory1.jpg", caption: "Our first hello", date: "12 March 2024", time: "09:30 PM" }
```

### Add a video
```js
// Native MP4:
{ src: "media/videos/video1.mp4", poster: "", youtube: "", title: "...", date: "...", time: "..." }

// YouTube (unlisted, use video ID):
{ src: "", poster: "", youtube: "dQw4w9WgXcQ", title: "...", date: "...", time: "..." }
```

### Add a nickname
```js
{ name: "Bubu", tag: "my fav", note: "Your Roman Urdu paragraph here." }
// tag: "my fav" | "my loved one" | ""
```

---

## 🖼️ Media Tips

### Photos
- Resize to **max 1600px** wide. Use [Squoosh.app](https://squoosh.app) or:
  ```bash
  cwebp input.jpg -q 85 -o output.webp
  ```

### Videos
- Compress to **720p MP4 (H.264)**:
  ```bash
  ffmpeg -i input.mov -vf scale=1280:-2 -crf 28 output.mp4
  ```
- For long videos, upload to YouTube (unlisted) and use the `youtube` field.

### Music
- MP3, under **5MB**. Fails silently if missing.

---

## 🔒 Passcode (Soft Lock)

Set `passcode: "1234"` in `data.js`. ⚠️ **Not real security** — anyone who opens `data.js` can see it. It's a sweet diary gate only.

---

## 🌐 Deploy for Free

### Netlify (Fastest — drag and drop)
1. Go to [netlify.com](https://netlify.com) → sign up free
2. Drag the `our-little-world/` folder onto the deploy area
3. Live instantly at e.g. `https://random-name.netlify.app`

### GitHub Pages
1. Push to a GitHub repository
2. **Settings → Pages → Source: main → / (root)**
3. Live at `https://yourusername.github.io/our-little-world/`

---

## 🎨 Customizing Colors

All colors are CSS variables in `css/style.css`:
```css
:root {
  --bg:         #0b0b0d;   /* Main background */
  --pink:       #f4b6c2;   /* Primary accent */
  --pink-glow:  #ff6fa8;   /* Name glow color */
  --gold:       #d4a96a;   /* Wedding section gold */
  --lavender:   #c3aee0;   /* Lavender accent */
}
```
Change any variable and it updates everywhere instantly.

---

## ♿ Accessibility

- All images have `alt` text · All interactions have `aria-label`
- Touch targets minimum **44px** · Visible focus states
- `prefers-reduced-motion` respected — animations disabled, static glow kept

---

*Yeh sirf ek website nahi — yeh ek dil ki baat hai. 💕*
