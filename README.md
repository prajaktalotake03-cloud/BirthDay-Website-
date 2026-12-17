# A LOVE STORY WRITTEN IN THE STARS ❤️

A dark romantic, cinematic 7-scene birthday surprise web experience built with HTML5, CSS3, Vanilla JavaScript, and GSAP.

## Project Structure

```
Birthday website/
├── index.html          # Main 7-scene cinematic experience
├── style.css           # Dark romantic burgundy/rose-gold styling & animations
├── script.js           # Interactive scenes, audio, lightbox, typewriter & effects
├── config.js           # All personalizable names, messages, poem, photos & music
├── assets/
│   ├── images/         # 6 SVG placeholder memories (replace with your own photos)
│   ├── music/          # romantic-theme.wav (replace with your own .mp3 or .wav)
│   └── fonts/          # Optional local fonts folder
└── README.md
```

## Quick Start (VS Code Live Server)

1. Open this folder (`Birthday website`) in **VS Code**.
2. Install the **Live Server** extension (if not already installed).
3. Right-click `index.html` and choose **"Open with Live Server"** (or click **Go Live** in the bottom status bar).

## Easy Personalization (`config.js`)

Open `config.js` and edit any field — no changes to HTML, CSS, or JS required:

- **`boyfriendName`**: His name (displayed in Scene 2 `"HAPPY BIRTHDAY [HIS NAME] ❤️"`).
- **`yourName`**: Your name (displayed in Scene 7 `"Forever yours, [YOUR NAME]"`).
- **`birthdayDate`**: Displayed in the top header badge.
- **`musicFile`**: Path to your background song in `assets/music/` (e.g., `"assets/music/our-song.mp3"`).
- **`personalMessages`**:
  - `introLine1`, `introLine2`, `introLine3` (Scene 1)
  - `birthdaySubtitle`, `birthdayWishGranted` (Scene 2)
  - `loveLetter` (Scene 4 typewriter letter)
  - `reasons` (Scene 6 — 10 clickable reason cards)
  - `finalMessage` (Scene 7 — final surprise message)
  - `secretHearts` (Hidden floating heart notes across the screen)
- **`poem`**: Array of stanzas for Scene 5. Devanagari/Marathi Unicode text is supported out of the box (using `Noto Sans Devanagari`) so you can easily paste your Marathi poem!
- **`memoryPhotos` & `photoCaptions`**: Add your photos inside `assets/images/` and update their paths, titles, captions, and dates.

## Features Included

- **Loading Screen** with beating crimson/rose-gold heart
- **7 Interactive Scenes** with smooth transitions, progress bar, dot navigation, Previous/Next buttons, and keyboard arrows (`←` / `→` / `Esc`)
- **Background Music Player** with Play/Pause, Mute/Unmute, and animated equalizer (starts only after user interaction)
- **Scene 1**: Starfield, shooting stars, moonlight glow, and `"ENTER MY UNIVERSE ❤️"`
- **Scene 2**: Floating balloons, 3-tier birthday cake, 5 individually clickable candles, `"MAKE A WISH 🎂"` confetti & wish banner, plus `"Relight Candles"`
- **Scene 3**: 6-card memory gallery with hover effects and full-screen lightbox (Prev/Next/Close/Keyboard)
- **Scene 4**: 3D animated envelope, crimson wax seal, textured parchment paper, typewriter letter & replay
- **Scene 5**: Glowing red rose, falling rose petals, line-by-line fade-in poem & replay
- **Scene 6**: 10 interactive 3D flip cards with heart bursts, counter, Reveal All & Reset Cards
- **Scene 7**: 3D animated gift box, zoom transition, confetti/hearts finale & Replay Entire Story
- **Hidden Clickable Heart Notes** & **Scroll-to-Top** button
