# Figma ↔ code sync

Figma is the source of truth. The **DS • W** library (`iKlvaU2DFT5t5J4lSgRXyk`) defines tokens, components and icons. The **Walatang Mobile App** file (`74NBBWDXSdWoRihK9y0pxc`) defines screens and flows.

## Figma → code

| What | Where in code | How to update |
| --- | --- | --- |
| Variables (colour, type, spacing, radius, effects) | `design/figma/variables.json` → `src/ds/tokens/tokens.ts` | Re-pull the variables into `variables.json` (Figma MCP `get_variable_defs` on DS • W nodes 1:2744, 1:4601, 1:5770), then `npm run tokens`. CI runs `npm run tokens:check` and fails if the two drift. |
| Icons | `src/ds/icons/generated.ts` | Run the **Sync from Figma** GitHub workflow (or `FIGMA_TOKEN=… npm run sync:icons`). It opens a PR. |
| Illustrations and photos | `assets/figma/` | List the frame in `design/figma/assets.json`, then run the same workflow (or `npm run sync:assets`). |
| Components | `src/ds/*.tsx` | Each file names its Figma node. Props mirror the Figma component properties (Style, Size, State, Icon Only…). |
| Screens | `src/app/**` | Built from the app file with design context; each screen file names its Figma frame. |

The Figma REST Variables API needs an Enterprise plan, so variables are pulled through the Figma MCP / plugin API instead of a token.

## Code → Figma

- **Code Connect** maps each `src/ds` component to its DS • W component so Dev Mode shows real code. See `figma/` once enabled.
- New components or variants that code needs (tab bar, top nav, service card, modal) are proposed on a separate review page in DS • W. Existing pages, components and names are never moved or renamed.
- Built screens can be captured back to a review page next to the original for side-by-side comparison.

## Known DS • W issues (left as-is, to confirm with design)

- `Base/Gray/700` and `Base/Gray/800` are both `#344051`.
- Colors page hex captions for Red, Blue, Green, Primary don't match the variables.
- Button Outline: border is 2 px at Default/Focused but 1 px at Hover/Disabled.
- Button Light: Hover is identical to Default.

## Illustrations and placement (Phase 2)

`design/figma/assets.json` lists each illustration with the screen frame it sits on. `npm run sync:assets`
exports it as PNG (3x) and reads the node's render bounds relative to that frame, writing both into
`src/figma/assets.generated.ts`. `<FigmaArt name="…" />` then draws it at exactly that spot, scaled to the
screen width. Until the first real sync, `npm run sync:assets -- --offline` writes transparent
placeholders and uses the hand-entered `box` fallbacks.
