# TURBO RACING
Browser arcade racing game (canvas pseudo-3D, Web Audio, LocalStorage saves).

## Run
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` then visit http://localhost:8000

## Controls
W/Up gas, S/Down brake, A/D or Left/Right steer, Space drift, Shift nitro, Esc pause. Touch buttons appear on mobile.

## Modes
Quick Race, Time Attack, Championship, Elimination, Drift Challenge.

## Contents
5 tracks, 8 cars, garage with paint and spoiler, 3 upgrade types (5 levels), profile, daily reward, settings.

## Structure
- index.html - page and HUD markup
- styles/main.css - all styling
- src/main.js - game code (physics, AI, rendering, audio, UI, saves)
