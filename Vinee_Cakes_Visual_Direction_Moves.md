# Vinee Cakes — Visual Direction Upgrade

## Purpose

Upgrade the existing Vinee Cakes website with six visual-design moves:

1. Colour blocking
2. Oversized typography
3. Depth layering
4. 3D product render
5. Scroll parallax
6. Cinematic lighting

This is an upgrade to the existing project, not a rebuild. Preserve the current Vinee Cakes identity, seven-flavour selector, flavour-specific theme system, and the planned book-style cake menu. Do not add recipe content.

## Core creative direction

Build a premium, bold, editorial cake showcase that feels like a high-end food advertising campaign. It should be visually memorable, but the cake name, supporting copy, navigation arrows, selector and primary action must remain easy to read and use.

The opening flavour is **Red Velvet**.

### Brand / flavour rules

- Keep the Vinee Cakes logo and brand identity consistent across all flavours.
- Red Velvet is the initial selected flavour on first load.
- The flavour selector continues to control the full hero theme.
- Each flavour has its own background, accent colour, decorative ingredients and cake asset.
- Do not invent prices, weights, availability, business address, telephone number or social handles.
- Do not create recipes, ingredient quantities or cooking instructions.

## The six visual moves

### 1. Colour blocking

Use a small number of large, confident colour areas rather than many gradients, cards or small decorative shapes.

For the Red Velvet opening:
- Main ground: deep velvet burgundy / red.
- Secondary block: a darker wine-red or cocoa-red panel.
- Accent: warm cream or restrained strawberry rose.
- Text: warm ivory / cream with strong contrast.

When the selected cake changes, update the colour blocks to that flavour's palette. Keep the composition and brand typography consistent. Avoid a rainbow of competing colours in one screen.

### 2. Oversized typography

Use the selected flavour name as a large editorial headline, potentially spanning much of the hero width.

- Red Velvet is the first headline.
- Use a distinctive display serif or condensed display face paired with one clean sans-serif body face.
- Headline must remain fully readable at desktop and mobile sizes.
- Do not place essential text behind the cake or under decorative assets.
- Avoid shrinking the type to solve layout problems; recompose the layout instead.
- Keep supporting copy short and readable.

### 3. Depth layering

Create a clear back-to-front stack:

1. Background colour blocks and subtle atmospheric texture.
2. Oversized flavour typography.
3. Cake product render / transparent cake cutout.
4. Small flavour-specific floating elements such as crumbs, strawberries or chocolate pieces.
5. Foreground controls and text where needed for usability.

Use controlled shadows, scale differences and small movement offsets to create depth. The cake may overlap decorative background typography only where the text remains legible. It must never obscure the complete flavour name, description, arrows or selector.

### 4. 3D product render

The cake should look like a carefully lit premium product shot, not a flat icon or line illustration.

Preferred asset order:
1. A real Vinee Cakes product photograph with background removed, if supplied.
2. An approved high-resolution photorealistic 3D render with transparent background.
3. A high-resolution cutout image as a 2.5D fallback.
4. A clearly labelled temporary placeholder only when no usable cake asset exists.

If the project already contains a genuine 3D model (for example GLB/GLTF), inspect it and consider using Three.js only if it can be integrated without hurting loading speed or the existing architecture. Do not introduce a fake 3D model or a heavy 3D dependency just for appearance.

Product lighting should have one consistent direction:
- Soft key light from upper left.
- Restrained rim light on the opposite edge.
- Natural contact shadow beneath the cake.
- Realistic highlights on frosting and cream.
- No excessive glow, plastic surfaces or mismatched shadows.

A transparent cutout with layered depth, gentle rotation and realistic shadows is acceptable as a 2.5D fallback. Do not describe it as a true 3D model.

### 5. Scroll parallax

Use parallax selectively, not on every element or every section.

- Distant background shapes: slow movement.
- Midground cake decoration: moderate movement.
- Foreground crumbs / fruit: slightly faster movement.
- Keep all essential text and controls stationary or nearly stationary.
- Limit the number of moving layers; avoid motion that distracts from browsing.
- On mobile, reduce the movement distance and disable costly effects when necessary.

The hero selector should remain directly interactive. Scroll parallax must not interfere with arrow clicks, touch swipes, menu links or browser scrolling.

### 6. Cinematic lighting

Use lighting as atmosphere, not as a filter over the entire interface.

For Red Velvet:
- Deep burgundy environment.
- One broad warm spotlight / beam aimed at the cake.
- Soft rim light to separate the cake from the background.
- Very subtle floating dust or cake crumbs visible mainly in the light.
- Keep text outside the brightest part of the beam or apply enough contrast for readability.

Reserve the strongest cinematic lighting for the hero and possibly one closing feature section. Do not apply a dark cinematic treatment to every page or to the book menu if it hurts reading comfort.

## How the six moves are distributed

Do not run all six at full intensity in every section. Use them as a system:

### Hero — Red Velvet
- Primary: colour blocking, oversized typography, depth layering, product render.
- Supporting: restrained cinematic lighting.
- Keep the text in a protected left-side area and the cake in a separate right-side visual area at desktop widths.
- Preserve working arrow navigation and flavour selector.

### Flavour changes
- Transition the colour blocks, cake render, flavour name and flavour-specific decorative elements together.
- Use a short, smooth transition; avoid flashing or sudden layout jumps.
- Prevent animation overlap when users click rapidly.

### Cake book menu (later phase)
- Use clean editorial page layouts, large real cake images and subtle page-turn motion.
- Use colour blocking as a page or chapter accent, but protect readability.
- Do not add recipes. Menu content only: cake name, short description, size options and price only when supplied by the owner.

### Selected scroll sections (later phase)
- Use scroll parallax for a small number of decorative ingredients and product elements.
- Keep text stable and readable.

### Closing / contact scene (later phase)
- Use a restrained cinematic-light treatment to create a memorable finish.
- Contact details must remain clear and tappable.

## Layout and readability requirements

- The desktop hero must have clear text and cake zones. The cake must not cover the flavour name, description or buttons.
- The flavour selector and arrows must remain visible and usable.
- Maintain contrast against every flavour palette.
- On mobile, reflow the text and cake vertically rather than overlapping them.
- No horizontal overflow at common mobile widths.
- Respect `prefers-reduced-motion`; provide a still version with no essential information lost.
- Keep interactive controls keyboard accessible, with visible focus states and descriptive labels.
- Avoid excessive motion, flashing, long blocking animations and large layout shifts.

## Performance requirements

- Prefer optimized WebP/AVIF assets and appropriate responsive image sizes.
- Lazy-load below-the-fold visuals.
- Preload only the initial Red Velvet hero asset if beneficial.
- Avoid loading all seven large cake assets at full resolution at initial page load.
- Use transform/opacity for animation where possible.
- Avoid scroll handlers that perform expensive layout work; use the existing animation framework or requestAnimationFrame appropriately.
- Do not add Three.js unless a real 3D asset exists and the benefit justifies the bundle and rendering cost.

## Implementation instructions for Antigravity

1. Inspect the existing app, framework, component structure, current hero, flavour data and installed animation dependencies.
2. Read the existing CSS and understand the current layering problem before changing styles.
3. Preserve working functionality and project conventions.
4. Make the six moves reusable and theme-driven rather than hardcoding a different page per flavour.
5. Use the current flavour state as the single source of truth for background palette, headline, cake asset and floating elements.
6. Keep the current project architecture; do not replace it with a single static HTML page.
7. Do not invent missing photos or business details. Clearly identify any assets that must be supplied.
8. Work in small, reviewable changes. Do not build the book menu or the rest of the site as part of the hero upgrade unless explicitly requested in a later phase.

## Acceptance checklist

- [ ] Red Velvet is selected on first load.
- [ ] The opening screen uses bold colour blocking.
- [ ] Oversized RED VELVET typography is fully readable.
- [ ] Cake is a high-quality product visual, not a line drawing.
- [ ] Depth is clear, with cake, typography and decorative elements on intentional layers.
- [ ] Cake never obscures essential text or controls.
- [ ] Lighting direction and contact shadow are consistent.
- [ ] Flavour switching updates cake, palette, text and decorations together.
- [ ] Arrow and selector navigation still work.
- [ ] Parallax is restrained and does not move essential text.
- [ ] Mobile layout stacks content without overlap or horizontal scrolling.
- [ ] Reduced-motion preference is respected.
- [ ] Initial page load is not burdened by all seven large image assets.
- [ ] No recipes or invented business details have been added.

## Stop condition

For the next implementation pass, upgrade only the existing hero and flavour-switching experience with the visual system above. Do not implement the book menu yet. Run the project, inspect desktop and mobile screenshots, list changed files and identify missing cake assets. Stop for review.
