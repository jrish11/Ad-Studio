# Extend the studio

The browser and the CLI both call `player(input)` in player.mjs. It loads the template once, then draws a complete frame for a supplied frame index. The canvas must be deterministic when you seek backward. Avoid clocks, unseeded randomness, remote assets and animation state that depends on the last frame.

1. Add a unique file-safe cut name in cuts.json with [seconds, width, height]. At 60 fps choose a whole frame count. Provide matching MP3 files under mixes/ and audio/ plus a cover JPEG under previews/. Add the row to CUTS.md.
2. Register the script, poster time, chronological scene markers and editable fields in catalog.mjs. Keep the first marker at zero. Explicitly map subject IDs. The player reads dimensions from cuts.json.
3. Add the template module to templates/. Its exported create function receives loaded assets, copy, orientation, subject and credit choice. Return a function accepting seconds and returning a canvas. Load extra images in player.mjs. For a tiny example, the signature module returns a credit canvas at a chosen time.
4. Check text bounds, background coverage, stills at every transition and a final export. Run npm test and npm run proof. The first and final frames matter as much as the poster. A JSON handoff contains project settings only. Commit any new source and allowed assets separately.
5. Keep the server bound to loopback. The export endpoint accepts same-origin JSON from the studio. It selects known templates and tracks, and only serves exports created in that session. Local audio paths are CLI-only. No web deployment is required.
