# Aether-Strings — Flapping Vibrations (`v8.0` Active Tense Continuum &amp; `v7.8` Arch-Wave Sandbox)

**Live in-browser prototypes (WebGL2 — switch seamlessly inside either app):**
- **`v8.0` (New Pure-Continuum Track — Active Tense Medium):** https://virtualorganics.github.io/Aether-Strings/v8.0.html
- **`v7.8` (Zero-Glue Two-Way IB Arch-Wave Sandbox):** https://virtualorganics.github.io/Aether-Strings/

This repository explores two complementary WebGL2 sandboxes in the same lineage:
1. **`v8.0` (Active Tense Medium — Pure Continuum Bedrock):** removes all discrete marker arches and asks how a single continuous, pre-loaded energetic medium can actively **hit back** on an incoming push (repeated North ↔ South reversals + diffusing pilot wave + free gliding) with zero runaway background explosion.
2. **`v7.8` (Flapping Vibrations — Discrete Two-Way IB Sandbox):** an exploratory phenomenological testbed of active 9-marker **Arch-Wave** oscillators coupled via **two-way semi-implicit Immersed Boundary (IB) traction** to a stiff, nonlinear 2D elastic substrate (`600 × 375`).

---

## `v8.0` — Why We Switched to an Active Tense Continuum

### The Story Behind the Pivot (`v7.8 → v8.0`)

`v7.8` stripped away all pairwise inter-arch springs, dampers, and alignment glue and showed that collective synchronization can be mediated through an elastic PDE substrate — **but** it still relied on discrete 9-marker Lagrangian arches, a kinematic Van der Pol sustain servo, and an explicit rule to instantiate dormant bases (`t₁`).

When we tried to drop discrete arches completely and build a pure single-medium continuum from standard fluid/solid physics — testing passive elastic grids, Lattice Boltzmann (D2Q9) fluids, Gross–Pitaevskii superfluids, discrete hard-disk gases, and even Kelvin–Holm turbulent elastic continua — every passive model hit the same fundamental wall:

1. **Passive media always lose the return stroke:** In any passive elastic medium ($\oint P\,dV = 0$), compressing and unloading trace the exact same stress curve. Because a localized 2D push radiates a substantial fraction of its energy outward as a diffusing pilot/bow wave on the first impact, the core comes back too weak — producing at most **one partial North → South rebound, then dying before the South side can bounce back**.
2. **Pure scalar pressure cannot reverse a localized push:** In a pure pressure fluid ($\partial_t \mathbf{v} = -\nabla P$), vorticity is untouched because $\nabla \times (-\nabla P) \equiv 0$, so a localized forward push cannot rebound cleanly without transverse/shear restoring stress.
3. **Simply scaling earthly stiffness up doesn't fix it:** Multiplying density $\rho_0$ and elastic stiffness $K$ inside a passive earthly wave law only speeds up the clock — the same outward ring still drains the core.

### The `v8.0` Mechanism — Stored Tension, Primer Hit-Back &amp; Pilot Wave

Instead of a soft passive medium resting at zero ambient energy, **`v8.0`** models an **exotic, pre-loaded tense continuum** that already carries stored internal tension $E(x,y,t)$ everywhere (resting loaded at $E_0 = 1$). The intuition is closer to **a tennis player returning a ball** — or **a bullet primer firing when dented past threshold** — than a passive cushion:

- **1. Single-pass 2D elastic wave field (`256 × 256`, `RGBA32F` WebGL2 MRT):**
  $$\partial_t \mathbf{u} = \mathbf{v}, \qquad \partial_t \mathbf{v} = c_T^2 \nabla^2 \mathbf{u} + (c_L^2 - c_T^2)\nabla(\nabla\cdot \mathbf{u}) - \big(\omega_0^2 - b|\mathbf{u}|^2 + d|\mathbf{u}|^4\big)\mathbf{u} + \big(\beta q - \gamma - \sigma|\mathbf{v}|^2\big)\mathbf{v}$$
- **2. Dent-triggered primer ($q$) fueled by local stored tension ($E$):**
  $$\partial_t q = \frac{\sigma_{\text{trig}}\big(\text{dent} - \theta\big)\,E - q}{\tau_q}, \qquad \partial_t E = -\alpha\,\sigma_{\text{trig}}\big(\text{dent} - \theta\big)\,E + \frac{1 - E}{\tau_E} + D_E \nabla^2 E$$
  - **Below dent threshold ($\theta$):** the primer stays off ($q = 0$). Small ripples behave passively and radiate outward smoothly as **diffusing pilot waves**, keeping the surrounding background calm (`BG q = 0.000`).
  - **Above dent threshold ($\theta$):** a firm localized dent fires $q$ using local stored tension $E$ and **actively hits back** ($+\beta q \mathbf{v}$), injecting real momentum into the reversal so the wave crosses center, dents the South side above $\theta$, and gets hit back North repeatedly.
  - **Diffusive reload shadow ($D_E \nabla^2 E$):** wherever the medium just fired, $E$ dips briefly before recharging back to $1$ at rate $1/\tau_E$. This local tension moat keeps the bouncing core compact (`~1–5%` of the grid) instead of exploding into a runaway forest fire — and naturally sustains forward **gliding** whenever fresh loaded medium ($E = 1$) sits ahead of a spent wake ($E \approx 0.3$).

### Verified `v8.0` Experiments (4 Presets + 4 Knobs)

Open **`v8.0.html`** (`120 FPS` WebGL2, with a live North/South oscilloscope, bounce counter, `Split: Tension` view, `Slow-Mo`, click/drag poking, and a one-click **`β = 0` Passive vs. Active** toggle):

1. **`1. Gliding Bouncer` (default):** A tilted push launches a compact bouncing core that **glides freely across the canvas** while flapping North ↔ South (not nailed to a fixed coordinate). Toggle **`Split: Tension`** (`V`) to watch the bright teal fresh tension (`E = 1`) ahead of its leading edge and the dark spent reload shadow (`E ≈ 0.3`) trailing behind.
2. **`2. Ping-Pong Bounce`:** A single upward (North) push triggers sustained, full-strength **North (gold) ↔ South (cyan)** hit-backs (`68+` undecayed bounces verified, `Peak |u| ≈ 1.7–2.0`, compact core, concentric diffusing pilot ripples, `BG q = 0.000`).
3. **`3. Gentle Poke (below θ)`:** Same push below the dent threshold — the primer stays dark (`q = 0.00`, `Min E = 1.00`) and the disturbance fades smoothly to `CALM`, demonstrating true threshold ignition.
4. **`4. Twin Pair`:** Two opposing bouncers interacting across space through their diffusing pilot waves.

### `v8.0` Scope Audit &amp; Next Horizon

- **What `v8.0` solves:** Pure single-pass continuum PDE with **zero discrete Lagrangian markers**, genuine repeated North ↔ South push-back sustained by the medium's own stored tension, real threshold discrimination, diffusing pilot waves, and free gliding.
- **What `v8.0` does *not* yet do:** Because the entire field is still a single uniform phase, the bouncing core naturally rounds into a smooth oval rather than holding a razor-sharp crescent arch, and it does not yet organically stamp a discrete multi-arch string or close into a knot.
- **Next hypothesis (`v8.1+` — reversible elastic membrane phase change):** Testing a compression-triggered local phase transition ($\phi: 0 \to 1$) that temporarily condenses high-compression fronts into a taut, low-loss elastic membrane layer to resist lateral diffusion and stamp discrete follow-up arch-waves cleanly.

---

## `v7.8` — Conceptual Mechanism (`t₀ → t₅` Stepping-Stone Model)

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

## Development History (`v5.1` to `v8.0`)

All milestone and intermediate experimental builds are archived so behavior and assumptions can be inspected directly in the browser:

1. **`v5.1` (`v5.1.html`) & Ablations (`v5.1-ablations.html`):** Viscoelastic lattice (`320 × 200`) with a 1.5-sine Fourier body and ablation tests falsifying heuristic cues (`leaderCue`, `rearFollower`, `fCruise`).
2. **`v6.0`–`v6.1` (`v6.0.html`, `v6.1.html`) & `v7.0` (`v7.0.html`):** Unanchored momentum-conserving Jaumann–Maxwell viscoelastic core tests; isolated arches damped out too rapidly in that formulation.
3. **`v7.1` (`v7.1.html`):** Returned to the pinned elastic displacement lattice (`480 × 300`) with the clock-free Arch-Wave, `9 × 9` no-overlap exclusion, and live `Vibration Size` slider.
4. **`v7.2`–`v7.3` (`v7.2.html`, `v7.3.html`):** Early tip-curl ignition (`v7.2`) and higher-impedance stiffening (`v7.3`: $K = 180, \mu = 95, \rho_0 = 4.5$) stabilizing pre-seeded closed rings.
5. **`v7.4`–`v7.5` (`v7.4.html`, `v7.5.html`):** Added the stationary dormant purple `New Basis` (`v = 0, qs = 0`), strictly inelastic (`e = 0`) contact, and wake-shadow guard (`100%` sync up to 7 arches on `480 × 300`).
6. **`v7.6`–`v7.7` (`v7.6.html`, `v7.7.html`):** Upgraded to `600 × 375` (`c₀ = 16.91`, `Ma = 0.12`) and fixed `1/240 s` timestepping; `v7.7` tested prescribed 2D curving caterpillars with pairwise wafer glue to inspect inner-curve pressure trapping.
7. **`v7.8` (`index.html` / `v7.8.html`):** Removed all pairwise wafer glue and prescribed curve angles from `v7.6`/`v7.7`, replacing open-loop force splatting with two-way semi-implicit Immersed Boundary velocity coupling, an absorbing sponge rim, and calibrated soft-knee visualization.
8. **`v8.0` (`v8.0.html`):** Pivoted to a pure single-pass continuum PDE (`256 × 256` `RGBA32F`, zero discrete arches) after falsifying passive fluids and elastic sheets; introduced pre-loaded local stored tension ($E$), dent-triggered primer hit-back ($q$), diffusive reload moat, diffusing pilot waves, live oscilloscope, `β = 0` passive comparison, and seamless in-app switching with `v7.8`.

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
| **v8.0 (New Track)** | **Active Tense Medium** — pure continuum (`256×256` `RGBA32F`, stored tension `E`, primer hit-back `q`, pilot wave, gliding bouncer, `β=0` compare) | [Open v8.0](https://virtualorganics.github.io/Aether-Strings/v8.0.html) | [`v8.0.html`](v8.0.html) |
| **v7.8 (IB Track)** | **Zero-Glue Two-Way IB Sandbox** (`600×375`, `Ma=0.12`, `e=0` `t₀→t₅`, sponge rim, soft-knee visuals) | [Open v7.8](https://virtualorganics.github.io/Aether-Strings/) ([direct](https://virtualorganics.github.io/Aether-Strings/v7.8.html)) | [`index.html`](index.html) / [`v7.8.html`](v7.8.html) |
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

> **Michel Van de gaer (VirtualOrganics)** — *Aether-Strings: Flapping Vibrations &amp; Active Tense Continuum (`v8.0` / `v7.8` WebGL2 Sandboxes)*, 2026.  
> https://github.com/VirtualOrganics/Aether-Strings
