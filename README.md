# SHAADI.MATH — 3D Satirical Dowry & Alimony Calculator

> **For entertainment only.** Dowry is a criminal offense in India under the Dowry Prohibition Act, 1961. Alimony figures are not legal advice — consult a qualified lawyer.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-shaadi--math--woad.vercel.app-black?style=for-the-badge&logo=vercel)](https://shaadi-math-woad.vercel.app)

A satirical, entertainment-only web app that computes fictional dowry and alimony numbers based on stereotypical Indian matrimonial "criteria" — age, education, profession, city tier, income, and more. Features an interactive 3D hero scene, dark mode, real-time calculations, and shareable PNG result cards.

## 🌐 Live Demo

**[https://shaadi-math-woad.vercel.app](https://shaadi-math-woad.vercel.app)**

![Shaadi.Math — Live Screenshot](./screenshot.png)

---

## ✨ Highlights

- **3D hero scene** — floating gold & silver coins, rings, and a gavel (Three.js + `@react-three/fiber` + `@react-three/drei`)
- **Two calculators** — Dowry and Alimony, India-focused (₹ INR, Indian professions & city tiers)
- **Two input modes** — Simple (essentials) and Detailed (adds height, looks rating, hobbies, lifestyle, fault level, etc.)
- **Real-time results** — computed entirely client-side, no network round-trip
- **Shareable output** — download the result card as a PNG (via `html2canvas`) or copy a share link with encoded inputs
- **Dark mode** — full palette + 3D scene switches environment from `city` to `night`
- **Mobile-tuned 3D** — automatically lowers DPR, drops shadows/HDR, and simplifies geometry on small screens
- **Zero API costs** — no backend calls, no third-party APIs, no databases. Pure static frontend.

---

## 🛠 Tech Stack

**Frontend**
| Technology | Purpose |
|---|---|
| React 19 + React Router 7 | UI framework & routing |
| Tailwind CSS + `tailwindcss-animate` | Styling |
| shadcn/ui (Radix primitives) | Accessible UI components |
| Framer Motion | Page & element transitions |
| Three.js `0.170` + `@react-three/fiber@9` + `@react-three/drei@10` | 3D hero scene |
| `react-parallax-tilt` | Subtle 3D card tilt effect |
| `html2canvas` | PNG export of result cards |
| `lucide-react` | Icons |
| `sonner` | Toast notifications |
| Cabinet Grotesk + Satoshi (Fontshare CDN) | Typography |

**Backend** — Unused template (FastAPI + MongoDB). The app makes zero API calls; you can safely remove any `backend/` folder if deploying as a static site.

---

## 📁 Project Structure

```
.
├── README.md                       # This file
├── .gitignore
└── frontend/
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── jsconfig.json
    ├── craco.config.js
    ├── components.json             # shadcn/ui config
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js                # React entry point
        ├── index.css               # Global styles + design tokens + dark palette
        ├── App.js                  # Router + ThemeProvider
        ├── App.css                 # App wrapper styles
        ├── pages/
        │   └── Home.jsx            # Full page composition
        ├── components/
        │   ├── Hero3D.jsx          # WebGL hero scene (r3f + drei)
        │   ├── Ticker.jsx          # Marquee ticker with disclaimers
        │   ├── Forms.jsx           # DowryForm + AlimonyForm
        │   ├── ResultCard.jsx      # Result card + PNG download + share link
        │   ├── Footer.jsx          # Footer + entertainment disclaimer
        │   ├── ThemeToggle.jsx     # Sun/Moon dark-mode toggle button
        │   └── ui/                 # shadcn primitives (button, input, select, slider, switch, sonner…)
        ├── lib/
        │   ├── calculator.js       # calculateDowry, calculateAlimony, formatINR, toCroreLakh
        │   ├── theme.jsx           # ThemeProvider + useTheme hook (localStorage-backed)
        │   └── utils.js            # cn() classname helper
        └── hooks/
            └── use-toast.js        # shadcn toast hook
```

---

## ☁️ Deploying on Vercel

Because the app is 100% client-side, deploying to Vercel is straightforward — no environment variables, no server config, no API keys needed.

### Step-by-step

1. **Push your repo to GitHub** (if not already done)
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repo
3. In the project configuration, set:

   | Setting | Value |
   |---|---|
   | **Root Directory** | `frontend` |
   | **Framework Preset** | Create React App |
   | **Build Command** | `npm run build` |
   | **Output Directory** | `build` |
   | **Install Command** | `npm install --legacy-peer-deps` |

4. Click **Deploy** — done. Vercel will auto-deploy on every push to `main`.

**🔗 Live URL: [https://shaadi-math-woad.vercel.app](https://shaadi-math-woad.vercel.app)**

> **Why `--legacy-peer-deps`?** The project uses `react-scripts 5` which has peer dependency conflicts with some newer packages. This flag resolves that cleanly on Vercel's build environment.

### Environment Variables

None required. The app makes no API calls and has no secrets.

---

## 🧮 Calculator Logic

All math lives in [`frontend/src/lib/calculator.js`](./frontend/src/lib/calculator.js). Two pure functions:

- `calculateDowry(inputs, mode)` → `{ total, breakdown, currency }`
- `calculateAlimony(inputs, mode)` → `{ monthly, lumpSum, breakdown, currency }`

Multipliers are defined as named lookup tables (`PROFESSION_BASE`, `EDUCATION_MULT`, `CITY_MULT`, `FAMILY_STATUS`). Tweak the numbers freely — they exist purely to fuel the satire.

**Number formatting helpers:**
- `formatINR(n)` — Indian numbering system with lakhs/crores comma placement
- `toCroreLakh(n)` — human-readable `"1.88 Cr"` / `"45.2 L"` shorthand

---

## ♿ Accessibility & Conventions

- All interactive elements have unique `data-testid` attributes (e.g. `tab-dowry`, `mode-simple`, `calculate-btn`, `download-result-btn`, `theme-toggle`)
- Icons exclusively via `lucide-react` — no emoji glyphs anywhere on the page
- `prefers-reduced-motion` is respected: the 3D scene switches to on-demand rendering
- Dark theme persists via `localStorage` (key: `shaadi-theme`)

---

## ⚖️ Legal / Ethical

This project is a critique of outdated matrimonial customs. It does **not** endorse dowry in any form.

If you or someone you know is facing dowry-related harassment in India, contact the:

> **National Commission for Women Helpline: 7827-170-170**

---

## 📄 License

MIT. Numbers are fictional. Feelings, hopefully, are not.
