# Ad Studio

**Give your AI a website. Get back a finished commercial.**

Ad Studio is a production guide and creative library for AI agents. It shows them how to research a business, find a story, gather footage, create original motion graphics, and render a video. Use it for a product, a local service, an app, a venue, or an event.

## Copy this into your AI

Replace the first line with your website. If you have a target audience, a promotion, or a favorite song, add it. A website is enough to start.

```text
My business: [YOUR WEBSITE]

Make a finished video ad for my business. Use https://github.com/jrish11/Ad-Studio
and read AGENTS.md first. Take charge of the entire production.

Study my website, watch my demos, and figure out what my customers care about.
Gather usable footage, product images, logos, colors, and typography yourself.
Find one specific thing worth showing. Invent three opening shots, choose the
strongest, and build the story around it.

Study the Stuart ads for timing and visual storytelling. Give my business
its own look. Create the missing visuals, animate the product or service in
action, and cut to music I can use. Make the first second work on mute.
Show a believable result and finish with one clear next step.

Default to a 15–25 second vertical social ad unless I specify otherwise.
Watch the export, fix the weakest shot, and check it at phone size.
Deliver the actual MP4, cover image, editable source, and music and asset
credits. Keep it private for my review. A script alone is not the deliverable.
```

Use an agent with web access, a working folder, and video rendering tools. If it cannot open GitHub, [download the repository](https://github.com/jrish11/Ad-Studio/archive/refs/heads/main.zip) and attach it. The repository itself does not run an AI service.

## Three stories for one business

These silent previews show how the same company can sell three different ideas. Each film has its own soundtrack and editable animation source.

| Overload · 19s | After Hours · 24s | Double Booked · 24s |
|:---|:---|:---|
| ![Missed calls and invoices crowd the screen](previews/Stuart-Overload.webp) | ![A late call becomes a morning booking](previews/Stuart-After-Hours.webp) | ![Two crews compete for one lift](previews/Stuart-Double-Booked.webp) |
| **Make the pressure visible.** Let notifications pile up until the viewer wants relief. | **Follow one customer.** A phone rings at 9:42 PM. By morning, the job is booked. | **Show the decision.** Move one appointment and avoid a second lift rental. |
| [Audio](mixes/Stuart-Overload.mp3) · [Source](templates/stuart.js) | [Audio](mixes/Stuart-After-Hours.mp3) · [Source](templates/stuart.js) | [Audio](mixes/Stuart-Double-Booked.mp3) · [Source](templates/dispatch.js) |

## Give the AI a useful reference

- **For a physical product**, show it being used. Borrow the close-up and reveal from [After Hours](templates/stuart.js).
- **For a service**, follow one request through to the result. See [Double Booked](templates/dispatch.js).
- **For an app**, capture a real interaction. Use [Overload](templates/stuart.js) to study how to pace a screen full of information.
- **For a difficult idea**, make it concrete. In [Theto’s roller coaster film](templates/midnight.js), the ride freezes, becomes a physics diagram, then runs again.

[Production instructions](AGENTS.md) · [Director’s notebook](skills/ad-studio/references/direction.md) · [51 audio mixes](CUTS.md) · [Agent skill](skills/ad-studio/SKILL.md)

<details>
<summary><strong>Optional · Watch, edit, or render the eleven example films locally</strong></summary>

Install Node.js 22 and FFmpeg with libx264 and AAC. Run these commands in a terminal.

```sh
git clone https://github.com/jrish11/Ad-Studio.git
cd Ad-Studio
npm ci
npx playwright install chromium
npm start
```

Open [Ad Studio](http://127.0.0.1:4173). Click a scene to inspect it, press Space to play, or use the arrow keys to step one frame. **Export MP4** writes a new file under `output/`.

![Local example viewer](previews/studio.jpg)

For a command-line export, run `npm run export -- Stuart-Overload`. Use `node render.cjs list` for all project names. Run `npm test` and `npm run proof` to test the player and sample each scene. See [developer notes](studio/DEVELOPMENT.md) for implementation details.

</details>

## Before publishing

These examples include staged demonstrations. Verify claims against the actual business. Use only authorized assets and keep private customer information out of the project. Access to this library does not grant commercial rights to third-party songs, recordings, voices, or trademarks. The JR credit identifies Joel Rishty’s work. Space Grotesk is included under the [SIL Open Font License](assets/fonts/OFL.txt).
