# Junibot component library

Open `/components` for a live catalog. Instagram and YouTube remain dedicated video screens; there is no starter landing page.

## Layout

```text
src/components/library/
  theme.ts                 Nunito, palette and corner radii
  catalog.ts               Discoverable 3D model names, options and examples
  index.ts                 Public exports
  three/                   Rover, Wheel, Gear, Bolt, Screwdriver, Wrench, Device
  ui/                      Button, Input, Heading, Text, ColourSwatch, ImageCard, ConfirmDialog
  ModelPreview.tsx         One demand-rendered canvas for catalog inspection
```

The video and library import the same model files. There are no separate preview copies. Rover composes Wheel; rounded model parts use Drei RoundedBox. Keep model components presentational: take explicit props, avoid clocks, network calls, random positions, effects that change animation state or animation hooks. Remotion sequences pass frame-derived animation values; the interactive catalog passes control values. Position, rotate and scale tools with a standard Three.js parent group.

## Reusable options

| Component | Options |
| --- | --- |
| Rover | `accent`, `explosion` (0–1), `spin` (radians) |
| Wheel | `position` tuple, `spin` (radians) |
| Gear | `rotation` (radians), `colour` |
| Bolt, Wrench, Device | Place inside a Three.js group for transforms |
| Screwdriver | `accent` |
| Button | Native button props plus `variant` (`primary`, `secondary`, `danger`) |
| Input | Native input props plus `label` and optional `hint` |
| Heading | `as` (`h1`, `h2`, `h3`) and `size` (`hero`, `section`, `card`) |
| Text | `tone` (`default`, `muted`) |
| ColourSwatch | `name`, `colour` |

Shared video elements are ReelScene, ReelStage, SceneDetail, Subtitle and VideoPreview. Keep sequence composition in `src/video` and chapter/subtitle content in `src/data/junibot.ts`. `index.ts` exposes shared elements for discovery; import individual modules in performance-sensitive scenes.

## Add the next piece

1. Look for a suitable existing component before adding a new one.
2. Add one focused component under `three/` or `ui/`, with typed props and shared theme values.
3. Add a public export. For a 3D part, add a catalog record and a selection in ModelPreview; the gallery uses one canvas so extra catalog items do not add idle WebGL renderers.
4. Compose it into the relevant scene and pass animation values calculated from Remotion's frame.
5. Check both aspect ratios and the library, then run Bun type/lint/tests/build checks.

## Typography

Nunito is self-hosted. The app loads local WOFF2 files through CSS; Remotion loads the same files through `@remotion/fonts` so rendering waits for the font. Weights 400, 600, 700 and 800 are provided. The font license is retained in `public/fonts/Nunito-LICENSE.txt`. Keep the font files local so video generation does not rely on Google Fonts requests.

Avoid a second theme, duplicate robot meshes, arbitrary new font families or duplicated controls when adding future screens. Extend the kit deliberately when a new piece is needed.

## Static image controls

The /images route uses shared ImageCard and ConfirmDialog components from library/ui. ImageCard accepts image metadata, a disabled state and an onDelete callback. ConfirmDialog accepts controlled open/busy states, title/description, an optional error, confirmation text, and confirm/cancel handlers; it uses a native modal dialog with Cancel focused first. The danger button variant is used for file deletion. The gallery persists deletions through the local image API into the assets/static folder.
