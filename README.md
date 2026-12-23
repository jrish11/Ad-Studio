# Theto Ad Studio

**Make an ad that belongs beside the best Theto has ever made.**

Start with a question a student would actually ask. Spend the rest of the ad showing the moment the answer makes sense.

![Legacy preview](previews/Legacy.jpg)

## Paste this into Claude or Codex

> Read skills/theto-ads/SKILL.md, its director’s guide, and CUTS.md. Make a fresh Theto ad about [subject] for [platform]. Pitch three opening frames, choose the strongest, then build the ad. Use a mix I’ve cleared or the matching silent track. Show one real teaching moment. Render a draft, inspect the cuts and math, fix the weakest shot, and send me the export with its audio and footage sources. Keep it private for review.

Give the assistant access to this checkout. A private URL alone may be inaccessible.

## Pick a starting point

| Editable cut | Where to edit | What to change first |
|---|---|---|
| Legacy | templates/legacy.js | Replace the opening words and the problem inside draw(). Update the quiz too. |
| Draws-With-You | templates/bounce.js | Change the camera targets and the drawing sequence. |
| Draws-With-You-Vertical | templates/drawsV.js | Reframe the board, replies and pointer together. |
| Calculus-BC | templates/bc.js | Keep both endpoint tests visible. |
| AP-Physics, AP-Chemistry, AP-Statistics | templates/ap.js | Edit the subject branch, answer and illustration together. |

[All 47 audio mixes and durations](CUTS.md) · [Director’s guide](skills/theto-ads/references/direction.md) · [Preview stills](previews/)

## Render locally

Use Node 22, npm, Bash and FFmpeg with libx264. Run from the repository root.

```sh
npm install
npx playwright install chromium
npm run proof
./export.sh Legacy
./export.sh Draws-With-You-Vertical audio/Draws-With-You-Vertical.mp3
./export.sh AP-Physics "/path/to/cleared music.mp3"
```

Proof samples each template twice a second and saves one representative JPEG per cut. Export writes output/CutName.mp4 at 60 fps. Each run replaces the previous export of that name. The soundtrack is trimmed or padded to picture length. Retime the edit if you swap music. Helvetica Neue with Arial fallback was used on Mac. Check line widths on other systems.

## Audio and permissions

- mixes/ holds the original ads’ audio extracted as MP3, including dialogue and effects where present. These are finished mixes.
- audio/Legacy-original.mp3 and audio/Windburn-original.mp3 are the standalone source tracks. Other audio/ files are silent timing guides.
- Keep these references internal. Obtain permission for music, voices, likenesses and source footage before distribution or paid placement. Repository access grants no third-party licenses.
- The boards include staged illustrations. Describe them as demos. For a claim about live behavior, record the current product with synthetic notes and a clean session.
