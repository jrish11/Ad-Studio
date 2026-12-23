---
name: theto-ads
description: Direct, build and review Theto video ads from a brief, music or footage. Use for After Hours stories, JR credits, Legacy edits, phone reveals, animated whiteboards, AP lessons, SaaS launch spots and vertical or widescreen adaptations.
---

Read references/direction.md. Work from the repository root with README.md and CUTS.md. If installed separately, locate the checkout before rendering.

1. Write a one-line brief naming the student, obstacle, action and visible result. Use only verified features. Default to a private review draft.
2. Sketch three different first frames. Choose the one that makes sense muted in one second. Select an editable cut or build a fresh timeline from a recipe. Match aspect ratio to placement.
3. Listen to the selected audio. Mark attacks, rests and changes of phrase. Map the reveal, proof and resolution to those markers. Check whether there is existing speech before recording narration.
4. Make a shot list with in/out times, exact copy, intended eye position, source asset and sound cue. Replace generic adjectives with a question the viewer can answer. Show a complete correct step.
5. Start with npm start and a saved project JSON for copy or soundtrack changes. Use studio/catalog.mjs for timing and field definitions. For new animation, edit the template source. Run npm test and npm run proof, then npm run export -- examples/Quiz.json or substitute the chosen project path. For new styles, follow studio/DEVELOPMENT.md and register the style in studio/catalog.mjs, define duration in cuts.json and supply a track explicitly. Inspect at phone size and full resolution.
6. Review the opening and ending muted, then watch with sound. Reject blank transitions, clipped labels, unreadable claims, duplicate narration, wrong math and unsupported promises. Fix and export again. Deliver the movie, project JSON, changed source, source notes, remaining rights checks and a single best improvement. Never publish without authorization.
