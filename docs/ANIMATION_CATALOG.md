# AetherMotion — Complete Animation Catalog & Roadmap

This document maps every animation in **AetherMotion** across **Desktop (`.exe`)**, **Android**, and **Web**, including how each works under the hood.

---

## 1. Micro-Interactions

| Animation | Web (`@aethermotion/web`) | Android (`Compose`) | Windows `.exe` (`WinUI 3`) |
| :--- | :--- | :--- | :--- |
| **Spring Press** | `animateSpring()` + `transform: scale()` | `Modifier.aetherPress()` via `graphicsLayer` | `AetherCompositor.AnimateSpringScale()` |
| **Magnetic Pull** | `attachMagnetic()` via pointer delta | Touch-drag offset spring | Pointer-moved `Visual.Offset` spring |
| **Error Shake** | Keyframe + damped X oscillation | `Modifier.aetherShake(triggerKey)` | Composition `ScalarKeyFrameAnimation` on `Offset.X` |
| **Morphing Toggle** | SVG path interpolation | `animateFloatAsState` Canvas path | `CompositionPathGeometry` morph |

---

## 2. Layout & Navigation Transitions

| Animation | How It Works |
| :--- | :--- |
| **Stagger Reveal** | Cascades opacity `0 -> 1` and `translateY` with `index * staggerMs` delay. |
| **Shared Element (Hero)** | Captures source bounds and target bounds, then interpolates scale & position across screens/pages. |
| **Implicit Auto-Layout** | Automatically animates elements when siblings are inserted, removed, or reordered. |
| **Velocity Drawer / Sheet** | Tracks pointer velocity on release and feeds it directly into the `stepSpring()` solver. |

---

## 3. Vector, Scroll & GPU Effects

| Animation | How It Works |
| :--- | :--- |
| **Vector Path Draw-In** | Animates `strokeDashoffset` / `TrimEnd` from `0%` to `100%`. |
| **3D Perspective Tilt** | Maps pointer `(x, y)` to `rotateX` / `rotateY` with perspective projection. |
| **Scroll-Scrubbed Timeline** | Maps viewport scroll ratio `0.0 -> 1.0` directly to keyframe progress. |
| **Particle Burst** | Lightweight Canvas / Skia / Direct2D particle emitter with gravity & drag. |

---

## 4. Development Roadmap

- [x] **Phase 1:** Shared `specs/` tokens + identical Spring Physics Solver in TS, Kotlin, and C#.
- [x] **Phase 2:** Core SDKs (`@aethermotion/web`, `AetherModifiers.kt`, `AetherCompositor.cs`) + Web Playground.
- [ ] **Phase 3:** Build runnable `.exe` WinUI 3 Showcase app & `.apk` Jetpack Compose Showcase app.
- [ ] **Phase 4:** Add Shared Element Hero transitions, Particle Burst engine, and AGSL/WebGL2 shader presets.
