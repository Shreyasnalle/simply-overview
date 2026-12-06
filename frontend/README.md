# frontend

The Simply website is built with Next.js, React, TypeScript and Tailwind CSS.

This folder holds the **presentational components** from that website: layout
frames, reveal animations, shader buttons, backgrounds and the design tokens in
`src/global.css`. They are the real files, and they carry the look of the site
and nothing else.

Everything that talks to the backend — the ask panel, the streaming client,
sign-in and session handling — is **private** and not published here.

```
frontend/
├── src/
│   ├── components/      Presentational components
│   ├── lib/utils.ts     Tailwind class merge helper
│   ├── pages/           A demo page that shows the components
│   └── global.css       Design tokens and base styles
└── (Next.js, Tailwind, TypeScript config)
```
