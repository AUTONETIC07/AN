# Design System Strategy: The Kinetic Ether

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Ether."** 

In the world of AI automation, the "machine" is no longer a physical box; it is an invisible, high-speed flow of data and intelligence. This design system moves away from static, boxy templates and adopts a high-end editorial layout that feels both architectural and fluid. We achieve this through **intentional asymmetry**, where large typographic headers anchor the page while UI components float in a layered, multi-dimensional space. By utilizing varying depths of dark surfaces and neon accents, we create a "Command Center" aesthetic that feels premium, authoritative, and futuristic.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep obsidian tones (`#10131a`) punctuated by hyper-saturated electric violets and cyans.

### The "No-Line" Rule
To maintain a high-end, seamless feel, **1px solid borders are strictly prohibited for sectioning.** Traditional dividers scream "generic template." Instead, boundaries must be defined by:
*   **Tonal Shifts:** Transitioning from `surface` to `surface-container-low`.
*   **Negative Space:** Using generous margins (3xl+) to let the eye define the grouping.
*   **Subtle Glows:** Using a soft outer glow of `primary` (at 5% opacity) to suggest an edge.

### Surface Hierarchy & Nesting
Treat the UI as a series of floating plates. Use the `surface-container` tiers to create "nested" depth:
1.  **Canvas:** `surface-dim` (#10131a)
2.  **Section Base:** `surface-container-low` (#191c22)
3.  **Component Cards:** `surface-container` (#1d2026)
4.  **Interactive Elements:** `surface-container-high` (#272a31)

### The "Glass & Gradient" Rule
Standard flat buttons are insufficient for a futuristic agency. 
*   **CTAs:** Utilize a linear gradient from `primary` (#cebdff) to `primary_container` (#6f2cff) at a 135-degree angle.
*   **Floating Navigation:** Use `surface_variant` (#32353c) at 60% opacity with a `24px backdrop-blur` to create a premium frosted glass effect.

---

### 3. Typography: The Editorial Edge
This system leverages a sharp contrast between technical precision and human-centric readability.

*   **The Technical Anchor (Display & Headlines):** Using **Space Grotesk**. This font’s geometric quirks evoke a "code-meets-design" feel. Use `display-lg` (3.5rem) with negative letter-spacing (-0.02em) for hero sections to create an aggressive, modern impact.
*   **The Clarity Layer (Body & Labels):** Using **Inter**. Chosen for its exceptional legibility. All body text should use `body-lg` (1rem) with a generous line-height (1.6) to ensure the technical content feels approachable.
*   **Visual Soul:** Use `label-md` in `secondary` (#a2e7ff) with `all-caps` and `0.1em letter-spacing` for category tags or "Micro-copy" to reinforce the high-tech, automated aesthetic.

---

## 4. Elevation & Depth
We eschew traditional drop shadows in favor of **Tonal Layering** and **Ambient Light**.

*   **The Layering Principle:** To lift an object, do not add a black shadow. Instead, place a `surface-container-highest` card on top of a `surface-container-low` background. The color shift provides the lift.
*   **Ambient Shadows:** For floating modals, use a shadow with a 64px blur, 0px offset, and 6% opacity. The color should be tinted with `primary` (#cebdff) rather than black, making the component feel like it is emitting light into the dark interface.
*   **The Ghost Border:** If a border is required for functional clarity (e.g., input fields), use `outline-variant` (#494456) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### High-Tech Feature Grids
*   **Layout:** Avoid even 3x3 grids. Use an asymmetrical "Bento" style where the first card spans 2 columns.
*   **Styling:** Cards use `surface-container-low`. On hover, the background shifts to `surface-container-highest` and the `outline-variant` "Ghost Border" increases to 40% opacity.
*   **No Dividers:** Features are separated by 32px of whitespace, never lines.

### Process Roadmaps (Automation Flows)
*   **The "Trace" Element:** Use a 2px wide gradient line (`secondary` to `transparent`) to connect process steps.
*   **Nodes:** Steps are marked with `secondary_fixed_dim` (#3cd7ff) chips.
*   **Typography:** Use `title-md` for step titles and `monospace` small caps for the "Step 01" indicator.

### Pricing Tables
*   **Premium Tier:** The "Featured" plan should not just have a badge; it should use the Glassmorphism rule (backdrop-blur) and a subtle `surface_tint` glow.
*   **Buttons:** Standard tiers use `secondary_container` buttons; the Primary tier uses the `primary` to `primary_container` gradient.

### Input Fields
*   **State:** Default state is `surface-container-lowest`. Focus state triggers a 1px `secondary` ghost border and a soft `secondary` outer glow.
*   **Roundedness:** Use the `md` (0.75rem) token for a modern, balanced feel.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Let text hang off-center. It feels custom and curated.
*   **Use Monospace Sparingly:** Reserve the 11% monospace weight for data points, version numbers, or "AI Thinking" states.
*   **Layer Surfaces:** Think of the UI in Z-space. Always ask: "Which layer is closer to the user?"

### Don’t:
*   **Use Full Opacity Borders:** They break the "Ether" feel and look like a 2015-era framework.
*   **Use Pure Black:** Never use `#000000`. Use `surface` (#10131a) to keep the shadows and depths visible.
*   **Overcrowd:** Premium design requires "The Luxury of Space." If in doubt, double the padding.
*   **Use Default Shadows:** Standard CSS shadows are too heavy. Always tint them and use high blur/low opacity.