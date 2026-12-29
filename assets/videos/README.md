# Versioned video assets

These MP4s are part of the application and belong in Git:

- `junibot-instagram.mp4` — 9:16, 720×1280, 40 seconds, silent with subtitles.
- `junibot-youtube.mp4` — 16:9, 1280×720, 40 seconds, silent with subtitles.

The adjacent JSON records describe the completed videos and make their Download buttons available on a fresh checkout. The server prefers newer local exports when present and falls back to these committed assets when `out/` is absent.

Completing an export updates the corresponding MP4 and metadata here. Include those asset changes in the next commit whenever the displayed video changes. The large temporary rendering bundle, browser binaries and intermediate files stay in ignored runtime/dependency folders.
