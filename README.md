# 🏎️ TURBO RACING

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Canvas 2D](https://img.shields.io/badge/Canvas-Pseudo--3D-22C55E?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Web Audio](https://img.shields.io/badge/Web_Audio-Synthesized-FF6B6B?style=for-the-badge)
![LocalStorage](https://img.shields.io/badge/Save-LocalStorage-FFA500?style=for-the-badge)
![No Build](https://img.shields.io/badge/No-Build_Step-4CAF50?style=for-the-badge)
![Mobile Ready](https://img.shields.io/badge/Mobile-Touch_Buttons-8B5CF6?style=for-the-badge)
![5 Modes](https://img.shields.io/badge/Modes-5-FFB454?style=for-the-badge)

**A browser arcade racing game.**

*Pseudo-3D canvas · Web Audio · LocalStorage saves*

[🚀 Run](#-run) • [🎮 Controls](#-controls) • [🎯 Modes](#-modes) • [✨ Contents](#-contents) • [🏗️ Structure](#-structure)

</div>

---

## 📖 Overview

**TURBO RACING** is a **browser arcade racing game** built with **canvas pseudo-3D rendering**, **Web Audio**, and **LocalStorage saves**.

### Core Idea

> **One file. Five modes. Eight cars. Real arcade racing.**
>
> **No build step. No server. Just open `index.html` and drive.**

### The Race Loop

```mermaid
flowchart LR
    Menu["🏠 Menu"] --> Mode["🎯 Pick a mode<br/><em>5 to choose from</em>"]
    Mode --> Race["🏁 Race<br/><em>5 tracks · 8 cars</em>"]
    Race --> Gas["⛽ Gas<br/>W / Up"]
    Race --> Steer["🎯 Steer<br/>A/D or arrows"]
    Race --> Drift["💨 Drift<br/>Space"]
    Race --> Nitro["⚡ Nitro<br/>Shift"]
    Gas --> Finish["🏆 Finish"]
    Steer --> Finish
    Drift --> Finish
    Nitro --> Finish
    Finish --> Garage["🔧 Garage<br/>paint · spoiler<br/>upgrades"]
    Garage --> Menu

    style Menu fill:#61DAFB,color:#000
    style Mode fill:#8B5CF6,color:#fff
    style Race fill:#FF6B6B,color:#fff
    style Gas fill:#FFB454,color:#000
    style Steer fill:#22C55E,color:#fff
    style Drift fill:#0EA5E9,color:#fff
    style Nitro fill:#FFD700,color:#000
    style Finish fill:#4CAF50,color:#fff
    style Garage fill:#0f3460,color:#fff
```

---

## 🚀 Run

### Option 1 — Just Open It

**Open `index.html`** in a browser.

### Option 2 — Serve the Folder

```bash
python3 -m http.server 8000
```

Then visit **http://localhost:8000**.

---

## 🎮 Controls

### 🖥️ Keyboard

<div align="center">

| Key | Action |
|:---:|--------|
| **W / Up** | Gas |
| **S / Down** | Brake |
| **A / D** or **Left / Right** | Steer |
| **Space** | Drift |
| **Shift** | Nitro |
| **Esc** | Pause |

</div>

### 📱 Mobile

> **Touch buttons appear on mobile automatically.**

---

## 🎯 Modes

<div align="center">

| Mode | Description |
|:----:|-------------|
| **🏁 Quick Race** | Jump straight into a race |
| **⏱️ Time Attack** | Race against the clock |
| **🏆 Championship** | Multi-race series |
| **💀 Elimination** | Last place gets eliminated |
| **💨 Drift Challenge** | Score points by drifting |

</div>

---

## ✨ Contents

<div align="center">

| 🛣️ 5 Tracks | 🚗 8 Cars |
|:---:|:---:|
| **Distinct courses to master** | **Different handling and performance** |
| **🔧 Garage** | **⚙️ 3 Upgrade Types** |
| **Paint and spoiler customization** | **5 levels each** |
| **👤 Profile** | **🎁 Daily Reward** |
| **Track your progress** | **Return daily for a bonus** |
| **⚙️ Settings** | |
| **Volume · controls · preferences** | |

</div>

---

## 🏗️ Structure

```
turbo-racing/
├── index.html         page and HUD markup
├── styles/
│   └── main.css       all styling
└── src/
    └── main.js        game code
                       (physics · AI · rendering
                        · audio · UI · saves)
```

### System Overview

```mermaid
flowchart TB
    subgraph SHELL["📄 Shell"]
        HTML["index.html<br/>page and HUD markup"]
        CSS["styles/main.css<br/>all styling"]
    end

    subgraph GAME["⚙️ src/main.js"]
        Physics["Physics<br/>handling · drift · nitro"]
        AI["AI<br/>opponents"]
        Render["Rendering<br/>pseudo-3D canvas"]
        Audio["Audio<br/>Web Audio synthesis"]
        UI["UI<br/>menus · HUD"]
        Saves["Saves<br/>LocalStorage"]
    end

    subgraph FEATURES["🎯 Features"]
        Modes["5 game modes"]
        Tracks["5 tracks"]
        Cars["8 cars"]
        Garage["Garage<br/>paint · spoiler · upgrades"]
        Meta["Profile · daily reward<br/>settings"]
    end

    SHELL --> GAME
    GAME --> FEATURES

    style SHELL fill:#E34F26,color:#fff
    style GAME fill:#8B5CF6,color:#fff
    style FEATURES fill:#22C55E,color:#fff
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **📄 One file, zero build** | **The whole game is `index.html` + `styles/main.css` + `src/main.js`** — **no build step, no bundler, no server** |
| **🎨 Pseudo-3D canvas rendering** | **A classic pseudo-3D approach** — **no Three.js, no WebGL** |
| **🔊 Synthesized audio** | **Web Audio API** — **no audio files** |
| **💾 Local persistence** | **LocalStorage saves** — **no backend, no accounts** |
| **📱 Mobile-ready** | **Touch buttons appear automatically on touch devices** |
| **🎮 Five game modes** | **Quick Race, Time Attack, Championship, Elimination, Drift Challenge** |
| **🔧 Deep garage** | **Paint · spoiler · 3 upgrade types with 5 levels each** |
| **🎁 Daily rewards** | **Return daily for a bonus** |

</div>

---

## 🗺️ Roadmap

### ✅ Current

- [x] Single-file, dependency-free browser game
- [x] **Pseudo-3D canvas rendering**
- [x] **Web Audio synthesized sound**
- [x] **LocalStorage saves**
- [x] **5 game modes** — Quick Race, Time Attack, Championship, Elimination, Drift Challenge
- [x] **5 tracks**
- [x] **8 cars**
- [x] **Garage** with paint and spoiler customization
- [x] **3 upgrade types** with 5 levels each
- [x] **Profile**
- [x] **Daily reward**
- [x] **Settings**
- [x] **Keyboard controls** — W/S/A/D or arrows, Space drift, Shift nitro, Esc pause
- [x] **Touch buttons** that appear automatically on mobile
- [x] Runs from `file://` or any static server

### 🔜 Future Ideas

- [ ] **Additional tracks** beyond the current 5
- [ ] **Additional cars** beyond the current 8
- [ ] **Additional game modes**
- [ ] **Additional upgrade types**
- [ ] **Online leaderboards** — would require a backend
- [ ] **Ghost laps** — race your own best run
- [ ] **Replay system** — watch and share your best races
- [ ] **Weather effects** — rain, snow, fog
- [ ] **Music tracks** — synthesized per mode or track
- [ ] **Localization** — bilingual UI

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep it build-free** — no bundlers, no frameworks, no packages
3. **Keep it dependency-free** — no Three.js, no WebGL
4. **Keep the pseudo-3D approach** — that's the aesthetic
5. **Keep audio synthesized** — no audio files
6. **Keep saves local** — no backend, no accounts
7. **Keep touch controls automatic** — they must appear on mobile
8. **Preserve `LocalStorage` compatibility** without a migration path
9. **Test in Chrome, Edge, Firefox, and Safari** before submitting
10. Submit a Pull Request

### Guidelines

- **Never add a required backend** — the game must work from `index.html`
- **Never add a required build step**
- **Never ship audio or image assets** — everything is generated
- **Never break the touch controls** — mobile is first-class
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Canvas 2D** — for making pseudo-3D racing possible in one file
- **Web Audio API** — for a game with zero audio files
- **Every arcade racer that ever made you lean into a turn** — this one's for you

---

<div align="center">

### 🏎️ GAS. DRIFT. NITRO. WIN.

**A browser arcade racing game.**

**Pseudo-3D canvas · Web Audio · LocalStorage saves · One file.**

<br>

> 🎮 **Five modes · five tracks · eight cars · a full garage.**

<br>

⭐ If TURBO RACING made you floor it, consider giving it a star.

<br>

[⬆ Back to Top](#-turbo-racing)

</div>
