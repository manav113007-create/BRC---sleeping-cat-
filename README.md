# Builders Challenge

Open `index.html` in a browser (needs internet for Tailwind and Google Fonts), or upload the whole folder to any static host.

```
builders-challenge/
├── index.html              page structure only
├── css/style.css           custom styles (scene art, animations, helpers)
├── js/tailwind-config.js   Tailwind theme: colors, fonts, spacing, font sizes
├── js/main.js              all behavior: tracks, modals, Loophouse link, navigation
└── assets/cat.png          sleeping cat sprite
```

Load order in `index.html` matters: Tailwind CDN, then `tailwind-config.js`, then the stylesheet; `main.js` loads last, at the end of `<body>`.

To set the registration link, edit `LOOPHOUSE_REGISTRATION_URL` at the top of `js/main.js`.
