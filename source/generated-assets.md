# Generated website imagery

Created with built-in image_gen using the supplied page screenshot and the original Signet Motors vehicles as image references. Original model selection photos remain unchanged. These generated files provide editorial page backgrounds.

| Asset | Saved website image | Purpose |
| --- | --- | --- |
| Hero | [hero.webp](../public/images/editorial/hero.webp) | Black Lexus LS outside Signet Motors in warm light |
| About | [about.webp](../public/images/editorial/about.webp) | Row of Lexus and Toyota models at the dealership |
| Finance | [finance.webp](../public/images/editorial/finance.webp) | Supplied white luxury people mover in a New Zealand landscape |
| Contact | [contact.webp](../public/images/editorial/contact.webp) | Editorial black Lexus rear detail |
| Scenic background | [landscape.webp](../public/images/editorial/landscape.webp) | New Zealand hills behind FAQ and About |

The original generated PNGs are retained in `source/editorial/`. Full final prompts, input roles and original tool output paths are saved in [editorial-prompts.json](editorial-prompts.json). No CLI image API was used.


## Matching homepage carousel slides

The RX and Alphard hero backgrounds were made with built-in image_gen using `hero.webp` as the composition/lighting reference and each vehicle's original photo as the identity reference. All three hero slides now share the same full-frame placement, crop, blend and reduced-motion-aware crossfade. The original first hero asset is retained. The model thumbnails and stock photos are unchanged.

- Lexus RX: `public/images/editorial/hero-rx.webp`, with original PNG at `source/editorial/hero-rx.png`.
- Toyota Alphard: `public/images/editorial/hero-alphard.webp`, with original PNG at `source/editorial/hero-alphard.png`.
- Final prompts, input roles and generator output paths are in `source/hero-slide-prompts.json`.

These are editorial page backgrounds rather than evidence of vehicle condition or current stock. Only the first slide is priority-loaded; companion images load with low fetch priority. Vehicle selector names and original image previews remain paired with the correct background.
