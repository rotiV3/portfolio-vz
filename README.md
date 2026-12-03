# portfolio-vz

Personal portfolio of Vitor Zezere — software engineer and founder of Zeration Ltd.
Single-page, static site: React 19 + Vite (rolldown-vite) + Tailwind v4 + motion + GSAP + Three.js.

## Develop

```bash
npm install
npm run dev      # http://localhost:51600
npm run lint
npm run build    # outputs static files to dist/
npm run preview
```

## Notes

- Deploys as a static `dist/` folder (no backend, no env vars).
- The hero's 3D server rack (`src/Components/ServerScene.jsx`) is lazy-loaded after first
  paint, skipped on phones and Save-Data connections, renders at ~30fps and pauses when
  off-screen. Everything else is plain CSS/React.
- Theme tokens (colors, fonts) live in the `@theme` block in `src/index.css`.
