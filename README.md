# Grid Swap Words — Word Islands 🏝️

An adaptive, child-directed word adventure game for ages 8–12, built in **React** and engineered for cross-platform mobile play with **React Native / Web**.

---

## 📱 How to Install on Mobile (Without App Store / Play Store)

You do **not** need to publish to the Google Play Store or Apple App Store to play this game on mobile devices. Below are the four easiest ways to install and run the game directly on Android and iOS phones or tablets.

---

### Option 1: One-Tap Home Screen Install (PWA — Recommended & Instant)
This installs the game directly to your phone's home screen as a standalone, fullscreen native-style app with **zero build tools, zero developer accounts, and zero cable connections**.

#### For Android (Chrome / Brave / Firefox / Edge):
1. Make sure your computer and Android phone are connected to the same Wi-Fi network.
2. Run `npm run dev` on your computer. Note the Network IP address displayed in terminal (e.g. `http://192.168.1.50:3000`).
3. Open that URL in Chrome on your Android phone.
4. Tap the **three-dots menu (`⋮`)** in the top-right corner of Chrome.
5. Tap **"Install app"** or **"Add to Home screen"**.
6. A standalone app icon **"Word Islands"** will appear on your phone's home screen. Tap it to launch full-screen!

#### For iPhone / iPad (Safari):
1. Connect iPhone and computer to the same Wi-Fi network.
2. Open `http://<your-computer-ip>:3000` in **Safari**.
3. Tap the **Share icon** (the square with an arrow pointing upward at the bottom bar).
4. Scroll down and tap **"Add to Home Screen"**.
5. Tap **"Add"**. The game will now launch from your home screen without the Safari URL bar or browser navigation buttons.

---

### Option 2: Generate and Install an Android APK File Directly (Sideloading)
If you want a native `.apk` installer file that can be distributed to any Android device via WhatsApp, USB cable, or Google Drive:

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```
2. **Build the Standalone APK:**
   Using the included `eas.json` configuration:
   ```bash
   npx eas build -p android --profile preview
   ```
   * Or build locally if Android Studio / Android SDK is installed:
     ```bash
     npx eas build -p android --profile preview --local
     ```
3. **Install the `.apk` on Your Phone:**
   * Download or copy the resulting `.apk` file to your Android phone.
   * Open the file on your device. Android will prompt: *"For security, your phone is not allowed to install unknown apps from this source."*
   * Tap **Settings** → toggle **"Allow from this source"** ON → tap **Install**.
   * Alternatively, install via command line with USB debugging enabled:
     ```bash
     adb install app-preview.apk
     ```

---

### Option 3: Live Testing with Expo Go (No Building Required)
1. Download **Expo Go** from the Google Play Store (Android) or App Store (iOS).
2. In your terminal inside `grid-swap-words`:
   ```bash
   npx expo start --tunnel
   ```
3. **On Android:** Open Expo Go and tap *"Scan QR code"*, then point your camera at the QR code printed in your terminal.
4. **On iOS:** Open the native Camera app and point it at the QR code, then tap the prompt to open in Expo Go.

---

### Option 4: Local Network Wi-Fi Browser Testing
If you just want to test on your phone immediately:
1. In `grid-swap-words`, start the dev server:
   ```bash
   npm run dev
   ```
2. Look at the output:
   ```
   ➜  Local:   http://localhost:3000/
   ➜  Network: http://192.168.x.x:3000/
   ```
3. Open the `Network:` URL in your phone's mobile browser. The game is fully responsive with native touch feedback, large tap targets, and Web Audio API sounds.

---

## 🎮 Core Gameplay Mechanics

1. **Any-Two-Tile Swapping:**
   - Players tap any movable letter tile to select it (it glows in warm amber), then tap any other movable tile—including across different rows—to swap positions.
   - Consistent mechanics: no confusing shifts between adjacent and unrestricted movement.

2. **Assigned Target Words & Locking:**
   - Each row has an assigned target word accompanied by a picture emoji and friendly definition clue.
   - **Crucial Rule:** Arbitrary dictionary words are *not* accepted as completed rows, preventing letters from becoming stranded. Only the row's assigned target word completes that row.
   - Correct target rows turn emerald green and **lock** into place. Locked letters cannot be moved.

3. **Difficulty Ladder & Bands:**
   - **Sprout (Band 1):** 3×3 grid, familiar 3-letter words, picture clues, gentle starting misplaced letters (*Garden Buzzers*, *Sunny Wardrobe*, *Seaside Waters*).
   - **Explorer (Band 2):** 4×4 grid, familiar 4-letter words, pictures plus short definitions (*Wildlife Haven*, *Green Canopy*, *Seafarer Bay*).
   - **Builder (Band 3):** 4×4 grid, broader 4-letter vocabulary, definitions first (*Sky & Mist*, *Trailblazing Journey*).
   - **Trailblazer (Band 4):** 4×5 grid, curated 5-letter words, richer clues (*Wonders of the Deep*, *Island Protectors*).

4. **Progressive Free Hints, Solution Unlock & Player Agency:**
   - **Unlimited Undo & Restart** in Adventure mode.
   - **Configurable Solution Reveal:** A "View Solution" button is available in every puzzle. To encourage genuine effort, it has a **configurable wait timer** (default 60s, configurable in Parent Settings to Instant, 30s, 60s, 90s, or 2 min).
   - **Step-by-Step Solution Viewer:** Displays all solved row words with clues, detailed step-by-step swap instructions (*"Swap tile O with tile A"*), and an **"Auto-Solve Board"** option.
   - **3-Stage Progressive Free Hints:**
     1. Highlight misplaced tile
     2. Suggest recommended swap pair
     3. Reveal target word for unsolved row
   - **"Meaning" Button:** Child-friendly dictionary popup with spoken audio pronunciation (SpeechSynthesis), definitions, and example sentences.
   - **"Gentler" / "Challenging" Controls:** Direct player agency to change board size at any time.

---

## 🧭 Deterministic Adaptive Engine

The on-device adaptive engine tracks spatial puzzle comfort and vocabulary familiarity separately:
- **Spatial Step Increase:** 5 independent completions within the puzzle's hand-reviewed comfortable-move range advances the player to the next band (e.g., Sprout → Explorer → Builder → Trailblazer).
- **Spatial Step Decrease / Clue Strengthening:** 3 puzzles requiring target reveals or repeated restarts gently lowers the spatial step.
- **Agency Pause:** Manual difficulty changes pause automatic adaptation for 3 puzzles.
- **Inactivity Cue:** Gentle, dismissible helper banner after 45 seconds of inactivity.

---

## 📅 Daily Challenge ("Word Expedition")

- Published daily at UTC midnight (5:30 AM IST) with a live countdown clock.
- One fixed, reviewed board per division (Sprout, Explorer, Builder).
- **Fair Competition Rules:**
  - One official ranked attempt per local profile per date in the selected division.
  - Scored strictly by **fewest legal swaps** (every swap counts; no free ranked undo). Ties share the exact same rank.
  - Hints convert the attempt to *Assisted Practice* with advance explanation, while still awarding the daily garden decoration.
  - Unlimited unranked practice mode after the ranked attempt.
  - Daily archive: 7 days (Free), 30 days (Plus), Full archive (Family).

---

## 🌺 Word Garden & Healthy Retention

- **Living Garden Plot:** 3×3 interactive garden where children place and rearrange earned decorations (Sunflowers, Mini Palms, Coral Hibiscus, Rainbow Butterflies, Lanterns, Fountains).
- **Weekly Expedition Goal:** Complete any 3 days in a calendar week to earn the weekly Island Guardian trophy (no punishing 7-day streak requirement).
- **Natural Endpoints:** Friendly *"Good exploring today!"* prompt after several puzzles. Missing days never deletes progress or characters.

---

## 🏆 "On This Device" Local Family Board

- Strictly child-safe on-device leaderboard.
- Displays personal bests and sibling records with preset animal avatars (🦊, 🦉, 🐻, 🐰, 🐬, 🦁, 🐼, 🐨) and generated friendly aliases (*SunnyFox*, *SwiftOtter*, *CleverOwl*).
- Zero public chat, no external accounts, no photos, and no simulated or fake opponents.

---

## 🛡️ Parent Area & Three-Tier Store

Protected by a math challenge safeguard (e.g. `8 × 7 = ?`):
- **Free Explorer (₹0):** Starter island (*Sunny Atoll*), Daily Challenge, 7-day archive, 1 profile.
- **Plus (₹199 one-time):** Starter + 3 adventure island packs, 30-day archive, ad-free.
- **Family Collection (₹499 one-time):** All 8 adventure packs, full daily archive, up to 4 local profiles on the device, ad-free.
- **Discounted Plus-to-Family Upgrade (₹300):** Prevents double-charging.
- **Ad Kill Switch:** Instant toggle removing all contextual banners.
- **Solution Wait Timer Configurator:** Set wait time to Instant (0s), 30s, 60s, 90s, or 120s.
- **Learning Insights:** Vocabulary bank of all explored words and adaptive diagnostics.

---

## 💻 Development Commands

### Install Dependencies
```bash
npm install
```

### Run Web Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type Check
```bash
npx tsc --noEmit
```

### Production Build
```bash
npm run build
```

### Mathematical Solvability Verification Suite
```bash
node verify.cjs
```
Runs automated checks across all adventure and daily puzzles to guarantee 100% letter conservation, valid target words, and correct replayable swap solutions.

---

## 📚 Documentation

- [Daily Development Notes](docs/DAILY_NOTES.md): Comprehensive daily engineering changelog, architecture notes, and progress logs.
- [Intellectual Property & Originality Guide](docs/IP_AND_ORIGINALITY_GUIDE.md): Comparison against existing titles (e.g. *Waffle*), copyright idea vs. expression analysis, and branding assessment.

