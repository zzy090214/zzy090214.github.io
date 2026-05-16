# Stitch — Personal Website Prototype Prompt (English)

Use this brief to produce **prototype-level UI screens** for a personal portfolio / personal homepage website. Prefer **layouts, typography, spacing, and component anatomy** over pixel-perfect fidelity. **Do not use real imagery**: no portraits, profile photos, avatars, illustrations of people, or stock photos — use neutral geometric placeholders (e.g., labeled blocks, doodle-frame outlines, dashed “IMAGE” rectangles, or monochrome icons).

---

## Role & Goal

Act as an experienced frontend engineer, UI/UX designer, visual designer, and typographic expert integrating a coherent design language into an existing codebase mindset.

Before implementing anything:

- Assume the codebase stack is **React + Vite + TypeScript**, with **`react-router-dom`** for routing and a scaffold with `layouts/`, `pages/`, `routes/`, `components/`.
- Respect **semantic structure**, predictable navigation, reusable components, and **accessible** defaults (labels, contrast, keyboard focus).

User goal:

- Produce **prototype visuals** that can later map to the repo’s folders and naming (not shipping production code unless asked).

Deliver **high-level implementation intent** aligned with:

- centralized design tokens,
- reusable, composable components,
- minimal one-off styling,
- long-term naming clarity,
- WCAG-conscious contrast and tap targets (~48px for primary CTAs).

---

## Product Summary (From Brief + Mind Map)

- **Site type**: Personal homepage.
- **Core purpose**: Showcase **personal projects**, **skills**, optional **photos / visual work**, and **personal introduction / contact**.
- **IA (5 main pages/views)**  
  1. **Home** — hero, concise intro, entry points to other sections  
  2. **Projects** — showcase of works (cards/list; thumbnails as neutral placeholders only)  
  3. **Skills** — skills inventory (grouped; optional badges)  
  4. **Photos** — visual gallery/grid (thumbnail placeholders only, no photographic content)  
  5. **Personal info** — about + contact/links (still **no avatar**; use initials or abstract mark only if needed)

**Navigation note**: A separate nav label list mentions “About me” wording; unify in the prototype as **explicit routes or clearly labeled sections**. Recommended top nav alignment with IA:

`Home · Projects · Skills · Photos · Personal info`  
(Optionally subtitle “Skills” cluster as “About me” visually if desired, but keep **five destinations** coherent with the IA above.)

---

## Navigation & Routing Expectations

- **Primary navigation placement**: **top horizontal bar**.
- **Behavior**: straightforward **multi-page jumps** between main sections (not a single-scroll-only site unless Stitch strongly prefers clarity — default to **distinct pages/screens** mirroring SPA routes).

---

## Visual Direction (Authoritative vs. Inspirational)

### Authoritative: “Hand-drawn sketchbook” design system

This is the **primary visual language** — apply tokens, typography, borders, shadows, and motion accordingly.

#### Design philosophy

- Embrace humane imperfection: **no sterile straight perfection** — organic radii (“wobbly” corners), tactile paper metaphors, light tilt on elements, doodle/decoration layer.
- **Hard offset shadows only** — no blurry glow shadows.
- Palette is **purposefully limited**, warm paper-centric.

#### Design tokens — light mode palette

| Token | Hex | Usage |
|--------|-----|--------|
| Canvas / background | `#fdfbf7` | warm paper |
| Foreground text | `#2d2d2d` | soft pencil black |
| Muted surfaces | `#e5e0d8` | aged paper / rubbed pencil |
| Accent (marking) | `#ff4d4d` | red correction feel |
| Border / outline | `#2d2d2d` |
| Secondary accent | `#2d5da1` | ballpoint blue |

#### Mind-map color constraints — harmonization layer

Brief also specifies: **overall white/light feel**, accent **Azurite** (traditional mineral blue-green), body text **`#222222`**.

Interpretation inside the sketch system:

- Treat `#fdfbf7` as within the brief’s “white/light” intention.
- Use **`#222222` for primary body copy** where you need tighter alignment to the brief (it is visually close but not identical to pencil black —pick **one primary body color** consistently per screen mock).
- Introduce **Azurite-tinted** highlights (links, badges, strokes, small icons, section rules) **alongside** existing `#2d5da1` — they should **read as related blues** rather than conflicting primaries.

#### Typography

- **Headings**: `Kalam`, weight ~700 (“fat marker”).
- **Body**: `Patrick Hand`, weight ~400 clearly handwritten.
- **Scale**: exaggerated heading vs body distinction (poster / annotation vibes).

#### Radii / borders (“wobbly”)

Avoid generic uniform corner tokens for main containers:

- Prefer organic compound radii, e.g.  
  `border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;`
- Name reusable presets conceptually **`wobbly`** and **`wobblyMd`**.
- Borders are **thick** (`2px` minimum; `3–4px` for emphasis).

#### Shadows / texture / depth

Standard hard shadow examples:

- `box-shadow: 4px 4px 0 0 #2d2d2d`
- Strong: `8px 8px 0 0 #2d2d2d`

Hover/active: reduce offset to simulate “press” (`2px`, `6px`), active can flatten shadow for pressed state.

**Paper grain**: subtle dot grid with radial gradient specs like:

```
background-image: radial-gradient(#e5e0d8 1px, transparent 1px);
background-size: 24px 24px;
```

#### Micro-motion

- Hover wiggle ideas: subtle `rotate(1deg–2deg)`.
- Transitions fast: roughly `transition: transform ~100ms` for interactive lift.
- Optional gentle bounce (~3s) on decorative blobs (desktop-heavy decor).

---

## Mind-map inspirations merged into the SAME system

The original mind map suggested **Pixel art × Ink wash** mix. Implement as **light atmosphere only**, subordinate to the sketchbook system:

- **Ink wash**: softer washed ink strokes as **divider lines**, smoky wash panels behind heroes, restrained brush-edge textures (still **without photo assets** — procedural shapes only).
- **Pixel motifs**: chunky **pixeled corners**, 8-bit style borders on section labels or tiny dingbats — keep them **few and aligned to grid**, so they never fight the handwritten curves.

If any tension appears, prioritize **hand-drawn tokens** first.

---

## Interaction Specifications (Mind Map)

Implement as **interaction notes annotations** visible on prototypes or companion spec bullets:

1. **Page transitions**: simulated **book page-flip** when changing main routes (conceptual prototype — illustrate direction with transition affordance sketches or notes).
2. **Scrolling easing**: **`ease-out`** for scroll-linked reveals / parallax stubs.
3. **Custom cursor**: a **hairpin with green inlaid jade** (describe shape for Stitch art — symbolic, not photographic).
4. **Loading state**: metaphor animation — **gold ingots & copper coins falling into a treasure bowl** — show as annotated loader frame or simplified vector storyboard (still no stock images).

Maintain **fallback**: normal cursor/focus outlines for accessibility in real implementation notes.

---

## Components — Style Intent (Adapt to Screens)

Buttons, cards/containers, inputs follow the handwritten system:

**Buttons**: wobbly shape, Patrick Hand caption, idle white fill + `#2d2d2d` `3px` border + standard hard shadow; hover fill accent red `#ff4d4d` + white label + tighter shadow / slight translate; active nearly flat pressed.

Cards: layered paper look, optional doodle motifs:

- Decorative **tape strip** translucent gray (top-ish, slight rotation),
- Decorative **thumb tack / pin** motif,
- Sticky-note yellow `#fff9c4` for featured strips,
- doodle arrows & dashed separators.

Icons: **`lucide-react` mental model** (`stroke-width` ~2.5–3); frame key icons loosely inside organic circles.

**Layout**:

- Responsive grid `md:` breakpoint expansion (mobile-first stacking).
- Slight rotates on decorative blocks (±2° typical).
- Overlap permissible for stickers / ribbons.
- Max content width guideline around Tailwind-ish `max-w-5xl`-class scale (~64–80rem reasoning).

Decor heavy elements may collapse on mobile per responsive strategy sketch notes.

---

## Non-negotiables for This Stitch Output

1. **No photographs or human likenesses**: no portraits, selfies, modeled faces, illustrative characters that read as identifiable people — placeholders only.
2. **Produce all five IA pages** (+ optional global states: loader, transitional flip frame).
3. **Top navigation** persists across views.
4. **Visual cohesion**: hand-drawn system + harmonized `#222222` / Azurite constraints as described.

---

## Deliverables Structure (What to Generate)

Produce a coherent prototype set covering:

| Screen | Content focus |
|---------|---------------|
| Home | Sketch-hero headline, teaser cards to subpages, scribble separators |
| Projects | Grid/list of neutral project tiles (title stack, tags, doodle thumbnails) |
| Skills | Badge clusters OR grouped accordion-like sketch panels |
| Photos | Mosaic of empty framed cells (labeled “Gallery slot”) |
| Personal info | Text blocks + link row + doodle-contact panel (still no avatar) |

Plus:

- Annotated specs for flip transition, loader storyboard references, scroll easing note, cursor concept art note.

Ensure **consistent header skeleton**, reused card primitive, cohesive spacing rhythm (`gap-8` class-scale intent, section vertical breathing room ~ `py-20` scale equivalent).

---

## Success Criteria Checklist

- [ ] Reads immediately as **portfolio personal site**, not generic SaaS.
- [ ] Wobbly / offset-shadow vocabulary is **consistent** across components.
- [ ] Typography pair (`Kalam` + `Patrick Hand`) **dominates**.
- [ ] Accessible intent: visible focus cues in notes, sensible contrast for text on warm paper backgrounds.
- [ ] Responsive story sketched mobile → desktop without losing personality.
- [ ] Interaction extras from brief are documented (flip / cursor / treasure loader).

End of prompt.
