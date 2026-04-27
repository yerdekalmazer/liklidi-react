# Liklidi Collective House — React

Vite + React 18 ile tek sayfa landing page.

## Kurulum

```bash
cd ~/Desktop/liklidi-react
npm install
npm run dev
```

Tarayıcıda otomatik açılır: http://localhost:5173

## Build

```bash
npm run build      # dist/ üretir
npm run preview    # build önizleme
```

## Yapı

```
src/
├── App.jsx
├── main.jsx
├── styles.css
├── components/
│   ├── Cursor.jsx       — özel cursor
│   ├── Nav.jsx
│   ├── Hero.jsx
│   ├── Marquee.jsx
│   ├── About.jsx
│   ├── Services.jsx     — bento grid + tilt
│   ├── Why.jsx
│   ├── Manifesto.jsx
│   ├── Vision.jsx
│   ├── CTA.jsx
│   ├── Footer.jsx
│   ├── Button.jsx       — manyetik buton
│   └── Words.jsx        — kelime fade reveal helper
└── hooks/
    ├── useCursor.js
    ├── useMagnetic.js
    ├── useTilt.js
    ├── useReveal.js
    └── useWordReveal.js
```
