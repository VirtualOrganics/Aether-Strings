# Aether-Strings — Flapping Vibrations (`v7.8` Exploratory WebGL2 Sandbox)

**Live in-browser prototype (WebGL2):** https://virtualorganics.github.io/Aether-Strings/

An interactive WebGL2 phenomenological sandbox exploring active discrete **Arch-Wave** oscillators coupled via **two-way semi-implicit Immersed Boundary (IB) traction** to a stiff, nonlinear 2D elastic substrate (`600 × 375`).

---

## Conceptual Mechanism Being Explored (`t₀ → t₅` Stepping-Stone Model)

Building on `v7.1`'s clock-free Arch-Wave, **`v7.8`** implements a hybrid testbed for the conceptual **`t₀ → t₅` stepping-stone cascade** — testing whether neighbor synchronization, lateral alignment, and closed-ring stability can be mediated **strictly through the elastic grid PDE** with **zero pairwise inter-arch springs, dampers, shear locks, or alignment torques**.

![Curling Stepping-Stone Mechanism (t0 to t5)](assets/stepping-stone-cycle.png)

**Modeled cycle (`t₀ → t₅`):**

- **`t₀` – Forward Push (North):** An active arch pushes North, compressing the elastic lattice ahead (`+δρ`, orange) while generating opposite-sign shear curl around its flanks (`+curl` green / `-curl` purple).
- **`t₁` – Dormant Basis Instantiation:** When flank curl exceeds a threshold behind an open tail, a discrete phenomenological rule instantiates a **stationary, flat (`v = 0, qs = 0`) dormant `New Basis`** (`- - - → ___`) at parameterized spacing $d_{\text{step}}(Z, \mu)$.
  - *Parameterization note:* In this prototype, `steppingStoneDist(Z, μ)` algebraically maps high impedance (`Z = 84.6`) to tight spacing (`d_step = 0.40`) and soft settings (`Z = 6.8`) to wide spacing (`d_step = 1.16`) to test the geometric hit-vs-miss behavior (`Soft Medium` misses and dissolves with `0` activations).
- **`t₂` – Return Toward the Basis:** Restoring stress in the compressed North medium drives the arch back South toward the dormant basis.
- **`t₃` – Inelastic (`e = 0`) Contact & Activation:** On physical marker contact, the returning arch transfers momentum inelastically ($e = 0$, shared $v_{\text{cm}} = \frac{1}{2} v_{\text{striker}}$), waking the dormant basis so both press South together.
- **`t₄` – Grid-Mediated Collective Rebound:** Restoring stress from the elastic lattice underneath rebounds both arches North together in phase.
- **`t₅` – Tail Extension:** A wake-shadow guard (`!hasRearNeighbor`) restricts subsequent dormant-basis instantiation to open tails rather than the interior of an existing stack.

---

## Simulation Architecture (`v7.8`)

1. **Nonlinear 2D Elastic Substrate PDE (`600 × 375` over `120 × 75`, `H = 0.20`):**
   - Solves finite-difference 2D elastodynamics for lattice displacement $\mathbf{s}(x,y)$ and velocity $\mathbf{v}(x,y)$ with nonlinear bulk stress $P(\delta\rho)$ (hardening in compression and tension), deviatoric shear rigidity $\mu$, strain-dependent local density $\rho_{\text{eff}}(\delta\rho)$, CFL-adaptive substepping, and an outer absorbing sponge boundary.
   - Default stiff regime (`K = 950`, `μ = 480`, `ρ₀ = 5.0`) gives sound speed **$c_0 = 16.91\text{ c/s}$**, impedance **$Z = 84.6$**, and low Mach number **$Ma = 0.12$**.
   - Runs on a **strict fixed timestep (`FIXED_DT = 1/240 s`)** for deterministic, refresh-rate-independent behavior across `60 Hz`, `120 Hz`, and `144 Hz` displays.
2. **Two-Way Semi-Implicit Immersed Boundary (No-Slip) Coupling:**
   - Active 9-marker arches splat their surface velocity and Gaussian occupancy mask $W(\mathbf{x})$ to the grid; each medium substep implicitly relaxes lattice velocity toward the immersed arch surface:
     $$\mathbf{v}_{\text{new}} = \frac{\mathbf{v} + \mathbf{a}_{\text{elastic}}\,\Delta t + (\alpha_{\text{IB}}\,\Delta t)\,\mathbf{v}_{\text{arch}}}{1 + (\alpha_{\text{IB}} + \gamma)\,\Delta t}$$
   - Arches read back grid pressure jumps `-(pFront - pBack)`, semi-implicit axial IB velocity coupling, grid shear torque, and lateral lattice advection `vMedLat` — with **no pairwise inter-arch glue** (only hard-core `e = 0` contact when markers physically touch).
   - **Measured benchmark behaviors (fixed-dt WebGL2):**
     - **Dense Climb (`22s`):** Grows to **`23` active arches** (`56` reversals, `100%` phase sync, `LatSlip = 0.00`, `MinGap = 0.25`, `120 FPS`).
     - **Tight Closed Ring (`16` arches):** Pre-seeded 16-arch ring remains locked in a symmetric 16-fold pinwheel (`100%` sync, `MinGap = 0.24`, `120 FPS`) balanced between a compressed central core and an outer rarefaction collar.
     - **Soft Medium (`Z = 6.8`):** Returning arch misses the widely spaced dormant basis (`activeCount = 1`, `0` activations).
3. **Visualization:**
   - Uses soft-knee tone mapping (`x / (x + knee)`) for $\delta\rho$ and $\nabla \times \mathbf{v}$, and draws reference material grid lines displaced by `4.5×` the raw displacement field $\mathbf{s}$ to make small elastic strains legible. Press **`H`** to toggle the HUD.

---

## Model Scope & Scientific Audit (What Is PDE vs. Phenomenological)

This repository is an **exploratory phenomenological prototype**, not a first-principles derivation of continuum solitons or lossless aether physics. To keep the boundary between real PDE dynamics and simplifying rules completely transparent:

- **What is genuinely grid-mediated in `v7.8`:** The `600 × 375` staggered-face elastodynamic PDE, the two-way semi-implicit IB velocity/pressure coupling between arches and lattice, the `e = 0` hard-core contact solver, and the absence of any pairwise inter-arch springs, dampers, shear locks, or alignment torques.
- **Explicit phenomenological / simplifying assumptions still present in `v7.8`:**
  1. **Discrete Lagrangian arches & kinematic bow servo:** Arches are discrete 9-marker curves whose symmetric bow depth (`qs`) tracks `vAxial` via a damped servo rather than emerging as continuum PDE solitons or solving an elastic beam equation from marker-level pressure loads.
  2. **Algorithmic `t₁` basis instantiation:** The elastic medium does not spontaneously nucleate solid objects; a discrete shader rule spawns a dormant 9-marker basis when `curlDrive > threshold`, uses a `!hasRearNeighbor` wake-shadow guard, and sets spawn distance via the algebraic formula `steppingStoneDist(Z, μ)` (including the wider `1.16` spacing used in the `Soft Medium` preset).
  3. **Active Van der Pol energy drive (`aSustain`):** Every active arch carries a strong Van der Pol sustain term `sustainEff * (1 - (v/V_p)²) * v` (default `14.5`) to offset acoustic radiation and damping. Without it, oscillations decay within ~1–2 seconds; this is a driven active-matter system, not an energy-conserving passive medium.
  4. **Pinned elastic substrate (non-Galilean foundation):** The lattice PDE includes a weak restoring tether to rest coordinates (`-0.035 * K * s` in `MEDIUM_FS`, plus `-0.38 * k_w * sAx` on arches). It models a pinned elastic membrane on a spring bed with zero convective fluid advection (`v·∇v = 0`), meaning curls are local elastic shear oscillations rather than detaching, advecting fluid vortices.
  5. **Open 2D curving limitation:** In this pinned 2D elastic-solid architecture, open stacks remain straight unless curvature is externally imposed (as in the `v7.7` lab build); elastic pressure resists open bending, and 2D curves trap inner-pocket pressure without a third spatial axis for venting.

---

## Foundational Arch-Wave Concept (`v7.1` Baseline)

Starting with **`v7.1`**, the baseline unit shifted from earlier `cos(πu)` clock-driven flapping strings (`v1`–`v5.1`) to a clock-free **Arch-Wave** oscillating against the elastic lattice:

![Simplifying the previous Cosine-Wave into an Arch-Wave](assets/arch-wave-cycle.png)

- **`t₀` – Forward Push (North):** The arch moves North, compressing the medium ahead.
- **`t₁` – Stagnation & Flank Curl:** At peak compression, restoring stress stalls forward motion as shear curls around the flanks.
- **`t₂` – Rebound:** Built-up elastic stress drives the arch back South.
- **`t'₀` – Opposite Compression (South):** The arch compresses the medium to the South before repeating.

---

## Development History (`v5.1` to `v7.8`)

All milestone and intermediate experimental builds are archived so behavior and assumptions can be inspected directly in the browser:

1. **`v5.1` (`v5.1.html`) & Ablations (`v5.1-ablations.html`):** Viscoelastic lattice (`320 × 200`) with a 1.5-sine Fourier body and ablation tests falsifying heuristic cues (`leaderCue`, `rearFollower`, `fCruise`).
2. **`v6.0`–`v6.1` (`v6.0.html`, `v6.1.html`) & `v7.0` (`v7.0.html`):** Unanchored momentum-conserving Jaumann–Maxwell viscoelastic core tests; isolated arches damped out too rapidly in that formulation.
3. **`v7.1` (`v7.1.html`):** Returned to the pinned elastic displacement lattice (`480 × 300`) with the clock-free Arch-Wave, `9 × 9` no-overlap exclusion, and live `Vibration Size` slider.
4. **`v7.2`–`v7.3` (`v7.2.html`, `v7.3.html`):** Early tip-curl ignition (`v7.2`) and higher-impedance stiffening (`v7.3`: $K = 180, \mu = 95, \rho_0 = 4.5$) stabilizing pre-seeded closed rings.
5. **`v7.4`–`v7.5` (`v7.4.html`, `v7.5.html`):** Added the stationary dormant purple `New Basis` (`v = 0, qs = 0`), strictly inelastic (`e = 0`) contact, and wake-shadow guard (`100%` sync up to 7 arches on `480 × 300`).
6. **`v7.6`–`v7.7` (`v7.6.html`, `v7.7.html`):** Upgraded to `600 × 375` (`c₀ = 16.91`, `Ma = 0.12`) and fixed `1/240 s` timestepping; `v7.7` tested prescribed 2D curving caterpillars with pairwise wafer glue to inspect inner-curve pressure trapping.
7. **`v7.8` (`index.html` / `v7.8.html`):** Removed all pairwise wafer glue and prescribed curve angles from `v7.6`/`v7.7`, replacing open-loop force splatting with two-way semi-implicit Immersed Boundary velocity coupling, an absorbing sponge rim, and calibrated soft-knee visualization.

---

## Running Locally

Dependency-free WebGL2 browser application. Serve the repository directory with any static HTTP server:

```bash
python3 -m http.server 8793
```

Then open `http://localhost:8793/`.

---

## Version Archive

| Version | Summary | Live Browser Link | File |
| :--- | :--- | :--- | :--- |
| **v7.8 (Current)** | **Zero-Glue Two-Way IB Sandbox** (`600×375`, `Ma=0.12`, `e=0` `t₀→t₅`, sponge rim, soft-knee visuals) | [Open v7.8](https://virtualorganics.github.io/Aether-Strings/) ([direct](https://virtualorganics.github.io/Aether-Strings/v7.8.html)) | [`index.html`](index.html) / [`v7.8.html`](v7.8.html) |
| **v7.7** | Prescribed 2D curving caterpillar lab + midpoint shear lock + fixed `1/240s` step (inner-pressure trap test) | [Open v7.7](https://virtualorganics.github.io/Aether-Strings/v7.7.html) | [`v7.7.html`](v7.7.html) |
| **v7.6** | First `600×375` stiff low-Mach grid + bow-indentation `qs` rebound (with pairwise wafer glue) | [Open v7.6](https://virtualorganics.github.io/Aether-Strings/v7.6.html) | [`v7.6.html`](v7.6.html) |
| **v7.5** | Strictly inelastic (`e=0`) `t₃→t₄` push + wake-shadow guard + anti-cavitation EOS (`480×300`) | [Open v7.5](https://virtualorganics.github.io/Aether-Strings/v7.5.html) | [`v7.5.html`](v7.5.html) |
| **v7.4** | Dormant flat purple `New Basis` (`v=0, qs=0`) + parameterized soft-medium miss | [Open v7.4](https://virtualorganics.github.io/Aether-Strings/v7.4.html) | [`v7.4.html`](v7.4.html) |
| **v7.3** | Higher-impedance solid (`K=180, μ=95, Z=35.2`) stabilizing pre-seeded closed rings | [Open v7.3](https://virtualorganics.github.io/Aether-Strings/v7.3.html) | [`v7.3.html`](v7.3.html) |
| **v7.2** | Early tip-curl ignition & starburst branching experiment (`μ=4`) | [Open v7.2](https://virtualorganics.github.io/Aether-Strings/v7.2.html) | [`v7.2.html`](v7.2.html) |
| **v7.1** | Pinned elastic lattice (`480×300`) + clock-free Arch-Wave baseline + `9×9` no-overlap | [Open v7.1](https://virtualorganics.github.io/Aether-Strings/v7.1.html) | [`v7.1.html`](v7.1.html) |
| **v7.0** | First Arch-Wave + `13×13` exclusion test on unanchored Jaumann–Maxwell core | [Open v7.0](https://virtualorganics.github.io/Aether-Strings/v7.0.html) | [`v7.0.html`](v7.0.html) |
| **v6.1** | Stiff Jaumann–Maxwell core + `∇·σ` stress-gradient modal sensing | [Open v6.1](https://virtualorganics.github.io/Aether-Strings/v6.1.html) | [`v6.1.html`](v6.1.html) |
| **v6.0** | First unanchored momentum-conserving viscoelastic core (`13`-marker Peskin) | [Open v6.0](https://virtualorganics.github.io/Aether-Strings/v6.0.html) | [`v6.0.html`](v6.0.html) |
| **v5.1 Ablations** | `T1–T4` falsification & conservation telemetry suite for `v5.1` | [Open v5.1 Ablations](https://virtualorganics.github.io/Aether-Strings/v5.1-ablations.html) | [`v5.1-ablations.html`](v5.1-ablations.html) |
| **v5.1** | Modal-wavepacket `1.5`-sine Fourier body + `320×200` viscoelastic lattice | [Open v5.1](https://virtualorganics.github.io/Aether-Strings/v5.1.html) | [`v5.1.html`](v5.1.html) |
| **v5.0** | Early continuous `1.5`-sine Fourier modal body | [Open v5.0](https://virtualorganics.github.io/Aether-Strings/v5.0.html) | [`v5.0.html`](v5.0.html) |
| **v4.4** | Continuous lattice & drafting iterations | [Open v4.4](https://virtualorganics.github.io/Aether-Strings/v4.4.html) | [`v4.4.html`](v4.4.html) |
| **v4.3** | Lattice coupling iteration | [Open v4.3](https://virtualorganics.github.io/Aether-Strings/v4.3.html) | [`v4.3.html`](v4.3.html) |
| **v4.2** | Lattice coupling iteration | [Open v4.2](https://virtualorganics.github.io/Aether-Strings/v4.2.html) | [`v4.2.html`](v4.2.html) |
| **v4.1** | Lattice coupling iteration | [Open v4.1](https://virtualorganics.github.io/Aether-Strings/v4.1.html) | [`v4.1.html`](v4.1.html) |
| **v3.0** | Early flapping-wave sandbox | [Open v3.0](https://virtualorganics.github.io/Aether-Strings/v3.html) | [`v3.html`](v3.html) |
| **v2.1** | Early prototype iteration | [Open v2.1](https://virtualorganics.github.io/Aether-Strings/v2.1.html) | [`v2.1.html`](v2.1.html) |
| **v2.0** | Early prototype iteration | [Open v2.0](https://virtualorganics.github.io/Aether-Strings/v2.html) | [`v2.html`](v2.html) |
| **Stage 1** | Initial milestone prototype | [Open Stage 1](https://virtualorganics.github.io/Aether-Strings/stage1-milestone.html) | [`stage1-milestone.html`](stage1-milestone.html) |

---

## License & Attribution

Released under the [MIT License](LICENSE).

> **Michel Van de gaer (VirtualOrganics)** — *Aether-Strings: Flapping Vibrations (`v7.8` Exploratory WebGL2 Sandbox)*, 2026.  
> https://github.com/VirtualOrganics/Aether-Strings
