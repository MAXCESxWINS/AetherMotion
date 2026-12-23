# AetherMotion — Anti-Slop Dark Color & Craft System

Most AI-generated dark UIs are immediately recognizable because they fall back to the same statistical clichés: `#0f172a` slate backgrounds, diagonal purple-to-cyan gradients, heavy frosted glassmorphism, glowing orbs, and generic 3-column icon grids.

**AetherMotion** pairs physics-based motion with an intentional, human-crafted dark color specification (`specs/colors.json`) so your `.exe`, Android, and Web apps look designed by a senior product team—not auto-generated.

---

## Core Rules of the System

1. **Ban Purple-Cyan Gradients:** Never use diagonal violet/indigo/cyan gradients as a default accent.
2. **Use Tonal Surface Layering:** Instead of heavy drop shadows or glowing borders, create depth by stepping background lightness (`background` → `surface` → `surfaceElevated`) with crisp `1px` structural hairlines (`border`).
3. **One Restrained Accent:** Keep 90%+ of the interface neutral/tonal and reserve one grounded accent color (`#D4A574` Brushed Brass, `#E07A38` Terracotta, or `#7CA982` Muted Sage) for primary actions and active motion states.
4. **Warmth & Undertone:** Avoid sterile `#000000` pure black. Give dark backgrounds a subtle temperature (warm charcoal, stone, or deep forest).
5. **Tight, Grounded Motion:** Pair crisp `1px` borders and clean typography with damped spring physics—no floaty, over-bounced decorative blobs.

---

## Included Dark Palettes (`specs/colors.json`)

| Theme | Background | Surface | Accent | Vibe |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian Brass** | `#141416` | `#1C1C20` | `#D4A574` (Brushed Brass) | Architectural, developer tooling, luxury desktop `.exe` |
| **Ember Stone** | `#1C1917` | `#262220` | `#E07A38` (Terracotta) | Editorial, warm, content-focused apps |
| **Sage Studio** | `#151915` | `#1E241E` | `#7CA982` (Muted Sage) | Calm, organic productivity & mobile apps |
