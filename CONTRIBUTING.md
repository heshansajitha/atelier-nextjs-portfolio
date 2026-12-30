# Contributing

1. Fork the repository and create a branch from `main`.
2. Run `npm ci`, then `npm run dev`.
3. Before opening a pull request run `npx next typegen`, `npm run typecheck` and `npm run build`.

## House rules

- TypeScript strict mode, no comments in `.ts`, `.tsx`, `.css` or `.mjs` files.
- Personal content belongs in `config/` or `content/`, never in components.
- No emoji in the interface. Use inline SVG or Font Awesome icons.
- Animate only `transform` and `opacity`. No `backdrop-filter`.
- Three.js scenes must load lazily, pause offscreen and respect reduced motion.
