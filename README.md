# 🌹 HETTU × KRISHUUU ❤️
## 365 Days of Us | The Story of Two Hearts

> *"Distance separates our locations, but it never changes the place you have in my heart."*

An interactive romantic anniversary website designed and crafted with infinite care by **Krishuuu** for **Hettu**, commemorating **365 Days of Togetherness** (29 November 2025 → 29 November 2026).

---

## ✨ Features & Chapters

1. **💌 Cinematic Envelope Opening**:
   - Vintage textured envelope addressed to *Hettu* with a monogrammed wax seal (`H × K`).
   - Breaking wax seal physics, 3D flap unsealing, and personal invitation emergence into the website.

2. **🌹 Virtual Rose Bouquet Studio**:
   - Custom bouquet crafting: Red, Pink, and White roses.
   - Sizing options (Sweet 7, Classic 12, Grand 24), wrapping paper textures, silk ribbons, and a personal handwritten card note.
   - Cinematic assembly animation and celebratory petal shower.

3. **📜 Physical Parchment Love Letter**:
   - The emotional centerpiece of the website.
   - Realistic vintage stationery paper texture, postmark stamp from Ahmedabad, wax seal, pressed flower accents, and Krishuuu's complete heartfelt anniversary letter.
   - Interactive unfolding/folding and optional reading with ambient romantic music.

4. **📍 Our Special Place: Science City, Thaltej**:
   - Interactive Leaflet & OpenStreetMap powered romantic map focused on **Science City, Thaltej, Ahmedabad, Gujarat, India**.
   - Custom glowing heart-shaped pulsing location marker.
   - Zoom/focus toggles, romantic quotes, and a direct Google Maps directions link.

5. **📖 Our Little Journal (Digital Scrapbook)**:
   - 11 milestone chapters chronicling the journey from that first LinkedIn connection to the 365-day milestone.
   - Polaroid snapshots, pressed flowers, and handwritten notes.
   - Editable placeholders preserved for memories awaiting confirmation (first date, first hug, first hand-holding, first kiss, matching outfits).

6. **📸 Polaroid Photo Gallery**:
   - Scrapbook masonry layout with vintage taped edges and polaroid frames.
   - Full-screen lightbox viewer with previous/next keyboard and click navigation.

7. **🎵 Vinyl Record Music Player**:
   - Dedicated player for **"Tu Thodi Der Aur Thehar Ja"** (Farhan Saeed & Shreya Ghoshal).
   - Animated spinning vinyl record with tonearm needle, scrubbable progress bar, volume controls, and emotional quotes.
   - Built-in Web Audio API romantic acoustic piano fallback that plays seamless gentle chords if the local mp3 file is not yet dropped in.

8. **✨ Starry Night: *"Kab milenge yrr?"* ❤️**:
   - Celestial night sky with two distant glowing stars connected by a pulsing golden beam of light across the miles.
   - Emotional quote reveal answering the question that lives in both hearts.

9. **⏳ Relationship Timeline**:
   - Scroll-triggered vertical milestone journey connecting 29 Nov 2025 to 29 Nov 2026.

10. **💍 Future Promises & Grand Finale Outro**:
    - 6 personal promises for tomorrow.
    - Confetti celebration burst and replayable envelope animation.

---

## 🚀 Quick Start Guide

### 1. Run Locally
To run the website on your computer:
```bash
# Install dependencies (already installed)
npm install

# Start development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Production Preview
```bash
npm run build
npm run preview
```
Open [http://localhost:4173](http://localhost:4173).

---

## 🎨 Centralized Personalization Guide

Krishuuu, you do **NOT** need to edit complicated React components to customize your memories! All your data is cleanly centralized in a single file:

📁 **`src/data/relationship.ts`**

### A. How to Add Your Real Photographs
1. Put your photos into the `public/images/gallery/` folder (e.g. `our-first-date.jpg`, `science-city.jpg`).
2. Open `src/data/relationship.ts` and locate the `gallery` array:
```ts
gallery: [
  {
    id: "gal-1",
    title: "Our First Date",
    date: "Confirmed Date",
    caption: "The moment our eyes met for real.",
    location: "Ahmedabad",
    image: "/images/gallery/our-first-date.jpg", // <--- Just put your file path here!
  },
  ...
]
```

### B. How to Update Unknown Memory Dates & Descriptions
In `src/data/relationship.ts`, under `journal`:
- Look for entries marked with `isDatePending: true` (e.g. **Our First Date**, **Our First Hug**, **First Time We Held Hands**, **Our First Lip Kiss**, **Matching Outfits**).
- Replace `"Date to be confirmed with you, my love ❤️"` with your real date.
- Set `isDatePending: false`.
- Replace the placeholder descriptions inside `content` with your real personal memory!

### C. How to Add the Favourite Song Audio File
1. Place your audio file named `tu-thodi-der.mp3` into `public/audio/tu-thodi-der.mp3`.
2. The music player will immediately play your real track when clicked!
*(If no audio file is provided, the website automatically synthesizes a sweet romantic acoustic piano melody chord progression so it never fails or remains silent).*

### D. How to Update the Love Letter
In `src/data/relationship.ts`, scroll down to `letter`:
- You can add, edit, or modify any paragraph in `paragraphs: [...]`.
- Update the heading or closing signature anytime.

---

## 🌐 Deploy to Vercel (Free & Instant)

This project is 100% pre-configured for Vercel with `vercel.json`.

### Option 1: Via Vercel CLI
```bash
npx vercel
```
Follow the terminal prompts:
- Link to existing project? **No**
- Project name: **hettu-krishuuu-365**
- Directory: `./`
- Deploy to production: **Yes (`npx vercel --prod`)**

### Option 2: Via GitHub & Vercel Dashboard
1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Hettu x Krishuuu anniversary website"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Log into [vercel.com](https://vercel.com).
3. Click **"Add New Project"** and import your GitHub repo.
4. Framework Preset will auto-detect as **Vite**.
5. Click **"Deploy"**.
6. Within 60 seconds, your site will be live at `https://hettu-krishuuu-365.vercel.app`! 🎉

---

## 🛠️ Built With
- **React 18** + **TypeScript**
- **Vite** (Super-fast builds & code-splitting)
- **Tailwind CSS** (Custom romantic color palette: rose blush, champagne gold, warm ivory, burgundy velvet)
- **Framer Motion** (3D envelope fold, page turns, card reveals)
- **Leaflet & OpenStreetMap** (Science City, Thaltej interactive mapping)
- **Web Audio API** (Ambient romantic acoustic piano synthesizer & audio player)
- **Lucide Icons** & **Canvas Confetti**

---
*Created with eternal love by Krishuuu for Hettu. 🌹❤️*
