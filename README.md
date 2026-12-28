# Shaadi.Math

**Shaadi.Maths is a satirical wedding-price calculator.** Pick Dowry or Alimony, fill in a fictional profile — age, education, profession, city tier, income and a few deliberately silly extras — and get a playfully absurd estimate in Indian rupees. It pokes fun at outdated matrimonial stereotypes; it is not a real price list and not legal advice.

**Live site:** [shaadimath.vercel.app](https://shaadimath.vercel.app)

![Shaadi.Math home page: the "What's your wedding-day price tag?" headline beside floating 3D coins and rings](docs/screenshots/home.png)

> **For entertainment only.** Dowry is a criminal offence in India under the Dowry Prohibition Act, 1961. Alimony figures are not legal advice — consult a qualified lawyer.

---

## What you can do

| Part of the page | What it does |
| --- | --- |
| Hero | A Three.js scene of floating gold and silver coins, rings and a gavel sits behind the headline and warning label. |
| Calculator | Switch between Dowry and Alimony, then choose Simple or Detailed inputs. Results update as you type, pick or drag. |
| Result card | Shows the estimate in ₹ and crore/lakh shorthand, a breakdown of what contributed, a one-line joke and a PNG download. |
| Share link | Copies a link with the current inputs attached as query parameters. |
| Reality check | A short note on dowry law and alimony in India, with a link to the full disclaimer. |

There are no accounts and no backend — the calculator is a pure client-side function of the inputs.

## The two calculators

| Calculator | Simple inputs | Detailed mode adds | Result |
| --- | --- | --- | --- |
| **Dowry** | Age, education, profession, city tier, monthly income | Family status, height, looks rating, house and car ownership, hobbies | Estimated total plus a breakdown: profession base, education, city and income (assets appear in detailed mode) |
| **Alimony** | Your age, years of marriage, spouse income, your income, kids, city tier | Lifestyle, fault level, your education | Estimated monthly amount, one-time lump sum and a breakdown |

All the math lives in [`frontend/src/lib/calculator.js`](frontend/src/lib/calculator.js) as two pure functions, `calculateDowry(inputs, mode)` and `calculateAlimony(inputs, mode)`. The multipliers are editable lookup tables (`EDUCATION_MULT`, `PROFESSION_BASE`, `CITY_MULT`, `FAMILY_STATUS`). `formatINR` and `toCroreLakh` handle Indian number formatting.

## Tech stack

| Layer | Technologies | What they do here |
| --- | --- | --- |
| Interface | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/react-dark.svg" width="32" alt="React" title="React 19"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/reactrouter-dark.svg" width="32" alt="React Router" title="React Router 7"> | Render the single-page app. |
| Build and styling | <img src="https://cdn.simpleicons.org/createreactapp" width="32" alt="Create React App" title="Create React App 5"> <img src="https://api.iconify.design/material-icon-theme/craco.svg" width="32" alt="CRACO" title="CRACO"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/tailwindcss-dark.svg" width="32" alt="Tailwind CSS" title="Tailwind CSS 3"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/shadcn-dark.svg" width="32" alt="shadcn/ui" title="shadcn/ui"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/radix-dark.svg" width="32" alt="Radix UI" title="Radix UI"> | Start the dev server, build for production and style the brutalist black-and-yellow interface. |
| Motion | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/framer-dark.svg" width="32" alt="Framer Motion" title="Framer Motion"> | Framer Motion animates the headline and form fields, and react-parallax-tilt adds tilt and glare to the result card. |
| 3D hero | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/threejs-dark.svg" width="32" alt="Three.js" title="Three.js 0.170"> | Three.js, `@react-three/fiber` 9 and `@react-three/drei` 10 render the floating coins, rings and gavel. |
| Results | <img src="https://cdn.simpleicons.org/lucide" width="32" alt="Lucide" title="lucide-react"> | html2canvas exports the result card as a PNG, sonner shows toasts and lucide-react draws icons. |
| Type | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/fonts.svg" width="32" alt="Fontshare typography" title="Cabinet Grotesk and Satoshi (Fontshare)"> | Cabinet Grotesk and Satoshi (Fontshare) display headings and body text. |
| Hosting | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/vercel-dark.svg" width="32" alt="Vercel" title="Vercel"> | Serve the static build from `frontend/`. |

## Project structure

```text
docs/
└── screenshots/
    └── home.png                Image used in this README
frontend/
├── public/
│   └── index.html              Page shell
├── plugins/
│   └── health-check/           Optional dev-server health endpoints
├── src/
│   ├── components/
│   │   ├── Hero3D.jsx          Floating coins, rings and gavel (r3f + drei)
│   │   ├── Ticker.jsx          Scrolling disclaimer strip
│   │   ├── Forms.jsx           DowryForm and AlimonyForm
│   │   ├── ResultCard.jsx      Verdict card, PNG download and share link
│   │   ├── ThemeToggle.jsx     Light/dark toggle
│   │   ├── Footer.jsx          Footer and entertainment disclaimer
│   │   └── ui/                 shadcn/ui primitives built on Radix UI
│   ├── hooks/
│   │   └── use-toast.js        Toast hook
│   ├── lib/
│   │   ├── calculator.js       Dowry and alimony math, INR formatters
│   │   ├── theme.jsx           Theme context, saved to localStorage
│   │   └── utils.js            cn() class name helper
│   ├── pages/
│   │   └── Home.jsx            Single page: hero, calculator, verdict, disclaimer
│   ├── App.js                  Router and ThemeProvider
│   ├── App.css
│   ├── index.css               Tailwind layers, theme tokens, animations
│   └── index.js                React entry point
├── craco.config.js             CRACO build config and the `@/` alias
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json
├── components.json             shadcn/ui configuration
├── package.json
└── README.md                   Frontend quick start
```

## Run locally

With Node.js 20 or later and npm installed, run these commands from the repository root:

```sh
cd frontend
npm install --legacy-peer-deps
npm start
```

Open <http://localhost:3000>. No environment variables are needed.

`--legacy-peer-deps` is needed because Create React App 5 and some shadcn/ui primitives (such as `react-day-picker@8`) declare older peer dependency ranges. Yarn works too: run `yarn install` and `yarn start` from `frontend/`.

> **Node 24 users:** If the first start fails with `Cannot find module 'ajv/dist/compile/codegen'`, run `npm install ajv@^8 --legacy-peer-deps` and start again.

To check the production build:

```sh
cd frontend
npm run build
```

The output is written to `frontend/build/`.

## Deployment

The site is hosted on Vercel at **[shaadimath.vercel.app](https://shaadimath.vercel.app)** and connected to this repository. Pushes to `main` deploy automatically.

| Setting | Value |
| --- | --- |
| Root Directory | `frontend` |
| Framework Preset | Create React App |
| Install Command | `npm install --legacy-peer-deps` |
| Build Command | `npm run build` |
| Output Directory | `build` |

Only `frontend/` is built and served. The app is fully static and client-side: there are no environment variables, API keys or server functions to configure.

## Editing the calculator

| To change | Edit |
| --- | --- |
| Multipliers and formulas | [`frontend/src/lib/calculator.js`](frontend/src/lib/calculator.js) — the lookup tables and the two `calculate…` functions |
| Input fields and labels | [`frontend/src/components/Forms.jsx`](frontend/src/components/Forms.jsx) — `DowryForm` and `AlimonyForm` |
| Jokes and result card | [`frontend/src/components/ResultCard.jsx`](frontend/src/components/ResultCard.jsx) — `funnyLine`, download and share buttons |
| Page copy and disclaimer | [`frontend/src/pages/Home.jsx`](frontend/src/pages/Home.jsx), [`frontend/src/components/Ticker.jsx`](frontend/src/components/Ticker.jsx), [`frontend/src/components/Footer.jsx`](frontend/src/components/Footer.jsx) |
| 3D hero scene | [`frontend/src/components/Hero3D.jsx`](frontend/src/components/Hero3D.jsx) |
| Colours, fonts and theme | [`frontend/src/index.css`](frontend/src/index.css) and [`frontend/tailwind.config.js`](frontend/tailwind.config.js) |

## Good to know

- **Theme:** light is the default. The navbar toggle switches to dark and saves the choice in `localStorage` under `shaadi-theme`.
- **Mobile 3D:** below 768px the hero lowers its pixel ratio, drops shadows and environment lighting, and renders fewer, simpler objects.
- **Reduced motion:** when `prefers-reduced-motion` is set, the 3D canvas switches to on-demand rendering.
- **One page:** everything lives on `/` — hero, calculator, result, how it works and disclaimer.

## A note on the joke

This project is a critique of outdated matrimonial customs and does not endorse dowry in any form. Every number is invented from stereotypes for laughs — nothing here reflects real market rates or legal advice.

- **Dowry is a crime in India.** Sections 3 and 4 of the Dowry Prohibition Act, 1961 penalise giving, taking and demanding dowry.
- **Alimony is not a formula.** Indian courts weigh income, conduct, standard of living, dependents and many other factors, so figures vary from case to case.
- **Need help?** If you or someone you know is facing dowry-related harassment, contact the National Commission for Women helpline at **7827-170-170**.

*Numbers are fictional. Feelings, hopefully, are not.*
