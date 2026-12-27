# 🦖 CHIKU Dino Arcade

Six original browser games starring **Chiku the T-Rex**. No installs, no
downloads, no ads, no sign-up — every game is a single HTML file that runs
straight in the browser on a phone, tablet or computer.

**▶ Play: https://TARANEKARGROUP.github.io/chiku-dino-arcade/**

---

## The games

| Game | What it is |
|---|---|
| **CHIKU — T-Rex Jungle Adventure** | Top-down jungle adventure. 6 levels, stone-pad and rune puzzles, hunting, combat, upgrades. |
| **CHIKU Dino Trivia** | Quiz game. 11 dinosaurs, 10 levels, four question types — name it, its dinner, compare sizes, recognise the roar. A Trivia Time fact follows every level. |
| **CHIKU Marathon Indore** | Side-view racing between 26 real Indore landmarks — Rajwada, Gandhi Hall, Khajrana. Poha and jalebi for fuel. 12 races. |
| **CHIKU Dinosaur Fight** | Arena fighter. Chiku the caveman takes on 10 dinosaurs one at a time, earning six weapons. Easy and Normal. |
| **DINO OLYMPICS 8-Bit** | The classic arcade athletics game reborn. Hammer ◀ ▶ to sprint, hold for the angle meter. 7 events. |
| **DINO OLYMPICS Indore** | The modern cut of the Games — one timing bar across all seven events. |

## For parents

- No ads, no purchases, no sign-up, no data collection.
- Nothing is sent anywhere. Progress stays in the browser on that device.
- Cartoon only — **no blood and no gore**. Beaten dinosaurs get tired and walk away.
- Works offline once the page has loaded.
- Every game has an **Easy** mode suited to ages 5–8.

## How it is built

Each game is **one self-contained HTML file**: markup, CSS and vanilla
JavaScript in a single document, with **no external files of any kind** —
no images, no fonts, no libraries, no CDN. Every dinosaur, landmark and
background is drawn procedurally on a `<canvas>`; every sound is synthesised
with the Web Audio API.

That means you can save any single file and it still works, offline, forever.

### Tested

Each release is put through an automated harness before it ships:

- JavaScript syntax check on every file
- Every menu button clicked; six rapid taps must all land
- Full gameplay simulation — all levels, races, fights and events played to
  completion at three skill levels
- Trivia: 40,000 generated questions checked for duplicate or ambiguous answers
- Worst case: animation frames killed **and** canvas killed — the game must
  still be playable (each game falls back to a timer-driven loop)
- Runaway-canvas check at device pixel ratio 3

Every game also carries a **🩺 Self-Test** screen in its own menu, reporting
frame rate, canvas, audio and storage status.

## Running it locally

Clone and open `index.html` — no build step, no dependencies, no server needed.

```
git clone https://github.com/TARANEKARGROUP/chiku-dino-arcade.git
cd chiku-dino-arcade
open index.html
```

---

© 2026 **TARANEKAR GROUP**, Indore. All rights reserved.
CHIKU and all characters, artwork, sound and code are original works.
