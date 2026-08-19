# HEARTHLINE: The Living Folklore Atlas

> *"Every town has a Hollow Man. The horror emerges from increasingly coherent data."*

**Hearthline** is a 2026 responsive web application, interactive folklore research platform, and alternate reality game (ARG) simulation built around the phenomenon of topological narrative convergence.

---

## 🏛️ Core Features

- 🗺️ **Living Folklore Atlas**: Interactive SVG coordinate cartography with multi-layer overlays (Town Cadastres, Verified Sightings, 1888 Triangulation Lines, 44.2km Corridor Axis), pan/zoom controls, and an **Accessible List View Alternative**.
- 🔬 **Pattern Lab (Beta)**: Multi-corpus synthesis workbench allowing researchers to compare 2–6 regional legends, analyze tag distribution matrices, examine anatomical node consensus, and run the vector face synthesis simulator.
- 🗄️ **Multi-Era Digital Archive**:
  - **1997**: Backroad Folklore Exchange (HTML 3.2 BBS Digest)
  - **2001**: Townmouth Regional Forum (vBulletin v2.2.1)
  - **2007**: Lantern Board (Imageboard `/f/` Folklore)
  - **2014**: Hearthline v1 Architecture Whitepaper
  - **2025**: Greywake Archive (Blythe's Field Notebook VII & 35mm Tri-X Contact Sheet Light Table)
  - **1899**: Founders' Cadastre Correspondence (Thaddeus Moore)
  - **2026**: Moderation Incident Quarantine Logs
- 💬 **Collaborative Community & Live Comment Director**: Dynamic discussion rooms where user observations trigger realistic, delayed authored replies from established researchers (Elena Vance, Dr. Sean Albright, Marcus Zhou, Tariq Chen, Sarah Holloway) without yanking mobile scroll.
- 🧩 **Interactive Puzzle Engine**: Multi-stage puzzles with progressive 4-tier hints, cryptographic string normalization, and accessible text alternatives.
- 🔊 **Procedural Web Audio Engine**: Zero-asset procedural audio synthesizer generating ambient room tones (Quiet room, wind, archive HVAC, CRT hum, Lantern fan, Pattern Lab tone) and crisp UI interaction sounds. *(Off by default)*.
- 👤 **Local Visitor Station & Glyph Generator**: Multi-element SVG avatar builder and persistent local researcher identity stored in IndexedDB and localStorage sandbox.
- 🎨 **Appearance & Accessibility**: Light / Dark / Device theme switching with `prefers-color-scheme`, Hearthline Font vs. System Device Font toggle, high-contrast outlines, and reduced motion modes.
- 🔒 **Story Access Control**: Switchable between *Spoiler-Free (Canonical)*, *Lore Preview*, and *Full Access (Inspector)* modes.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- npm 9+

### Installation & Local Run

```bash
# Navigate to project directory
cd D:\hearthline

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will be accessible at `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📂 Project Architecture

```
D:\hearthline/
├── public/
│   ├── favicon.svg
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── archive/       # Era emulators (1997, 2001, 2007, Greywake light table)
│   │   ├── atlas/         # Interactive coordinate SVG map & accessible list view
│   │   ├── layout/        # Responsive Header, Desktop Sidebar, MobileNav & Drawer, Footer
│   │   ├── patternLab/    # Legend comparator, tag matrix, body graph, face synthesis
│   │   ├── profile/       # AvatarIcon & interactive SVG glyph builder
│   │   ├── puzzles/       # PuzzleContainer with 4-stage hint progression
│   │   └── search/        # Global Ctrl+K / Cmd+K search modal
│   ├── context/
│   │   ├── AuthProfileContext.tsx       # Visitor profile & avatar persistence
│   │   ├── SavedCollectionContext.tsx   # Saved bookmarks & curated dossiers
│   │   ├── SearchModalContext.tsx       # Global search modal controller
│   │   ├── SoundContext.tsx             # Procedural audio engine controller
│   │   ├── StoryArgContext.tsx          # ARG Tiers 0-8 & story access modes
│   │   └── ThemeFontContext.tsx         # Light/Dark/Device theme & font toggles
│   ├── hooks/
│   │   └── useLiveCommentDirector.ts    # Authored reply cascade simulator
│   ├── mockData/          # Extensive seeded datasets across all 8 townships
│   ├── pages/
│   │   ├── account/       # Home, Profile, Edit, Avatar, Saved, Notifications, History, Settings
│   │   ├── arg/           # Pattern Lab, Archives, Synthesis, Convergence, Case Notes & Theories
│   │   └── public/        # Landing, Login, Signup, Atlas, Town, Legends, Creatures, Sightings, Media, Community, Rooms, Field Notes, Collections, Contributors, About, Methodology, Guidelines, Help, Status, Changelog
│   ├── types/             # TypeScript domain interfaces
│   ├── utils/
│   │   ├── audioNodes.ts       # Procedural Web Audio API sound generator
│   │   ├── storage.ts          # IndexedDB & LocalStorage adapters
│   │   └── synthesisEngine.ts  # Deterministic coherence calculations
│   ├── App.tsx            # Master router connecting all 35+ routes
│   ├── main.tsx           # Application entry point
│   └── index.css          # Tailwind CSS & retro era stylesheets
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 📜 License
MIT © 2026 HEARTHLINE Folklore Research Collaborative.
