# Vinee Cakes — Hero Refinement: Text Readability & Cake Composition

## Goal

Refine the existing Vinee Cakes interactive flavour hero. The current visual direction is good: keep the rich flavour backgrounds, oversized editorial typography, large realistic cake visual, floating ingredients, arrows, and bottom flavour selector.

The main problem is that the cake image overlaps and hides the flavour heading. In the current Red Velvet screen, the oversized `RED VELVET` title is placed behind the cake, so only fragments of the words are visible. This makes the hero look visually dramatic but makes its most important text difficult to read.

**Fix the composition, not the concept.** Do not remove the oversized typography or shrink everything until the hero looks generic.

## 1. Required Red Velvet composition

Use a deliberate two-zone layout on desktop:

- **Left text zone:** approximately 42–46% of the usable hero width.
- **Right cake zone:** approximately 48–54% of the usable hero width.
- Keep a clear visual gutter between the zones.
- The heading, subheading, description, and `Explore the Menu` CTA must remain fully readable at all times.
- The cake must not cover any character of the primary heading or any part of the supporting copy or CTA.

The title may remain oversized and editorial, but its complete readable version must sit inside the left text zone. Do not position the only copy of the title behind the cake.

Recommended composition:

- Brand mark stays near the top-left.
- Small eyebrow label such as `FEATURED CAKE` above the title.
- Large two-line flavour title: `RED` / `VELVET` or an elegant single/two-line arrangement that fits the left column.
- Short tagline and description beneath it.
- `Explore the Menu` button below the description.
- Large photorealistic Red Velvet cake on the right, visually dominant but fully contained within its own visual zone.
- Floating crumbs/cream details can surround the cake, but must not cross over the readable text area.

## 2. Layering and overlap rules

Do not solve this only by adding a higher `z-index` to the text. The preferred fix is correct layout and spacing so the title and cake do not collide in the first place.

- Put the main hero content in a responsive grid or equivalent layout with separate text and cake containers.
- Keep the text container above decorative background layers.
- Keep the cake image inside the cake container with `object-fit: contain` (or the project's equivalent) so it does not intrude into the text column.
- Use explicit stacking contexts only where necessary.
- Keep decorative oversized background lettering separate from the accessible/visible main heading. If decorative lettering is retained behind the cake, make it a low-contrast visual texture and do not rely on it as the readable title.
- Ensure floating particles and decorative graphics have `pointer-events: none` and cannot obscure the copy.
- Do not clip the heading with `overflow: hidden` on an ancestor.

## 3. Typography and contrast

- Preserve the premium editorial serif direction for the main flavour title.
- Use warm ivory/cream text against the burgundy background.
- Keep sufficient contrast for small text too.
- Avoid placing thin text over bright cake frosting or high-detail areas.
- Maintain comfortable line height and a sensible maximum line width for the tagline and description.
- The title should remain large, but scale responsively using the project's existing styling approach (for example, a fluid `clamp()` size if appropriate).

## 4. Cake image treatment

- Keep the cake large and visually impressive.
- Position it to the right of the copy on desktop.
- Preserve natural proportions; do not stretch the image.
- Avoid cropping off the top, base, or slice details that make the Red Velvet cake recognisable.
- A subtle shadow, glow, or soft vignette may help separate it from the background, but do not add a visible rectangular image box unless already part of the approved design.

## 5. Responsive behaviour

### Desktop (reference viewport: 1910 × 1080 and 1440 × 900)
- Text remains in the left zone; cake remains in the right zone.
- No text/cake overlap at either viewport.
- Arrows stay visible and do not collide with text or cake.
- Flavour selector remains fully visible at the bottom of the hero.

### Tablet
- Reduce cake scale and title size progressively.
- Keep a clear gap between text and cake as long as a side-by-side layout is used.
- Switch to a stacked composition before the two zones begin to collide.

### Mobile
- Use a clean stacked layout: brand, title and copy first; cake below or offset beneath the copy; selector below the hero content.
- Do not layer the cake over the heading.
- Keep arrows accessible and flavour choices usable with touch.
- No horizontal overflow or clipped text.

## 6. Preserve existing functionality and visual identity

Do not redesign the entire site.

Preserve:
- The current Vinee Cakes branding.
- The seven-flavour selector and its active state.
- Previous/next arrow behaviour.
- Keyboard navigation and touch interactions if already implemented.
- The existing flavour theme data and colour transitions.
- The current Red Velvet burgundy visual identity.
- The `Explore the Menu` CTA.

The first selected flavour must remain Red Velvet (`01 / 07`). Do not start on Wedding Cake.

Do not add recipes, recipe instructions, ingredient quantities, or unrelated sections.

## 7. Acceptance checklist

The refinement is complete only when:

- [ ] The full `RED VELVET` heading is visible and readable.
- [ ] No part of the cake covers the heading, tagline, description, or CTA.
- [ ] The cake remains large and visually dominant.
- [ ] Text and cake occupy clearly separate visual zones on desktop.
- [ ] The layout works at 1910 × 1080 and 1440 × 900.
- [ ] Mobile uses a deliberate stacked layout without overlap.
- [ ] All navigation controls and the flavour selector remain visible and functional.
- [ ] Switching to another flavour does not reintroduce text/cake collision.
- [ ] No unrelated design changes or new sections are introduced.

## 8. Implementation workflow

1. Inspect the current hero component, layout styles, image positioning, and animation code.
2. Identify which positioning or transform causes the cake to overlap the heading.
3. Correct the structural layout first; avoid random margin and z-index patches.
4. Apply the same responsive composition rules to every flavour theme, allowing each theme's own colours and imagery to change.
5. Test the Red Velvet hero and then switch through all seven flavours to confirm the text-safe area is maintained.
6. Test desktop and mobile layouts in the browser.
7. Report the files changed and any image/layout limitations.

**Scope boundary:** This task is only a hero readability and composition refinement. Do not begin the book-style cake menu or later website phases.
