# Walatang

Walatang mobile app (Customer, Vendor, Staff, Rider) built with Expo SDK 58, React Native and TypeScript, from the Figma designs.

- Design system: Figma **DS • W** → `src/ds` (tokens, components, icons)
- App designs: Figma **Walatang Mobile App** → `src/app` (Expo Router screens)
- How design and code stay in sync: [docs/figma-sync.md](docs/figma-sync.md)

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go
```

## Useful scripts

| Script | What it does |
| --- | --- |
| `npm run tokens` | Regenerate `src/ds/tokens/tokens.ts` from `design/figma/variables.json` |
| `npm run tokens:check` | Fail if tokens are out of date (CI) |
| `npm run sync:icons` | Pull DS • W icons from Figma (needs `FIGMA_TOKEN`) |
| `npm run typecheck` | TypeScript check |
