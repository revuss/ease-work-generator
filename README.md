# Junibot Video Studio

Two dedicated browser screens, with no starter landing page:

- http://localhost:3000/instagram — 720×1280, 9:16 Instagram Reel.
- http://localhost:3000/youtube — 1280×720, 16:9 YouTube video.
- `/` opens the Instagram screen directly.

Both versions share the same 40-second, six-scene story and burnt-in subtitles. They are silent: no voiceover or music. The browser offers scene navigation, a closing brand name, accent colour, live preview, Create video, progress, cancellation and MP4 download. One export runs at a time with one renderer worker. Generating a full 3D video may take several minutes on an 8 GB laptop.

## Reference and accuracy

Colours and mascot details reference https://www.junibuild.com/. Its public information confirms Grades 3–5, visual-block rover missions, JuniBot hints and parent progress tracking. The supplied broader mechanics story is represented with illustrations. The site does not expose the signed-in workshop publicly; the reel is visibly labelled ILLUSTRATIVE SCENES rather than presented as actual product footage. Unverified mobile-support / parent-control wording was narrowed to browser-based learning and parent progress tracking. The site recommends laptop/desktop use.

## Reuse and timing

- `src/data/junibot.ts`: chapter timings, subtitle cues, palette and caption.
- `src/components/library/three/`: reusable Rover, Wheel, Gear, Bolt, Screwdriver, Wrench and Device components. Rounded parts use Drei RoundedBox.
- `src/video/junibot/`: shared scene layout, 3D stage, illustrative feature cards and subtitle renderer.
- `src/video/JunibotVideo.tsx`: one shared frame-driven storyboard for both ratios.
- `src/video/config.ts`: fixed, validated output formats.
- `src/components/library/ui/`: typed, reusable Button and labelled Input.
- `src/pages/VideoWorkspace.tsx`: reusable format workspace.
- `server/`: same-origin loopback-only render APIs using matching Remotion bundler and renderer packages.

Model positions, assembly, tool changes, wheel movement and typography depend on the current frame, not real-time animation hooks. The reusable live physics demo remains in source as an experiment; it is not part of this video.

## Downloads

Create video snapshots the selected format, closing title and accent. The exported MP4 has H.264 video and no audio track. Completed outputs are saved under `out/exports/`; each format screen retains its own latest download. Completed export metadata is restored after a server restart; a page reload reconnects to any active render. In-progress renders are not resumed after a server restart. Browser edits are not persisted after reload.

The workspace also downloads the post caption and `.srt` subtitles from `public/junibot/`. Update cues in the data module and run `bun run scripts/writeSubtitles.ts` to regenerate the SRT.

## Development (Bun only)

```sh
bun install
bun run dev
bun run typecheck
bun run lint
bun test
bun run build
```

End users do not need render commands. Optional developer scripts (`studio`, `render`, `render:youtube`, `still`) remain available. Remotion downloads its rendering browser on first use. The export API is installed in the Rsbuild dev and preview processes; hosting only static `dist/` files does not provide a renderer.

All Remotion packages must stay on the same exact version. React Three Fiber 9 and Rapier 2 pair with React 19.
## Component library

Open http://localhost:3000/components to preview the same 3D parts used in the videos, inspect props, try UI controls and review the shared palette and Nunito typography. See docs/COMPONENT_LIBRARY.md for extension conventions. The font is self-hosted and loaded consistently for both browser previews and video captures.

## Static images

Open `/images` to browse image files under the project-root `assets/static` folder, including nested folders. The gallery reads the filesystem on initial load and when Refresh folder is clicked; it does not poll or keep a separate database/manifest. Future image files appear on refresh.

Delete image opens a confirmation dialog. Confirming permanently unlinks the selected file from `assets/static`; the file is not merely hidden from the UI and there is no undo/recycle-bin operation. Cancel leaves the folder unchanged. ImageCard and ConfirmDialog are reusable library components. Keep any originals/backups you need outside the gallery folder.

The local dev/preview server exposes `GET /api/images`, `GET/HEAD /api/images/file?path=...` and `DELETE /api/images/file?path=...`. Writes require a same-origin loopback request with JSON content type. Paths are constrained to regular image files inside `assets/static`; traversal, NTFS stream paths and symbolic-link escapes are rejected. SVG responses are sandboxed. Unknown image formats are not listed; formats a browser cannot decode get an Open original fallback. Static `dist/` hosting alone does not provide filesystem listing or deletion.
## Assets included in Git

All artwork in assets/static, public logos, font files and licenses, caption/subtitle files, and the current completed MP4s in assets/videos are versioned. A fresh checkout can display the same images and offer both finished video downloads without first rendering them. Completed exports update assets/videos so future video changes can be included in the next commit. The server uses newer local clips when available and falls back to the committed videos when out/ is absent. Build/dependency/render caches and duplicate output archives remain ignored.
