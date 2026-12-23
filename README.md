# Theto Ad Studio

Make a 60 fps Theto ad from a working edit. Jump straight to the hook, rewrite it, audition a soundtrack and export a new cut. The editor runs on your computer.

![Theto Ad Studio showing After Hours and its editable timeline](previews/studio.jpg)

## First run

Use Node.js 22, npm and a Chromium-based browser. MP4 export requires FFmpeg with libx264 and AAC. On macOS with Homebrew, use `brew install ffmpeg`. No API keys are needed.

```sh
git clone https://github.com/jrish11/Theto-Ad-Studio.git
cd Theto-Ad-Studio
npm ci
npx playwright install chromium
npm start
```

Open [the local studio](http://127.0.0.1:4173). Leave the terminal running while exporting. If the port is busy, use `PORT=4180 npm start` and open the printed address. Preview and still capture work without FFmpeg.

### Make your first cut

1. Select **Open JSON** and choose [examples/Finals.json](examples/Finals.json) for a physics spot or [examples/Quiz.json](examples/Quiz.json) for a 14-second algebra edit.
2. Click a text field to see where it appears. Keep lines short. Click any scene thumbnail to inspect it. Use the arrow keys outside the fields to step by one frame.
3. Choose a mix or a silent guide. Mute only affects playback. A different soundtrack keeps the existing visual timing. Check the duration hint and listen for speech.
4. Use **Save JSON** before closing the tab. This saves the template, copy, mix and signature setting. Another creator needs the same repo version to reopen your file.
5. **Export MP4** renders the entire edit into a unique file in `output/`. You can also save the displayed frame as a PNG. Review the result before sharing.

## Pick a template

| Template | Length | Best starting point | Source |
|---|---:|---|---|
| After-Hours | 23.60s | A night ride becomes an AP Physics problem and then a daytime replay. Disable JR for a 21.8s version without corner marks or credit. | [Night ride](templates/midnight.js) · [JR](templates/signature.js) |
| Legacy | 14s | Fast cuts from notes to an algebra quiz | [Beat sequence](templates/legacy.js) |
| Draws-With-You | 17.48s | The tutor draws a triangle and solves for the hypotenuse | [Landscape](templates/bounce.js) |
| Draws-With-You-Vertical | 17.48s | Portrait composition for short-form video | [Portrait](templates/drawsV.js) |
| Calculus-BC | 24.92s | Power series and endpoint tests | [Calculus](templates/bc.js) |
| AP-Physics | 24.92s | Loop mechanics | [Physics](templates/ap.js) |
| AP-Chemistry | 24.92s | Buffer reaction | [Chemistry](templates/ap.js) |
| AP-Statistics | 24.92s | Conditional probability | [Statistics](templates/ap.js) |

These are the eight editable pictures. [The 48-cut library](CUTS.md) also includes audio-only references. Edit the animation source to change the underlying lesson, layout or scene timing. Preview text can vary across operating systems because some legacy templates use system fonts.

## Give an AI editor a brief

> Read skills/theto-ads/SKILL.md and its director’s guide. Make a new [subject] ad for [platform]. Give me three first frames and pick the best one. Build that cut using a single verified teaching example. Use a silent guide unless I name a cleared mix. Show the moment the idea clicks. Check the math, review transitions at phone size, then deliver a private MP4, project JSON and any changed source files.

Give the editor access to a checkout. A private link alone may be inaccessible. See [the director’s notes](skills/theto-ads/references/direction.md) for scene timings and creative references.

## Command line

```sh
node render.cjs list
npm run export -- Legacy
npm run export -- examples/Finals.json
./export.sh AP-Physics "/path/to/cleared music.mp3"
npm test
npm run proof
```

Use `FFMPEG=/absolute/path/to/ffmpeg npm start` to select a binary. Proof samples all projects at half-second intervals and writes scene JPEGs to `output/proofs/`. Set `STUDIO_EXPORT_TEST=1 npm test` to render an MP4 through the editor’s export endpoint. [Developer guide](studio/DEVELOPMENT.md)

## Audio, footage and permission

- [mixes/](mixes/) contains audio-only edits, including dialogue and effects where present. [audio/](audio/) holds matching silent guides plus the separate Legacy and Windburn originals. The editor uses the mixes or silence. Supply a separate track through the CLI.
- These are private creative references. Check rights to music, voices, logos and likenesses before distribution or paid placement. Use the JR credit only for work Joel Rishty made. Space Grotesk is bundled under the [SIL Open Font License](assets/fonts/OFL.txt).
- The boards are staged demonstrations. For live product claims, record the current app using synthetic notes and a clean account. Keep student materials and credentials out of the repository.
