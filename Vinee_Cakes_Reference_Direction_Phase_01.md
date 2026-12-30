# Vinee Cakes — Reference Direction & Phase 01 Hero Brief

## Project direction

Create a bold, immersive cake showcase for **Vinee Cakes**, inspired by the uploaded donut-website reference video. The reference is used for its visual language and interaction style, not copied literally.

This is a cake brand showcase, not a recipe website and not an online ordering/e-commerce build at this stage.

### Core creative idea

A flavour-led hero experience: the visitor can switch between seven cake flavours. Every selection transforms the hero's cake visual, background, colour palette, oversized typography, descriptive copy, decorative ingredients and accents together.

The opening flavour must be **Red Velvet**.

## Visual language from the reference

Carry over these characteristics:

- A bold, immersive, full-screen product hero.
- Very large, high-impact flavour typography, sometimes extending behind the cake image.
- One dominant cake visual, preferably a high-quality isolated product image or 3D render with transparent background.
- Floating flavour ingredients and small decorative elements around the cake.
- Distinct colour identity for each flavour.
- Clear, simple navigation controls and flavour indicators.
- Strong visual hierarchy and playful premium energy.
- A dramatic but polished composition that feels like a contemporary dessert campaign.

Do not reproduce the reference's donut branding, text, exact layout, or assets. Create an original Vinee Cakes identity.

## Phase 01 — Hero experience only

Implement and perfect the hero before building the book menu or lower sections.

### Opening state: Red Velvet

- Default selected flavour: Red Velvet.
- Counter: `01 / 07`.
- Main background: deep velvet red / burgundy with subtle tonal variation.
- Secondary accents: warm cream, muted rose and restrained cherry red.
- Main visual: a large, photorealistic Red Velvet cake or cake slice. It must look appetising and premium, not like a wireframe, line drawing, generic icon or flat illustration.
- Oversized heading: `RED VELVET` or `Red Velvet`, with expressive editorial typography. The heading may sit behind the cake where layering remains legible.
- Short supporting line: `A timeless classic`.
- A short factual description can be used: `Rich red sponge layered with smooth cream cheese frosting.`
- Primary action: `Explore the Menu`.
- Main controls: previous and next arrows plus a visible flavour selector.
- Small logo/wordmark: `Vinee Cakes`.

### Composition

- Use a 100svh hero on desktop, allowing for browser UI and responsive scaling.
- Keep the full selector visible without clipping at the bottom.
- Place the cake as the dominant visual, generally centre/right, with text balanced on the opposite side. The composition may adapt to the selected cake and screen width.
- Ensure the cake occupies enough of the viewport to be immediately recognisable and appetising.
- Use layered depth: background typography, atmospheric shapes/ingredients, cake product image, then foreground labels and controls.
- Do not fill empty space with random technical marks, wireframe corners, placeholder captions or meaningless ornaments.

### Seven flavour themes

Use these as initial art-direction palettes. Tune shades to the supplied cake photography so text contrast and food colours remain natural.

| Order | Flavour | Suggested palette | Floating visual accents |
|---|---|---|---|
| 01 | Red Velvet | Deep burgundy, velvet red, warm cream, muted rose | Red velvet crumbs, cream swirls, subtle cocoa dust |
| 02 | Chocolate Truffle | Dark cocoa, espresso, caramel, warm ivory | Chocolate curls, cocoa dust, small ganache droplets |
| 03 | Mango | Mango yellow, golden orange, soft cream | Mango cubes, tiny tropical leaf accents |
| 04 | Pineapple | Pineapple gold, pale yellow, muted leaf green | Pineapple pieces, small leaf accents |
| 05 | Strawberry Cake | Strawberry pink, soft rose, cream, berry red | Strawberries, small petals, cream details |
| 06 | Blueberry | Lavender, periwinkle, blueberry violet, pale cream | Blueberries, tiny leaves, subtle berry specks |
| 07 | Wedding Cake | Champagne, ivory, soft gold, muted sage | Delicate petals, tiny gold accents |

Keep colour palettes flavour-specific, but preserve one coherent Vinee Cakes design system (same logo treatment, selector logic, type hierarchy and interaction language).

### Selector and navigation behaviour

- Left/right arrows move to the previous/next flavour.
- Clicking a flavour chip/thumb selects that flavour directly.
- Keyboard left/right arrows work when the page is focused and the visitor is not typing in an input.
- On touch screens, support swipe left/right on the hero.
- Show the active flavour clearly, using a small image/icon or flavour label plus a clear active state.
- Do not auto-advance. The visitor controls the experience.
- Wrap from the last flavour to the first and vice versa, unless the existing project already has an intentional non-looping pattern.
- Prevent animation overlap and state mismatch during rapid clicks.

### Transition choreography

Aim for a polished transition around 700–1000 ms, adjusted for performance and reduced-motion preferences.

When moving forward:
1. Current cake exits slightly left with a controlled scale/fade.
2. The next cake enters from the right, with a subtle scale settle.
3. Background colour and atmospheric layers morph together.
4. Oversized flavour typography transitions directionally and reveals the new name.
5. Short copy and supporting label update with a staggered reveal.
6. Floating ingredients crossfade or drift out/in to match the new flavour.
7. Counter and active selector update in sync.

Reverse the direction when moving backward. Clicking a flavour chip can use a consistent short crossfade/slide transition.

The animation should feel like the whole flavour world is changing, not like a basic slideshow. Keep the product image crisp and readable; avoid excessive blur, spins, elastic bouncing or long waits.

### CTA behaviour

The `Explore the Menu` CTA should be wired to the future book-style menu entry point. For Phase 01, it can scroll to a clearly marked temporary anchor or use a simple placeholder route/state, but do not invent a recipe view or build a recipe page.

## Future Phase — Book-style cake menu (do not build in Phase 01)

The menu will be designed as a premium cake catalogue that feels like opening and browsing a beautifully art-directed book.

### Menu experience

- Clicking `Explore the Menu` opens a book-like menu overlay or dedicated menu view.
- On desktop, show a two-page spread with a visible spine, subtle paper texture, page edges and a realistic but restrained page-turn animation.
- On mobile, show one page at a time with swipe navigation and tap/click page controls. Do not force a tiny two-page spread onto a phone.
- Include a cover page branded `Vinee Cakes` and an inviting title such as `The Cake Collection`.
- Inside pages should be organised by cake category/flavour.
- Each cake entry may contain: cake photograph, cake name, short description, available size/weight and price only when supplied by the business.
- No recipes, preparation instructions, ingredient quantities, cooking methods or recipe links.
- If prices or sizes are not yet provided, use clearly marked editable placeholders in the project data, not invented final values.
- Keep the menu easy to scan; the book interaction must not make finding a cake difficult.
- Provide a clear close/back control to return to the hero with the selected flavour preserved.

### Suggested book structure

1. Cover — Vinee Cakes / The Cake Collection.
2. Opening page — a short brand introduction, optional and concise.
3. Red Velvet collection.
4. Chocolate Truffle collection.
5. Mango and Pineapple collection.
6. Strawberry and Blueberry collection.
7. Wedding Cakes / celebration cakes.
8. Back cover — contact and social details, populated only with confirmed business information.

This is a proposed structure, not confirmed product inventory. Adjust the number of pages to the real cake catalogue once details are supplied.

## Technical implementation guidance

- First inspect the existing repository, framework, components, styles and dependencies.
- Preserve the current app setup and avoid replacing working configuration.
- Use reusable flavour data as the single source of truth (name, order, palette, copy, image path and decorative asset references).
- Keep the selected flavour in one shared state so all hero elements stay synchronised.
- Use the project's existing animation stack where possible. If GSAP is already installed, use it for coordinated transitions. Do not add a heavy library without checking first.
- Use CSS custom properties or a central theme object for flavour-driven colours.
- Use responsive images and lazy loading where suitable.
- Provide graceful fallbacks for missing cake assets. Do not quietly substitute a wedding cake or unrelated image for Red Velvet.
- Respect `prefers-reduced-motion` and avoid requiring animation for basic navigation.
- Ensure visible focus states, accessible arrow labels and sufficient colour contrast.

## Asset requirements

The hero requires a high-quality Red Velvet cake image. Prefer a genuine cutout/transparent-background product visual or a carefully art-directed image that can be layered over the background.

If final photography is not available:
- Create an explicit asset placeholder component with a clear development label outside the presentation view, or use a temporary image that is unmistakably a Red Velvet cake.
- Keep asset paths centralised so final images can be replaced easily.
- Do not use line-art cake illustrations, emoji, generic 3D placeholder cakes or low-quality thumbnails as the main hero asset.

Do not fabricate a real logo asset. A tasteful text wordmark may be used temporarily if the actual logo has not been supplied.

## Out of scope for Phase 01

- Full book menu implementation.
- Recipes or recipe pages.
- Shopping cart, payment, checkout or customer accounts.
- Unconfirmed prices, sizes, phone numbers, addresses or social handles.
- Other homepage sections below the hero.

## Acceptance checklist

- [ ] Red Velvet is the first and default flavour on every fresh load.
- [ ] Counter shows `01 / 07` on first load.
- [ ] The hero uses a clearly identifiable, appetising Red Velvet cake visual.
- [ ] The visual language reflects the uploaded donut-site reference without copying its brand or assets.
- [ ] The flavour name is visually impactful and layered into the composition.
- [ ] Background, typography, copy, accents and floating elements update together for all seven flavours.
- [ ] Previous/next arrows, direct selection, keyboard and touch interactions work.
- [ ] Selector is fully visible on desktop and mobile.
- [ ] Rapid selection does not cause overlapping or out-of-sync animations.
- [ ] There are no wireframe placeholders, technical corner marks or fake product captions in the final presentation.
- [ ] `Explore the Menu` does not open a recipe page.
- [ ] Existing project setup is preserved.
- [ ] Reduced-motion support and basic accessibility are present.
- [ ] Test at 1440 × 900 and common mobile widths.

## Stop condition

Complete Phase 01 only. Run the site, inspect the actual browser output, test all seven flavours, and report:
- files changed;
- dependencies added (if any);
- image assets used and any remaining placeholders;
- tested viewport sizes;
- known issues.

Do not start the book menu until the Red Velvet hero and flavour switching are reviewed and approved.
