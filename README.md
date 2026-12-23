# AetherMotion

**One Unified Motion Engine for Windows Desktop (`.exe`), Android, and Web.**

AetherMotion is a clean-room, cross-platform animation system built around a single physics specification. Instead of writing completely different motion logic for every platform, AetherMotion shares identical spring math, easing curves, and preset names across **WinUI 3 / Composition (C#)**, **Jetpack Compose (Kotlin)**, and **Web (TypeScript / WAAPI / GPU)**.

---

## Why AetherMotion?

- **Zero External Dependencies:** Pure native OS/browser compositor APIs (`Windows.UI.Composition`, `Compose graphicsLayer`, `Web Animations API` + `requestAnimationFrame`).
- **Identical Physics Everywhere:** One damped harmonic oscillator specification (`specs/springs.json`) implemented in TypeScript, Kotlin, and C#.
- **60–120 FPS Guaranteed:** Animations run on GPU compositor threads, never blocking your UI logic.
- **Full Ownership:** 100% original codebase, naming, and architecture.

---

## Repository Architecture

```text
AetherMotion/
├── specs/                    # Shared Motion & Color Tokens (springs.json, easings.json, colors.json)
├── core-math/                # Identical Spring Physics Solver in TS, Kotlin & C#
├── packages/
│   ├── web/                  # @aethermotion/web (TypeScript, WAAPI, 3D Tilt, SVG)
│   ├── android/              # dev.aethermotion.android (Jetpack Compose Modifiers)
│   └── desktop-win/          # AetherMotion.Desktop (WinUI 3 / Composition Engine)
├── demos/
│   └── web-playground/       # Interactive HTML5 playground (open in browser)
└── docs/
    ├── ANIMATION_CATALOG.md  # Full animation catalog & implementation roadmap
    └── ANTI_SLOP_DESIGN.md   # Human-crafted dark color system (no AI-slop gradients)
```

---

## Quick Start by Platform

### 1. Web (`packages/web`)
```ts
import { animateSpring, attachTilt3D, attachMagnetic, staggerReveal } from './packages/web/src';

// 3D GPU Perspective Tilt
attachTilt3D(document.querySelector('.hero-card')!);

// Magnetic Cursor Button
attachMagnetic(document.querySelector('.cta-btn')!);

// Staggered List Entrance
staggerReveal(document.querySelectorAll('.grid-item'), 45);
```
> Open `demos/web-playground/index.html` in your browser to test the live physics playground.

### 2. Android (`packages/android`)
```kotlin
Box(
    modifier = Modifier
        .aetherReveal(index = 0)
        .aetherPress(scaleDown = 0.94f) { /* onClick */ }
)
```

### 3. Windows Desktop `.exe` (`packages/desktop-win`)
```csharp
// GPU-accelerated spring scale on hover/press
AetherCompositor.AnimateSpringScale(MyCardButton, targetScale: 0.95f);

// Staggered entrance for dashboard cards
AetherCompositor.RunStaggerReveal(MyCard, index: 2);

// Automatic smooth layout shifts
AetherCompositor.EnableImplicitMotion(MyPanel);
```

---

## Shared Spring Presets (`specs/springs.json`)

| Preset | Stiffness | Damping | Mass | Best Use Case |
| :--- | :--- | :--- | :--- | :--- |
| `snappy` | `420` | `30` | `1.0` | Buttons, toggles, micro-interactions |
| `bouncy` | `300` | `15` | `1.0` | Badges, modals, celebratory pop-ins |
| `smooth` | `200` | `26` | `1.0` | Page transitions, drawers, sheets |
| `heavy` | `180` | `28` | `1.8` | Desktop windows, large hero cards |
| `gentle` | `120` | `20` | `1.0` | Ambient drift, tooltips, floating UI |

---

## License

MIT — © 2026 [MAXCESxWINS](https://github.com/MAXCESxWINS). See [LICENSE](./LICENSE).
