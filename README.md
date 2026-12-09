# Aether-Strings — Flapping Vibrations (`v11.1` Final Depth-Wave Update, `v11.0` Supercritical 3D-Depth Lab, `v10.1` Multi-Setup Lab, `v10.0` GPU `wsVcRK` Reintegration Shift, `v9.0` MSVA Continuum, `v8.1-beta` Bi-Laplacian Membrane, `v8.0` Active Tense Continuum &amp; `v7.8` Arch-Wave Sandbox)

**Live in-browser prototypes (switch or launch directly on GitHub Pages):**
- **`v11.1` (Final Depth-Track Update — `O1–O4`, `Hollow Arch / Bell Bulge (Med) / Filled Bulge` Inputs, Amplitude-Gated `Weak-Wave Damp`, `Arc Scale 0.01×–1.65×`, Strictly Passive `E_tot = KE + PE`):** https://virtualorganics.github.io/Aether-Strings/v11.1.html
- **`v11.0` (Supercritical 3D-Depth / Dispersive Kelvin Wake / Concrete-Hard Nonlinear Multi-Option Lab, Exact Conservative MUSCL-FV + Korteweg Stress):** https://virtualorganics.github.io/Aether-Strings/v11.0.html
- **`v10.1` (Multi-Setup `wsVcRK` Lab `S0–S4`, `Arc Scale` Slider, Auto-Reset ON/OFF Pump &amp; `kAlign` Bug Switches, Live `KE_tot / KE₀` Monitor):** https://virtualorganics.github.io/Aether-Strings/v10.1.html
- **`v10.0` (Paradigm Shift — `120 FPS` WebGL2 `wsVcRK` Sub-Cell Reintegration + `s3jXDy` Smooth Mobility + `C¹` Sonic-Vacuum `G(r)` + Watertight Curvature-Equalized Cohort, `k₀ = 0, c₀ = 0`):** https://virtualorganics.github.io/Aether-Strings/v10.0.html
- **`v9.0` (Falsified Continuum Line — Passive Micromorphic Sub-Vibrational Accommodation Continuum &amp; Eulerian `(S, T, N)` Cohort, `k₀ = 0`):** https://virtualorganics.github.io/Aether-Strings/v9.0.html
- **`Exotic-Cohort Lab` (R&amp;D Side Lab — Unpinned Moving Cohort &amp; Stored-Energy Ground Decompression, `k₀ = k₃ = w₀ = 0`):** https://virtualorganics.github.io/Aether-Strings/exotic-cohort-lab.html
- **`v8.1-beta` (Pure-Continuum Beta — Bi-Laplacian Elastic Membrane in Active Tense Medium):** https://virtualorganics.github.io/Aether-Strings/v8.1.html
- **`Pushback Lab` (R&amp;D Side Lab — Pure One-Medium Hair / Elastic-Cell Flex-Back):** https://virtualorganics.github.io/Aether-Strings/pushback-lab.html
- **`v8.0` (Pure-Continuum Bedrock — Active Tense Medium):** https://virtualorganics.github.io/Aether-Strings/v8.0.html
- **`v7.8` (Zero-Glue Two-Way IB Arch-Wave Sandbox):** https://virtualorganics.github.io/Aether-Strings/

This repository explores six milestones across complementary supercritical depth-wave, GPU reintegration, continuum, and IB tracks in the same lineage:
1. **`v11.0` (Supercritical 3D-Depth, Dispersive Kelvin Wake &amp; Concrete-Hard Multi-Option Lab):** addresses the core 2D-vs-3D-depth and wave-speed (`c = √(K/ρ₀) < V` vs. impedance `Z = √(K ρ₀)`) wall exposed by `v1`–`v10` — pairing a `384 × 384` `RGBA32F` exact 2nd-order MUSCL-Rusanov finite-volume depth/height solver (`ΔMass ~ 1e-8`, `ΔPy_tot ~ 1e-7`, strictly passive `E_tot = KE + PE ≤ 100%`) with an exact conservative Helmholtz-Boussinesq / Korteweg dispersive stress tensor and nonlinear `|η|^1.8` restoring wall across four selectable options (`O1–O4`), three body modes (`Free Arch`, `Rigid Arch`, `Boat Const V`), and three views (`Height R/B`, `Shaded Water`, `Speed |v|`).
2. **`v10.0` / `v10.1` (Paradigm Shift — Shadertoy-Grade GPU `wsVcRK` Reintegration + Watertight Aligned Cohort):** abandons the falsified 1950s-style Eulerian scalar-oscillator PDE line (`v9.0`) in favor of a `384 × 384` `RGBA32F` `120 FPS` multi-pass WebGL2 sub-cell packet reintegration engine inspired by **Michael Moroz &amp; Wyatt's `wsVcRK`**, **Chimel's `s3jXDy` (*Surf + Slam*)**, and **Wyatt's `Ncf3RB` (*Explosion Simulation 3*)** — pairing an exact `C¹` sonic-vacuum jamming/cavitation kernel (`c₀ = 0`, `ΔPy_tot ~ 1e-5`) with an impermeable, free-slip 41-node curvature-equalized cohort (`E(⌒) = E(—) = E(⌣) = 0`).
3. **`v9.0` (Passive MSVA Continuum + Curvature-Neutral Eulerian Interlock Cohort — Falsified on `#2–#4`):** established the `t₀ → t₄ / t'₀` and `Aligned group` diagnostic framework, Fluid-OFF gate, and outer-sea quietness gate (`5.7%`), but proved that local scalar internal oscillators (`m_χ D_t² χ = p`) blink Red↔Blue in place instead of driving inertial `↺ / ↻` tip-bypass transport.
4. **`v8.1-beta` (Bi-Laplacian Membrane on `v8.0` — Pure Continuum Beta):** embeds a compression-baked, flexing cohesive membrane directly inside `v8.0`'s Active Tense Medium via an exact 2-pass variational **Bi-Laplacian bending PDE** (`-∇²(D∇²u) - ∂_tt(D_t ∂_tt u)`), complete with curvature-based bond fracture and a **lockstep bare-`v8.0` control twin** proving the membrane genuinely drives the continuum physics (`~32–49%` live field delta, phase shift, and `~22%` noise suppression — zero cosmetic overlay).
5. **`v8.0` (Active Tense Medium — Pure Continuum Bedrock):** removes all discrete marker arches and shows how a single continuous, pre-loaded energetic medium can actively **hit back** on an incoming push (repeated North ↔ South reversals + diffusing pilot wave + free gliding) with zero runaway background explosion.
6. **`v7.8` (Flapping Vibrations — Discrete Two-Way IB Sandbox):** an exploratory phenomenological testbed of active 9-marker **Arch-Wave** oscillators coupled via **two-way semi-implicit Immersed Boundary (IB) traction** to a stiff, nonlinear 2D elastic substrate (`600 × 375`).

---

## `v11.0` — Supercritical 3D-Depth (`Fr = V/c > 1`), Dispersive Kelvin Wake &amp; Concrete-Hard Multi-Option Lab

**Live interactive lab (`100–120 FPS` WebGL2 `RGBA32F`):** https://virtualorganics.github.io/Aether-Strings/v11.0.html  
**Honest Status:** `EXPERIMENTAL DIAGNOSTIC — FAILED ON CHECKS #3–#4` (Passes `Medium: OFF` ablation, exact `1e-8` mass &amp; `1e-7` momentum conservation, strictly passive `E_tot = KE + PE ≤ 100%`, zero-forward-wave `Fr > 1` supercritical containment, and centered red rear-chapel collision pushing momentum back into the arch; does **not** yet invert `⌒ → ⌣` or stride forward `t₄ / t'₀`.)

### Why `v11.0` — Wave Speed `c` vs. Impedance `Z`, &amp; 3D Depth vs. Flat 2D Gas

Every earlier model (`v7.8`–`v10.1`) hit the same hidden trap: raising stiffness $`K`$ while keeping density $`\rho_0 = 1`$ sent the wave speed $`c = \sqrt{K/\rho_0}`$ far above the arch speed $`V`$ (**subsonic $`Ma \ll 1`$**), guaranteeing wild forward-moving bow waves and rings ahead of the arch. Conversely, in a pure 2D compressible gas (`v10`), lowering $`c < V`$ forced squishy $`\pm 45\text{–}100\%`$ density compression.

A boat on real water avoids both traps because of **3D depth ($`h = H + \eta`$)**: bulk compression stays effectively concrete-hard ($`\nabla\cdot\mathbf{v} \approx 0`$ in 3D) while the 2D height/transverse mode carries a slower wave speed $`c = \sqrt{gH}`$ (or dispersive group speed $`c_g(k) = c/(1+\ell_d^2 k^2)^{3/2}`$). Whenever $`Fr = V / c > 1`$ (**supercritical**), zero wave energy can outrun the bow forward — leaving mirror-flat undisturbed sea ahead while bow compression hugs the arch, sweeps around both open tips (`↺ / ↻`), and collides behind the arch.

### Governing Equations (Exact Finite-Volume Conservation + Passive Energy)

1. **2nd-Order MUSCL-Rusanov Finite-Volume Depth/Momentum + Exact Conservative Korteweg/Boussinesq Stress Tensor (`384 × 384` `RGBA32F`, SSP-RK2):**
   Solving the isotropic 9-point Helmholtz potential $`(1 - \ell_d^2 \nabla^2)\Phi = g(h - 1)`$ yields an exact symmetric divergence tensor for both dispersive depth waves and nonlinear concrete-stiff restoring potential $`\psi_{\text{nl}}(\eta) = K_c\,\text{sign}(\eta)|\eta|^{1.8}`$:

   > $`\displaystyle \partial_t h + \nabla\cdot\mathbf{q} = 0, \qquad \partial_t \mathbf{q} + \nabla\cdot\!\left(\frac{\mathbf{q}\otimes\mathbf{q}}{h} + \boldsymbol{\Pi}_{\text{disp}}(\Phi) + P_{\text{nl}}(h)\mathbf{I} - \nu h\nabla\mathbf{v}\right) = \mathbf{J}_{\text{arch}}`$

   with exact Hamiltonian potential energy $`PE = \sum\left[\frac{1}{2g}(\Phi^2 + \ell_d^2|\nabla\Phi|^2) + \frac{K_c}{2.8}|\eta|^{2.8}\right] \ge 0`$ tracked live alongside $`KE_{\text{med}} + KE_{\text{arch}}`$ so total mechanical energy $`E_{\text{tot}} / E_0`$ stays strictly bounded $`\le 100\%`$.
2. **Strictly Passive Free-Slip Two-Way Coupling:**
   The 41-node curvature-equalized arch ($`k_{\text{bend}} = 0`$, stable $`k_{\text{align}} = 0.006`$) exchanges strictly dissipative normal velocity impulses ($`\mathbf{J} = \alpha w_c h ((\mathbf{v}_{\text{arch}} - \mathbf{v})\cdot\hat{\mathbf{n}})\hat{\mathbf{n}}`$, exact zero tangential drag, $`\Delta E_{\text{tot}} \le 0`$) reduced via an exact `41 × 1` GPU pass (`ΔPy_tot ~ 1e-7`).

### Four Selectable Options (`O1–O4`), Modes &amp; Verified Telemetry

- **`O2: Deep Kelvin Wake` (v11.0 Default):** boots directly into compact **`Arc Scale = 0.35×`**, `c = 1.35`, `ℓ_d = 4.75`, `K_c = 0.00`, **`Arch Inertia = 2.80×`**, `v₀ = 1.15`, `Body: Free Arch`, `View: Height R/B` (with `K_c = 2.10`, `1.00×` also verified below for the compact centered red chapel core: `Py_arch: 81 → 84` at Steps `378 → 396`, `ΔMass = 1e-7`, `ΔPy_tot = 8e-7`, `E_tot / E₀ = 40%` strictly passive).
- **`O1: Shallow Depth (Fr > 1)`:** exact Saint-Venant (`c = 0.45`, `Fr = 2.56`). Directly verifies the boat-wake transition in `Body: Boat (Const V)` — **`Ahead of Bow = 0.0%`** at `Fr = 2.56` (`c = 0.45`, mirror-flat ahead) vs. **`106.0%`** wild forward bow wave at `Fr = 0.77` (`c = 1.50`).
- **`O3: Concrete Nonlinear (`c₀ = 0`)`** and **`O4: Hybrid Depth+Wall`**: test zero linear outer-sea sound speed (`Outer Sea = 0.0%`) with reversible `|η|^1.8` restoring stress (`34–48%` reversible `PE` share).
- **Controls:** switch live between **`Input: Hollow Arch` / `Bell Bulge (Med)` (pure single-medium bell push) / `Filled Bulge` (solid dome body)**, **`Body: Free Arch` / `Rigid Arch` / `Boat (Const V)`**, **`View: Height R/B` / `Shaded Water` / `Speed |v|`**, **`Medium: ON / OFF`** (`Medium: OFF` holds exact `Sagitta = +18.0` and `E_tot = 100%`), plus **`Weak-Wave Damp (Far)`** (amplitude-gated momentum-conserving damping `∇·(ν_eff(|η|) h ∇v)` that quiets weak spreading ripples while preserving `ΔPy_tot ~ 1e-8–1e-9` and crisp near-arch structure).

**Verified `v11.0` Visual Evidence:**

- **`v11.0` Default (`O2: Deep Kelvin Wake + Concrete Wall`, `Arc Scale 0.35×`, Step `378` — flanking blue shoulders + centered red rear chapel core pushing `Py_arch: 81 → 84`, `ΔMass = 1e-7`, `ΔPy_tot = 8e-7`, `E_tot = 40%` strictly passive):**  
  ![v11.0 O2 Default Compact Kelvin Chapel](assets/v11-o2-kelvin-chapel.png)
- **`O1: Shallow Depth` (`Fr = 2.56` Supercritical, Step `471` — crisp red bow + tip curls `↺ / ↻` + blue chapel, `0.0%` outer sea, `ΔMass = 1e-8`, `ΔPy_tot = 3e-7`, `E_tot = 40%` passive):**  
  ![v11.0 O1 Supercritical Bow and Tip Curls](assets/v11-o1-supercritical-bow.png)

### `v11.1` Final Update — Bell/Filled Bulge Inputs, Weak-Wave Damping &amp; Closing the Water-Wave Analogy Track

**Live archived snapshot:** https://virtualorganics.github.io/Aether-Strings/v11.1.html  
**Honest Status:** `CLOSED DIAGNOSTIC TRACK — CHANGING DIRECTIONS`

- **Additions in `v11.1`:**
  - Updated `O2` default to `Arc Scale = 0.35×`, `c = 1.35`, `ℓ_d = 4.75`, `K_c = 0.00`, **`Arch Inertia = 2.80×`** (slider headroom up to `5.00×`), `v₀ = 1.15`.
  - Added **`Weak-Wave Damp (Far)`** (`0.00–1.20`, default `0.35` on `O2`): amplitude-gated momentum-conserving viscosity `∇·(ν_eff(|η|) h ∇v)` that damps spreading weak ripples while keeping the high-amplitude near-field crisp (`ΔPy_tot ~ 1e-8–1e-9`, `E_tot ≤ 100%`).
  - Added 3 **`Input`** shapes: **`Hollow Arch`** (41-node curve), **`Bell Bulge (Med)`** (pure single-medium filled bell-curve push with zero foreign body), and **`Filled Bulge`** (coherent filled D-dome body, verified to `ΔPy_tot = 3e-9` at `0.35×` and `8e-9` at `1.00×`).
  - Extended **`Arc Scale`** down to **`0.01×`** (`step = 0.01`) with scale-adaptive draw/coupling thickness and a strict passive stability guard (`E_tot ≤ 100%`, zero NaN even at `0.01×` + `0.25×` minimum inertia).
- **`v11.1` (`O2` + `Input: Filled Bulge`, `0.35×`, `Weak-Wave Damp = 0.35`, Step `318` — `ΔMass = 7e-8`, `ΔPy_tot = 3e-9`, `E_tot = 64%` passive):**  
  ![v11.1 Filled Bulge and Weak-Wave Damp](assets/v11.1-filled-bulge-wdamp.png)
- **Why this track is being closed (`v11.1` Verdict):**
  `O1–O4` are 2D shallow-water / Helmholtz-Boussinesq water-wave equations (`(1 − ℓ_d² ∇²) Φ = g η`) interacting with a foreign discrete arch or dome — **not** a first-principles physical law for a super-dense chaotic medium responding to an injected dent. Removing the foreign body (`Input: Bell Bulge (Med)`) confirms that the water-wave equations alone just disperse an ordinary ripple rather than sustaining a coherent flexing arch. Closing the `v11` depth/water-wave track here to pivot to a fresh, medium-first direction.

---

## `v10.0` — Paradigm Shift: From Eulerian Continuum PDEs (`v9.0`) to GPU `wsVcRK` Reintegration, Sonic-Vacuum Cavitation &amp; Watertight Aligned Cohorts

**Live interactive diagnostic (`120 FPS` WebGL2 `RGBA32F`):** https://virtualorganics.github.io/Aether-Strings/v10.0.html  
**Honest Status:** `DIAGNOSTIC BASELINE — FAILED ON CHECKS #3–#4` (Passes Fluid-OFF, Static Rest, Exact `1e-5` Conservation, Speckle-Free Pitch-Black Sea, and Real Red Chapel Implosion; does **not** yet pass `t₃` `⌒ → ⌣` inversion or `t₄ / t'₀` stride).

### Why `v10.0` (Not `v9.1`) — Leaving 1950s Eulerian Continuum PDEs Behind

`v9.0` (and its unpublished `v9.1` cubic-MSVA follow-up) cleanly **falsified** the local scalar-oscillator continuum approach (`m_χ D_t² χ = p`):
- A local pixel-wise internal oscillator can dodge gapless acoustic rings only by absorbing compression *in place* and blinking Red↔Blue on a uniform clock — killing lateral `↺ / ↻` tip-bypass jets, collapsing `t₂` into a uniform vertical dipole, and leaving the arch nearly rigid (`sagitta 4.78 → 4.44`).
- Worse, bolting linear Cauchy bulk + Jaumann shear elasticity onto a continuum grid immediately radiates fast P/S wave rings to the domain walls in `~1.5 s` and freezes the arch dead.

`v10.0` replaces the entire `v9.0` CPU/Eulerian PDE solver with a **modern GPU Shadertoy-grade multi-pass sub-cell packet engine** (`384 × 384` `RGBA32F`, `120 FPS`), built through an 8-experiment controlled study dissecting two Shadertoy reference toolboxes:
- **Chimel's `s3jXDy` (*Surf + Slam*)** (lineage: `wsVcRK` by Michael Moroz &amp; Wyatt `→ sXjSRd → s3jXDy`): conservative `5 × 5` AABB sub-cell packet reintegration, smooth `Buffer A` adaptive medium density/mobility (`red/dense = slow`, `blue/depleted = fast surf`), and local SPH pressure.
- **Wyatt's `Ncf3RB` (*Explosion Simulation 3*)**: high-Mach nonlinear shock fronts into a pitch-black undisturbed exterior tearing open crisp vacuum cavities behind the push.

### The 8-Experiment Controlled Study (`Exp 1 → Exp 8`)

Instead of bolting guessed terms together in one shot, `v10.0` was derived by isolating one physical/numerical failure mode per experiment and visually auditing every build on a fixed symmetric color scale (`±0.45`):

| Experiment | Isolated Mechanism Tested | Verified Outcome &amp; Bottleneck Exposed |
| :--- | :--- | :--- |
| **Exp 1 (`s3jXDy` 3-Buffer `wsVcRK`)** | Moved transport mobility and SPH pressure off raw noisy pixel mass `M₀` onto `s3jXDy`'s smooth `5 × 5` Gaussian + temporal-memory `Buffer A` | **Eliminated 1-px jamming speckle** (`HF RMS: 0.34 → 0.0023`). Isolated ablation (`Mob = 0.45` vs `0.00`) proved `s3jXDy` mobility gives **11× tighter outer-sea containment** (`0.5%` vs `5.5%`) and **5× faster chapel refill**. High `K` formed a real red chapel core, but linear `P'(1) > 0` detached the bow (`64.9%`). |
| **Exp 2 (Sonic-Vacuum EOS)** | Set `P'(1) = 0` (zero linear sound speed in undisturbed sea) with stiff nonlinear jamming wall `K_jam (r − 1)^2.3` + cavitation drop `P₀` | Produced our **first genuine simultaneous `t₂` quadrupole** (red center crown `+0.12`, flanking blue shoulders `−0.04`, glowing red chapel `+0.07`, pitch-black exterior), **but** zero compressive damping caused dispersive shock-train stripes (`HF RMS = 0.022`) and Richtmyer–Meshkov fingers. |
| **Exp 3 (Compressive Shock Viscosity `Π_ij`)** | Added exact Newton-3rd-law Monaghan compressive-only shock damping acting **only** on head-on approach `(V_i − V_j)·r < 0` (exact zero shear drag on tip curls) | **Cut speckle 7× (`0.0031`)**, completely erasing stripes and turbulence to yield a velvety smooth **`t₂` quadrupole** (Step 200). **Exposed arch bottleneck:** a passive fluid-dye arch `S` shares one velocity field `V` with the sea, so the tip vortex always peels wingtips downward into jellyfish hooks. |
| **Exp 4 (Impermeable Free-Slip Cohort)** | Replaced smeared dye `S` with a 41-node impermeable, free-slip inextensible cohort (`k_bend = 0`, SHAKE/RATTLE projection, exact `41 × 1` GPU impulse reduction) | **Completely eliminated jellyfish tip hooks** and built a wide red chapel dome directly under the arch that transferred momentum back into the arch (`Py_arch: 166 → 178`), **but** zero kink regularization let the center crumple into 4-px spaghetti zig-zags. |
| **Exp 5 (Curvature-Equalization Interlock)** | Added Diagram 2's curvature-equalizing neighbor interlock $`E_{\text{align}} = \tfrac{1}{2}k\sum(\theta_{k+1} - \theta_k)^2`$ (zero energy on *any* smooth circular arc: `⌒`, `—`, or `⌣`) | **Eliminated spaghetti wrinkles** (`Fluid: OFF` holds `Sagitta = +20.0`). Caught two subtle bugs under high rigidity: dividing SPH force by `max(M_i, 0.02)` leaked momentum in vacuum (`Total Py → −10945`), and JS variable shadowing hid `ΔPy_tot` as `0 / 0`. |
| **Exp 6–7 (Exact `C¹` Sonic-Vacuum `G(r)` + Watertight Barrier)** | Fixed vacuum momentum leak with `M_i M_j` SPH (`G(r) = P_eff/r²`, finite at `r = 0`, `P_eff'(1) = 0`) + static-exact watertight side-preserving reintegration | **Exact machine-precision conservation** (`Total Py = 2430`, `ΔPy_tot = 1e-5`, unshadowed readout), **exact static rest** (`v₀ = 0`: `Sagitta = +20.0`, `Outer Sea = 0.2%`), and **zero outer-sea acoustic ring leak** (`0.1%–1.0%` through Step 180) — **but** gentle `3r² − 2r³` cavitation left an open blue bubble that never imploded red. |
| **Exp 8 (`v10.0` Release — Steep `β = 8` Cavitation)** | Sharpened only the cavitation drop `G(r) = P₀(1 + 2d) exp(−8 d²)` (`62%` drop already at `r = 0.70`, `93%` at `r = 0.50`, still exact `c₀ = 0` at `r = 1`) | **Collapsed a crisp glowing red chapel core directly against the underside of the watertight arch** + red V-implosion plume underneath (`Speckle = 0.0112`, `ΔPy_tot = 2e-5`, `119 FPS`), **but** the arch stalled at `Sagitta = +15.8` after dumping 98% of its single-shot momentum into the dead sea. |

### The `v10.0` Equations (Exact Conservation, Zero Linear Outer-Sea Sound, Zero Rest Curvature)

1. **Exact `C¹` Sonic-Vacuum Jamming &amp; Steep Cavitation Kernel (`c₀ = 0`, Vacuum-Safe Newton's 3rd Law):**
   To eliminate both the `1/M_i` vacuum momentum leak and outer-sea linear acoustic rings simultaneously, pairwise SPH acceleration is weighted by neighbor mass $`M_j`$ so the inter-packet force is strictly antisymmetric $`\mathbf{F}_{ij} = M_i M_j (G(r_i) + G(r_j))\,w'(|\mathbf{r}_{ij}|)\,\mathbf{r}_{ij} = -\mathbf{F}_{ji}`$ with effective pressure $`P_{\text{eff}}(r) = r^2 G(r)`$:

   > $`\displaystyle G(r) = \begin{cases} P_0(1 + 2d)\,e^{-\beta d^2}, & r \le 1,\;\; d = 1 - r,\;\; \beta = 8 \\[6pt] \dfrac{P_0 + K_{\text{jam}}(r - 1)^{2.3}}{r^2}, & r > 1 \end{cases}`$

   At equilibrium $`r = 1`$, $`P_{\text{eff}}(1) = P_0`$ and $`P_{\text{eff}}'(1^-) = P_{\text{eff}}'(1^+) = 0`$ (**exact zero linear outer-sea sound speed $`c_0 = 0`$**), while $`G(0)`$ stays strictly finite in pure vacuum and $`P_{\text{eff}}(0.5) = 0.068\,P_0`$ drives rapid chapel collapse. Head-on dispersive ringing is damped solely by compressive-only Monaghan shock viscosity $`\Pi_{ij}`$ ($`(\mathbf{v}_i - \mathbf{v}_j)\cdot\mathbf{r}_{ij} < 0`$, zero tangential drag on tip curls).

2. **Watertight `wsVcRK` Reintegration + `s3jXDy` Smooth `Buffer A` Mobility:**
   Packets advect conservatively across a `5 × 5` AABB overlap stencil (`dist = 1.15`) using mobility sampled strictly from smooth `Buffer A` (`0.14` jammed brake in red, `2.30` fast surf in blue), with deterministic side-preserving wall projection before distribution so `ΔMass = 0` and zero mass leaks across the arch centerline.

3. **Diagram-2 Curvature-Equalized Impermeable Aligned Cohort ($`E(\frown) = E(\text{---}) = E(\smile) = 0`$):**
   Instead of a bending spring toward flat ($`\sum \theta_k^2`$, forbidden by the Fluid-OFF gate), adjacent elements in the 41-node inextensible free-slip cohort share turning angles via:

   > $`\displaystyle E_{\text{align}} = \frac{1}{2} K_{\text{align}} \sum_{k=1}^{M-3} (\theta_{k+1} - \theta_k)^2`$

   This exact translation- and rotation-invariant energy is identically zero on **any** smooth circular arc (`⌒`, flat `—`, or inverted `⌣`), holds `Sagitta = +20.0` in Fluid-OFF, prevents 4-pixel Euler spaghetti buckling, and exchanges strictly normal action-reaction impulses (`41 × 1` GPU reduction) with the medium so total momentum $`P_{y,\text{arch}} + P_{y,\text{med}}`$ stays conserved to `~1e-5`.

### `v10.0` Visual Evidence Across the Shift (`Exp 1 → Exp 8`)

- **Exp 1 (`Step 140` — Speckle eliminated `HF RMS = 0.0052`, pitch-black sea `0.2%`, crisp `t₁` red bow + deep blue chapel):**  
  ![v10 Exp 1 Smooth t1 Bow and Blue Chapel](assets/v10-exp1-smooth-t1.png)
- **Exp 3 (`Step 200` — Compressive shock viscosity `Π_ij` yields velvety smooth simultaneous `t₂` quadrupole; passive dye `S` exposes jellyfish tip peeling):**  
  ![v10 Exp 3 Velvety Smooth t2 Quadrupole](assets/v10-exp3-clean-t2.png)
- **Exp 7 (`Step 360` — Exact `C¹` sonic-vacuum `G(r)`, `ΔPy_tot = 1e-5`, zero outer-sea acoustic rings, zero wrinkles/tip hooks; gentle cavitation leaves open blue bubble):**  
  ![v10 Exp 7 Exact Sonic Vacuum Watertight Cohort](assets/v10-exp7-sonic-vacuum.png)
- **Exp 8 / `v10.0` (`Step 260` — Steep `β = 8` cavitation collapses a glowing red chapel core directly against the underside of the arch + red V-plume, `ΔPy_tot = 2e-5`, `119 FPS`; arch still stalls at `Sagitta = +15.8`):**  
  ![v10.0 Steep Cavitation Red Chapel Core](assets/v10-exp8-cavitation-chapel.png)

### `v10.1` Small Update — `Arc Scale` Slider, 5-Setup Study Lab (`S0–S4`) &amp; Live ON/OFF Pump Switches

**Live lab (`120 FPS` WebGL2 `RGBA32F`):** https://virtualorganics.github.io/Aether-Strings/v10.1.html  
**Honest Status:** `FAILED DIAGNOSTIC — DO NOT TREAT AS PASS` (All setups `S0–S4` stay strictly passive with the pump switches OFF, but none achieve `t₃` `⌒ → ⌣` inversion or `t₄ / t'₀` stride.)

- **New controls &amp; 5 isolated setups (`v10.1.html`):** added an **`Arc Scale` slider (`0.35×–1.65×`)** and five selectable setups on top of the `v10.0` engine — **S0 (`v10.0` Base)**, **S1 (`Chaotic Sea`, `s3jXDy`-style agitated medium with `Σ Py_sea = 0`)**, **S2 (`Blast / Rebound`)**, **S3 (`Aligned 15` — literal Diagram-2 15 nested curved crescents)**, and **S4 (`Ultra-Dense Jammed` — tight-strain `±10%` confinement + Bingham pairwise shear-locking)**.
- **Live ON/OFF switches for non-conservative mechanisms + `KE_tot / KE₀` monitor (`v10.1.html`):**
  - Added four explicit auto-resetting toggle switches — **`dPeff Push`** (unconditional `dPeff > 0` arch impulse push), **`S2 Z-Heat`** (free contact `Z` heat injection on `S2`), **`Wall Shove`** (`targetClear = 1.05` skin pile-up in `FS_REINTEGRATE`), and **`kAlign Bug`** (the old unstable `kAlign = 0.085` explicit-Euler blow-up vs. stable `0.006`) — all **OFF by default** so the simulation runs strictly passive unless toggled ON, while letting you reproduce the earlier aggressive thrashing immediately against the live **`KE_tot / KE₀`** meter (flags red above `102%`).
  - Removed those non-conservative pushes permanently from `v10.0.html` as well, and fixed a `10×` explicit-Euler `kAlign` scaling error (`0.085 → 0.006`, keeping `64 × 0.006 = 0.38 ≪ 4.0`). With all switches OFF, `KE_tot / KE₀` decays passively (`14%–33%`, never `> 100%`) alongside `ΔPy_tot = 4e-7–2e-5`.
- **Core physical limitation exposed:** even with tight-strain jamming and shear-locking (`S4`), every `v10.0` / `v10.1` setup is still a **fluid-packet advection (`wsVcRK`) solver** underneath rather than an ultra-dense, million-times-heavier solid-like displacement/stress medium. Addressing that requires leaving fluid advection behind in a future direction.

---

## `v9.0` — Legacy Continuum Milestone: Passive MSVA Continuum &amp; Curvature-Neutral Interlock Cohort (`t₀ → t₄ / t'₀`)

**Live interactive diagnostic:** https://virtualorganics.github.io/Aether-Strings/v9.0.html  
**Reproducible headless diagnostic (Node.js, zero dependencies):** `node diagnostics/v9.0/run-diagnostic.js`

### The Physical Picture &amp; Target Cycle (`t₀ → t₄ / t'₀`)

`v9.0` marks a clean architectural reset driven by two reference diagrams of the exact physics we are trying to capture — **not** an earthly water tank, gas, superfluid, melting liquid droplet, concrete putty, coarse marbles, or a foreign steel beam bolted onto a fluid:

![Target Flexing-Arch Cycle t0 to t4/t'0](assets/v9-t0-t4-cycle.png)

![Aligned Group — Nested, Interlocked Curved Sub-Vibrations](assets/v9-aligned-group.png)

The medium is modeled as a **super-dense, super-stiff, heavy, normally random/chaotic sea of microscopic sub-vibrations**, from which a coherent **`Aligned group`** (nested, interlocked curved sub-vibrations tightly packed together) emerges as an **impermeable, deflecting, flexing membrane-arch**:

- **`t₀`:** A uniform aligned group emerges running forward into the chaotic medium, creating an arch-shaped dent (`⌒`) hugged by three tight **red** compression zones (left shoulder, center crown, right shoulder) while the outer sea stays **pitch-dark and dead quiet**.
- **`t₁`:** Front compression pushes back and seeks escape routes around both open tips (`↺` / `↻`). Because the aligned group moved forward and packed more tightly than the chaotic sea, a low-pressure **blue** chapel opens directly underneath the arch.
- **`t₂` (Quadrupole Split):** Shoulder compression drains around both open tips and collides in the center underneath the arch — flipping the chapel **RED** and draining the left/right shoulders **BLUE**, while the center crown still holds a **RED** cap feeding the side escape routes.
- **`t₃` (Pressure-Driven Inversion `⌒ → ⌣`):** With center-red capping the crown and the newly pressurized red chapel pushing from below, the flexible outer wings accelerate upward into the two blue shoulder pockets — inverting the arch **strictly past flat into a genuine `⌣` cup** (tips strictly ahead of center) and compressing two new red lobes above the rising tips, driven purely by the medium's pressure field (zero internal bending spring or surface-tension collapse).
- **`t₄ / t'₀` (Forward Stride `⌣ → ⌒`):** Those new tip lobes escape back around the outer wings (leaving rear-tip blue pockets) and reinforce the central red push underneath, punching the center crown forward (`⌣ → ⌒`) to recreate the 3-lobe `t₀` arch **strictly further forward than `t₀`**, intact as one coherent unit with strictly conserved total momentum.

### Why Standard Continuum &amp; Fluid Models Were Falsified (Dead Ends Ruled Out)

Before designing `v9.0`, standard fluid, superfluid, and soft-matter formulations were systematically tested and ruled out — and can be summarized by one exact mathematical barrier (**the Acoustic-Ring vs. Long-Range-Wash No-Go Theorem**):

- **Compressible Euler / Navier–Stokes / Linear Elasticity / Cosserat / Phase-Field Crystal:** any uniform single-field continuum with finite static bulk stiffness $`K > 0`$ necessarily carries a gapless linear acoustic branch $`\omega(k) = c_s k`$, radiating detached concentric red/blue rings across the entire domain.
- **2D Gross–Pitaevskii (GP) / NLS / Madelung Superfluids:** via the Madelung transform, GP is a compressible fluid that radiates Bogoliubov acoustic rings, quantizes tip flow into detached blue point-vortex dots, and melts open arches into blobs/teardrops via isotropic $`|\nabla\psi|^2`$ liquid surface tension.
- **Standard Chorin Incompressible Water:** eliminates sound rings ($`c_s \to \infty`$), but replaces them with an unscreened elliptic Poisson pressure ($`-\nabla^2 p = \text{source}`$, screen-wide algebraic washes) and zero stored compressive energy in the chapel.
- **Conservative Sonic Vacuum ($`p \propto |\delta\rho|^{n-1}\delta\rho`$):** removes linear sound ($`\omega_{\text{lin}} = 0`$), but finite-amplitude red lobes still detach nonlinear shock rings decaying even slower ($`R^{-1/(n+1)}`$) than linear 2D sound ($`R^{-1/2}`$).
- **Maxwell / Telegrapher, Saramito / Bingham Putty, Rooted Pixel Springs ($`k_0 > 0`$), Fixed-Axis Kernels &amp; Bolted Solid Wires:** either radiate high-$`k`$ rings, freeze permanent dents, break translational/momentum conservation, or self-flip `⌒ → ⌣` in **Fluid-OFF** without the sea.

### The `v9.0` Model: Passive MSVA Continuum + Curvature-Neutral Eulerian Interlock Cohort

`v9.0` introduces two genuinely non-fluid building blocks inside one strictly momentum-conserving ($`k_0 = 0`$, parity-even) continuum:

1. **Micromorphic Sub-Vibrational Accommodation (MSVA) Outer Sea:**
   Every continuum element carries conserved packing density $`\rho`$, conserved momentum $`\mathbf{j} = \rho\mathbf{v}`$, and an **internal scalar sub-vibrational accommodation coordinate** $`\chi(\mathbf{x}, t)`$ with micro-inertia $`m_\chi`$. Macroscopic coherent stress $`p`$ (red/blue) arises **only** when local packing $`\epsilon = (\rho - \rho_{\text{eq}}(S))/\rho_0`$ is driven out of equilibrium with the internal sub-vibrational state $`\chi`$:

   > $`\displaystyle \partial_t \rho + \nabla\cdot(\rho\mathbf{v}) = 0, \qquad \partial_t(\rho\mathbf{v}) + \nabla\cdot\Big(\rho\mathbf{v}\otimes\mathbf{v} + p\,\mathbf{I} - \nu_B(\nabla\cdot\mathbf{v})\mathbf{I} - \nu_S\nabla\mathbf{v} - \boldsymbol{\sigma}_{\text{arch}}\Big) = \mathbf{0}`$

   > $`\displaystyle m_\chi D_t^2 \chi = K_1(\epsilon - \chi), \qquad p = K_1(\epsilon - \chi), \qquad \omega_0 = \sqrt{\frac{K_1}{m_\chi}}`$

   Linearizing the undisturbed outer sea ($`S = 0`$, $`s = -i\omega`$) yields **no gapless linear acoustic branch $`\omega = c_s k`$**:

   > $`\displaystyle s\Big[(s + \nu_B k^2)(s^2 + \omega_0^2) + K_1 k^2 s\Big] = 0, \qquad \omega_\perp(k) = -i\nu_S k^2`$

   The static bulk modulus is strictly zero ($`\omega_1(k) \equiv 0`$), long-wavelength $`p`$ is suppressed as $`k^4`$, and in the **flat-band optical confinement regime** ($`\nu_B \omega_0 \gtrsim 3\text{–}5\, K_1`$, with tiny shear viscosity $`\nu_S \ll \nu_B`$), the real optical frequency stays flat across all $`k \in [0, \infty)`$, crushing group velocity $`v_g(k) \to 0`$ and keeping the undisturbed outer sea **pitch-dark with zero detached concentric rings**.

2. **Curvature-Neutral Eulerian Interlock Cohort (`S, T, N`):**
   Directly representing the nested, interlocked curved sub-vibrations of the `Aligned group` purely as advected Eulerian fields of the same medium — coherence fraction $`S \in [0, 1]`$ (with tighter equilibrium packing $`\rho_{\text{eq}}(S) = \rho_0(1 + \alpha_\rho S)`$ and suppressed internal breathing $`m_\chi(S)`$) plus upper-convected tangential ($`\mathbf{T}`$) and normal ($`\mathbf{N}`$) interlock stretch vectors:

   > $`\displaystyle \boldsymbol{\sigma}_{\text{arch}} = S\left[Y_\parallel(|\mathbf{T}| - 1)\frac{\mathbf{T}\otimes\mathbf{T}}{|\mathbf{T}|} + Y_\perp(|\mathbf{N}| - 1)\frac{\mathbf{N}\otimes\mathbf{N}}{|\mathbf{N}|}\right]`$

   Because there is **no isotropic $`|\nabla S|^2`$ surface tension**, **no shear-locking $`(\mathbf{T}\cdot\mathbf{N})^2`$ term**, **no curvature $`\kappa^2`$ spring**, and **no global-axis torque**, every smooth curve (`⌒`, flat, `⌣`) with $`|\mathbf{T}| = |\mathbf{N}| = 1`$ is an exact zero-energy, zero-torque equilibrium.

### `v9.0` Honest Diagnostic Audit (Fixed-Scale Visual Truth &amp; Ablations)

`v9.0.html` is deliberately bannered **`FAILED DIAGNOSTIC — DO NOT TREAT AS PASS`** because it verifies two foundational pillars while exposing one clear, pinpointed failure mode on Checks `#2–#4`:

| Hard Criterion | `v9.0` Result | Verified Quantitative &amp; Visual Evidence (`128×128` SSP-RK2, Fixed Scale `±0.20`) |
| :--- | :---: | :--- |
| **Fluid-OFF Ablation (Gate 3)** | **PASS** | Static sagitta exact `4.78 → 4.78`; translating (+17 cells) `4.78 → 4.64`, `E_arch = 0.00`, zero blobbing, zero flattening, zero self-flip (`massErr ~ 2e-15`, `pyErr ~ 3e-15`) |
| **Outer-Sea Quietness (Gate 2 / Check #1A)** | **PASS** | `νB = 0` control radiates giant rings (`outerMax|p| = 132.8%`); flat-band `νB = 24–40` crushes outer sea (`r > 2.3L`) to **`5.7%–6.5%`** (**~42:1 peak-to-outer contrast**, pitch-dark outer sea, zero detached rings) |
| **`t₂` Quadrupole Split (Check #2)** | **FAIL** | Entire front face flips blue simultaneously (`crown = −0.096`, `shoulders = −0.089`, `chapel = +0.063`) instead of **red crown + blue shoulders + red chapel** |
| **`t₃` Wing-Driven `⌒ → ⌣` Inversion (Check #3)** | **FAIL** | Arch never flattens or inverts (`sagitta: +4.78 → min +4.34 → +5.12`) |
| **`t₄` Forward Stride `⌣ → ⌒` (Check #4)** | **FAIL** | Only a damped `~4–6` cell drift without inversion stride |

**Fixed-scale visual-truth comparison (`t₀ → t₄` left-to-right):**

- **Fluid-OFF Ablation (`PASS` — intact `⌒` arch glides +17 cells with zero blobbing or self-flattening):**  
  ![v9.0 Fluid-OFF Uniform Translation](assets/v9-diag-fluid-off.png)
- **`νB = 0` Control (unconfined Klein–Gordon optical rings across the entire sea):**  
  ![v9.0 nuB=0 Control Rings](assets/v9-diag-nuB0-rings.png)
- **`νB = 24` Flat-Band MSVA (`PASS` pitch-dark outer sea; `FAIL` Checks `#2–#4` — uniform dipole bounce instead of quadrupole + wing flip):**  
  ![v9.0 nuB=24 Flat-Band Diagnostic](assets/v9-diag-nuB24-flatband.png)

### Root Cause &amp; Next R&amp;D Step (`v9.1` Target)

The diagnostic cleanly isolated **why** Checks `#2–#4` failed: applying constant longitudinal bulk viscosity (`νB = 20–40`) **uniformly right on top of the arch** burned **~70% of initial kinetic energy** in the first 5 time units (`KE: 50.2 → 14.2`), starving the inertial `↺ / ↻` shoulder-to-tip-to-chapel return flow and leaving a uniform vertical `ω₀` dipole bounce instead of a quadrupole split.

**Next direction (`v9.1`):** Keep the verified Fluid-OFF `(S, T, N)` cohort and zero-acoustic-branch MSVA outer sea, and test **coherence/amplitude-gated flat-band confinement** — keeping the undisturbed chaotic outer sea in the high-`νB` non-radiating flat-band regime (preserving Gate 2 and pitch-dark quietness identically) while keeping near-field bulk dissipation near zero around the arch so shoulder compression diverts inertially around both open tips (`↺ / ↻`) to build the `t₂` quadrupole and drive the `t₃` `⌒ → ⌣` inversion.

---

## `v8.1-beta` — Bi-Laplacian Cohesive Membrane in the Active Tense Medium

> *Bi-Laplacian approach suggested by [@Flexi23](https://x.com/Flexi23) ([ref. post](https://x.com/Flexi23/status/2127763928918700430)).*

### Why a Bi-Laplacian (`-∇⁴`) Membrane?

In `v8.0`, the entire medium is a single uniform phase, so localized pushes naturally round off into smooth blobs and shed small ripples. Earlier attempts to embed a continuum membrane with weak second-order tangential diffusion produced only a `~2%` physical change (essentially a visual overlay riding on top of `v8.0`).

**`v8.1-beta`** solves this purely at the continuum PDE level by adding a **fourth-order variational Kirchhoff–Love + Euler–Bernoulli bending stress** on top of `v8.0`'s active tense medium (`w₀ = 1.20`, stored tension `E`, primer latch `q`), running at **~120 FPS** on `256 × 256` `RGBA32F` WebGL2 textures (`DT = 0.005`):

1. **Two-Pass Exact Variational Bending Force (Zero Discrete Markers):**
   - **Pass A (Moments &amp; Curvature):** computes compression $`P = -\nabla\cdot\mathbf{u}`$, isotropic plate moment $`\mathbf{M}_{\text{iso}} = B^2(D_{\text{iso}}\nabla^2\mathbf{u} + D_{v,\text{iso}}\nabla^2\mathbf{v})`$, and tangential sheet moment $`\mathbf{M}_{\text{tan}} = B^2(D_{\text{tan}}\mathcal{L}_T\mathbf{u} + D_{v,\text{tan}}\mathcal{L}_T\mathbf{v})`$ along the membrane's local nematic tangent tensor $`\mathbf{T} = \mathbf{t}\otimes\mathbf{t}`$.
   - **Pass B (Self-Adjoint Bending Force):** adds the exact discrete variational derivative directly to `v8.0`'s elastic wave acceleration:

     > $`\displaystyle \mathbf{F}_{\text{bend}} = -\nabla^2 \mathbf{M}_{\text{iso}} - \Big(D_{xx}(T_{xx}\mathbf{M}_{\text{tan}}) + 2D_{xy}(T_{xy}\mathbf{M}_{\text{tan}}) + D_{yy}(T_{yy}\mathbf{M}_{\text{tan}})\Big)`$

   - **Native dispersion &amp; stability:** bending stiffness scales as $`D k^4`$ ($`\omega^2(k) = \omega_0^2 + c^2 k^2 + D k^4`$), which naturally produces a **genuine phase shift** inside the membrane, suppresses high-$`k`$ noise and jagged diffusion, and makes **flat equilibrium (`∇²u ≈ 0`) the lowest-energy state** while penalizing sharp bends heavily. Light Kelvin–Voigt biharmonic damping ($`D_v`$) removes Nyquist border ringing without damping macro flexing.
2. **Scale-Invariant Thin-Ridge Compression Baking &amp; Curvature Fracture:**
   - The scalar bond field $`B \in [0, 1]`$ bakes only at **true peak compression under pushback** (`-∂_nn P / max(P, 0.25)` along the push normal $`\mathbf{n}`$ with `a · n < 0`), using non-inflating bistable locking (`a = 0.505`) and tangential-only smoothing so membranes remain **thin 2–3 cell curved ribbons** instead of bloating into thick blobs.
   - **Curvature fragility:** excessive tangential bending (`|∂_tt u| > kBreak`) cleanly fractures over-bent membrane bonds while gentle flexing stays intact.
3. **Built-In Live Ablation Proof (Lockstep Bare-`v8.0` Control Twin):**
   - Every frame, `v8.1.html` steps an identical **bare-`v8.0` control simulation (`D = 0, bake = OFF`)** in lockstep with the exact same initial conditions and interactive mouse pokes.
   - Switch to **`View: Ablation`** (`V`) to inspect the live difference map `Δu = Sim − Bare v8.0` side-by-side with a dual-trace oscilloscope (`ON` mint vs. `Bare v8.0` dashed gray) and live `Δ %` readout. Toggling **`Membrane: OFF`** (`M`) drops `Δ` straight to `0.0%` and blacks out the difference panel.

### `v8.1-beta` Presets, Controls &amp; Verified Behavior

Open **`v8.1.html`** (`120 FPS` WebGL2; drag anywhere to poke or snap a membrane; hotkeys: **`V`** view, **`M`** membrane on/off, **`Z`** 1×/2× zoom, **`Space`** pause, **`R`** reset, **`H`** hide HUD):

1. **`Arch Flex (M1→M2)` (default):** Curved fanning North push bakes a thin North membrane (`M1`) at peak compression + pushback, flexes through flat equilibrium (`Red ⌒ ↔ White — ↔ Cyan ⌣`), dynamically bakes a South rebound membrane (`M2`), and drives a **`32–49%` live physical field delta** (up to `~71%` at peak phase separation) with a visible phase lead over bare `v8.0`.
2. **`Noisy Stability`:** Same push corrupted with strong random velocity noise — watch coherent Bi-Laplacian sheets self-organize out of the noise (`~22%` roughness reduction, `~26–29%` live `Δ`).
3. **`Curvature Snap`:** Sharp narrow kink push exceeding `Break κ`, demonstrating curvature-triggered bond fracture vs. broad arch stability.
4. **`Glide Bouncer` &amp; `Twin Collision`:** `v8.0`'s traveling bouncer and opposing twin pushes interacting through the Bi-Laplacian membrane coupling.

### `v8.1-beta` Scope Audit &amp; Next Iteration Targets

- **What `v8.1-beta` proves:** Pure continuum Bi-Laplacian bending embedded inside `v8.0` (`w₀ > 0`, `E`/`q` intact) produces unmistakable, live-verifiable physical changes (`~32–49%` `Δu`, genuine phase shift, `~22%` noise reduction, clean thin-ribbon geometry, and curvature fracture) with zero discrete markers and zero video-effect overlays.
- **What is still open for `v8.1` final / `v8.2` (feedback welcome!):**
  - Increasing single-sheet `M1` full-cycle concavity reversal amplitude (`⌒ ↔ ——— ↔ ⌣`) while keeping `M2` distinctly smaller than `M1`.
  - Extending the rebound cascade beyond a paired cavity (`M1`/`M2`) into a multi-daughter column (`M1 → M2 → M3 ...`) fed by fresh lateral medium inflow / side curl.
  - Deepening how traveling `Glide Bouncer` packets shed or ride dynamic membranes.

---

## Side Lab 2 (`exotic-cohort-lab.html`) — Unpinned Moving Cohort &amp; Exotic Stored-Energy Decompression (`k₀ = k₃ = w₀ = 0`)

**Live side lab:** https://virtualorganics.github.io/Aether-Strings/exotic-cohort-lab.html

### What's Different Here (vs. `v8.0`, `v8.1-beta`, and `Pushback Lab`)

Testing `v8.1-beta` and `pushback-lab.html` exposed two foundational shortcuts hidden inside earlier continuum builds:
- **Rooted pixel springs were masquerading as medium push-back:** `v8.0`, `v8.1-beta`, and `pushback-lab.html` all included local restoring springs back to fixed pixel coordinates (`-ω₀² u` or `-k₀ h - k₃ |h|² h`). That meant material wasn't actually traveling forward as a free packet — stationary pixels were oscillating in place around home anchors (even with zero neighbor contact, a rooted patch still bounced back).
- **Stationary baking grew "callus" instead of a moving film:** Baking a scalar bond field $`B`$ onto fixed grid cells caused repeated compressions to thicken stationary scar tissue, rather than a finite moving cohort of particles slamming into the medium and flattening into a thin, flexible film.

**`exotic-cohort-lab.html`** is a clean break from rooted grids — built as **one single unpinned, mass-conserving continuum (`256 × 256` `RGBA32F`, `120 FPS`)**:

| Concept | Earlier Builds (`v8.0` / `v8.1-beta` / `Pushback Lab`) | **`Exotic-Cohort Lab` (`exotic-cohort-lab.html`)** |
| :--- | :--- | :--- |
| **Home-tether springs** | Present ($`\omega_0 > 0`$ or $`k_0, k_3 > 0`$) — pixels anchored to home coordinates | **Strictly ZERO ($`k_0 = k_3 = w_0 = 0`$)** — nothing is nailed to pixel coordinates |
| **Incoming push &amp; film** | Stationary oscillating patch + non-conserved Eulerian bond baking $`B`$ (can thicken like callus) | **Fixed conserved moving cohort $`\phi`$ (`100.0%` mass)** transported by exact TVD finite-volume fluxes — naturally pancakes into a thin flexing film (`~2.0×`) |
| **Push-back engine** | Rooted home-spring bounce or velocity-sign alternation ($`+\beta q \mathbf{v}`$) | **Stored exotic energy ($`E \to \mathbf{q}`$) decompression** strictly gated to excess compression $`\max(0, \rho - 1)`$; toggling **`Exotic E: OFF`** drops rebound to **`0%`** |
| **Push vs. push-back dip** | Symmetric elastic cavity or pumped vacuum dome on both sides | **Coherent cohort push** leaves a real rarefaction dip behind it; **exotic push-back** is a ground-restoring decompression ($`\rho > 1 \to 1`$) with only a slight natural overshoot |
| **Default diagnostics** | Density / displacement or anchored hair sticks | **Live `56 × 56` directional Velocity Vectors** (`Split: ρ` &#124; `Vectors`) + conserved mass %, pancake ratio, BG $`|\mathbf{q}|`$, and Cohort $`v_y`$ scope |

### Core Governing Equations

1. **Exact Conservative Finite-Volume Transport (2nd-Order TVD MUSCL):**

   > $`\displaystyle \partial_t \rho + \nabla\cdot(\rho\mathbf{v}) = \nu_\rho \nabla^2\rho, \qquad \partial_t \phi + \nabla\cdot(\phi\mathbf{v}) = 0`$

   Because face fluxes telescope symmetrically across adjacent cells, total cohort mass $`\sum \phi`$ stays locked at **`100.0%`** (zero dead callus growth).
2. **Ground-Restoring Stored-Energy Decompression (`E → q`):**
   Compressed converging fronts ($`\rho - 1 > \theta`$, $`-\nabla\cdot\mathbf{v} > 0`$) trigger a local directional release $`\mathbf{q}`$ fueled by stored medium energy $`E \in [0, 1]`$ (with zero $`E`$ diffusion, so background $`|\mathbf{q}| \equiv 0.000`$). The release $`\mathbf{q}`$ advects with the compressed crest, unlatches and collapses as density returns to ground ($`\rho \to 1`$), and pushes **strictly on excess compression**:

   > $`\displaystyle \partial_t (\rho\mathbf{v}) + \nabla\cdot(\rho\mathbf{v}\otimes\mathbf{v}) = -\nabla P_{\text{sv}} - \alpha_R \max(0, \rho - 1)\,\mathbf{q} + \nu \nabla^2\mathbf{v} - \gamma_{\text{eff}}\rho\mathbf{v}`$

   with one-sided Sonic-Vacuum compression pressure $`P_{\text{sv}} = K_s[\max(0, \rho - 1)]^2`$ ($`c_0 = 0`$ in undisturbed rest medium) plus gentle ground-settling inside the already-struck wake ($`E < 0.96, \rho \le 1`$).

### Live Views, Verified Results &amp; Honest Open Limitations (`120 FPS`)

Press **`V`** to cycle **`Split: ρ | Vectors`** (default), **`Split: ρ | φ`**, **`Split: φ | E & q`**, **`Split: ρ | vᵧ`**, and **`Full: Overlay`**, or drag anywhere on the canvas to launch a fresh cohort in any direction:

- **`1. Ground Decomp (Clean)` (`αR = 46`, `θ = 0.13`):** Unsplit solid orange rebound (**`~81%`** cohort rebound, `2–3` bounces), **`2.04×`** thin pancaked cohort film, **`100.0%`** mass conservation, **`BG |q| = 0.000`**, and clean ground restoration on top (`ρ ≈ 0.93` slight natural overshoot) over the real cohort dip below (`ρ ≈ 0.54`).
- **`2. Leading-Tip (−∇ρ)` (`αR = 115`):** Fires strictly at the outermost leading face using $`-\nabla\rho`$ (`~2.95×` pancaking, multi-bounce).
- **Honesty Controls:** Toggling **`Exotic E: OFF`** (`E`) drops rebound to **`0%`** (`0` bounces, `100.0%` mass); **`4. Gentle (<θ)`** stays strictly below threshold (**`0%`** rebound, **`BG |q| = 0.000`**).
- **Open R&amp;D Limitations (Next Step):** Because undisturbed passive pressure is still one-sided ($`P = 0`$ for $`\rho \le 1`$), the void left behind the initial cohort push does not yet refill rapidly from the dense surrounding medium — and suppressing the top-side coasting dip currently relies on an asymmetric struck-wake settling term ($`E < 0.96`$). Next step: replace both with **one uniform, dense self-refilling medium law** (e.g., symmetric quadratic $`P(\rho) = K_s(\rho-1)|\rho-1|`$, keeping $`c_0 = 0`$ at rest while pulling dense surrounding medium into voids naturally) paired with a smaller, tighter initial cohort.

---

## Side Lab (`pushback-lab.html`) — Pure One-Medium Pushback R&amp;D (Toward `v8.2`)

**Live side lab:** https://virtualorganics.github.io/Aether-Strings/pushback-lab.html

### Why This Side Lab Exists

Playing with `v8.1-beta` showed that while the Bi-Laplacian PDE produced crisp flexing membranes, the membrane's return stroke was still driven by `v8.0`'s underlying `-w₀² u` + `+β q v` alternation — pulling the membrane back through a blue low-pressure cavity instead of being pushed back organically by the compressed medium ahead. Rather than tuning that inside the full membrane stack, **`pushback-lab.html`** isolates the medium pushback mechanism by itself (zero membranes, zero `+β q v` alternation).

### Pure One-Medium Hair / Elastic-Cell Model (Zero 2nd Acoustic Fluid)

An early prototype coupled hairs to a separate acoustic fluid (`∂ₜP = −cL² ∇·v`), which immediately exposed a key flaw: a linear sound wave always shoots forward past the hairs in that 2nd medium. Deleting the 2nd fluid leaves **one single continuum medium**:

- **Single state field:** every pixel holds only its omnidirectional rooted hair/cell deflection $`\mathbf{h}(x,y,t)`$ and velocity $`\mathbf{w} = \partial_t\mathbf{h}`$.
- **Compression is geometry:** $`P = -\nabla\cdot\mathbf{h}`$ (Orange `+` = stacked tips / squashed cells; Blue `−` = parted/stretched).
- **One-sided Sonic-Vacuum contact ($`c_0 = 0`$ in undisturbed medium):** neighbors push each other only when actually compressed ($`s = \max(0, -\nabla\cdot\mathbf{h}) > 0`$) via $`\sigma(s) = K_s s^2 + K_{\text{lock}} s |\mathbf{h}|^2`$, paired with a conservative rooted neutral-return energy (soft small bend $`k_0`$, steep nonlinear bend $`k_3 |\mathbf{h}|^2`$ + finite FENE limit $`h_{\max}`$, and stacked-bundle lock $`K_{\text{lock}} s^2 \mathbf{h}`$). Because $`c_0 = 0`$ in the quiet background, no precursor sound wave leaks ahead: the front stalls, stacks up, and flexes cleanly back.

### Switchable Modes, Views &amp; Verified Live Results (`120 FPS`, `North Push`)

Press **`V`** to switch live between **`Split: P | Hairs`** (anchored tilting bristles glowing gold where stacked), **`Split: P | Cells`** (touching elastic circles `O` squashing into ovals `0`), **`Split: P | wᵧ`**, and **`Full: Comp P`**, or drag anywhere to poke in any direction:

| Mode | Mechanics | Rebound % | Far Leakage | Notes |
| :--- | :--- | :---: | :---: | :--- |
| **1. Soft→Hard Hairs** *(100% Passive)* | Soft `k₀=0.35`, nonlinear `k₃=18`, `K=36` + Sonic-Vacuum contact (`c₀=0`) | **86%** | **0.1%** | Zero energy injection; stops compactly and flexes straight back |
| **2. Rooted Sonic-Vac** *(100% Passive)* | Stiffer linear rooting (`k₀=2.8`) + Sonic-Vacuum contact (`c₀=0`) | **83%** | **0.1%** | Tightest stopping envelope, 100% passive |
| **3. Soft→Hard + Sustain** *(Active)* | Same One-Medium bed + gentle reloadable sustain (`12`) offsetting viscosity | **98%** | **0.1%** | Multi-bounce sustain with zero false trigger on `Gentle` |
| **4. Unpinned Balls** *(Control)* | Touching Hertzian spheres (`k₀ = k₃ = 0`, no neutral rooting) | **0–1%** | 0.2% | Newton's cradle behavior — keeps plowing forward (`Max \|h\| = 3.31`) |
| **5. Linear Contact** *(Control)* | Two-sided linear contact (`c₀ = 2.4`) | **74%** | 0.2% | Shows higher forward leakage vs. one-sided Sonic-Vacuum contact |

- **Next milestone (`v8.2`):** Coupling `v8.1-beta`'s Bi-Laplacian cohesive membrane onto this pure single-medium pushback substrate.

---

## `v8.0` — Why We Switched to an Active Tense Continuum

### The Story Behind the Pivot (`v7.8 → v8.0`)

`v7.8` stripped away all pairwise inter-arch springs, dampers, and alignment glue and showed that collective synchronization can be mediated through an elastic PDE substrate — **but** it still relied on discrete 9-marker Lagrangian arches, a kinematic Van der Pol sustain servo, and an explicit rule to instantiate dormant bases (`t₁`).

When we tried to drop discrete arches completely and build a pure single-medium continuum from standard fluid/solid physics — testing passive elastic grids, Lattice Boltzmann (D2Q9) fluids, Gross–Pitaevskii superfluids, discrete hard-disk gases, and even Kelvin–Holm turbulent elastic continua — every passive model hit the same fundamental wall:

1. **Passive media always lose the return stroke:** In any passive elastic medium ($`\oint P\,dV = 0`$), compressing and unloading trace the exact same stress curve. Because a localized 2D push radiates a substantial fraction of its energy outward as a diffusing pilot/bow wave on the first impact, the core comes back too weak — producing at most **one partial North → South rebound, then dying before the South side can bounce back**.
2. **Pure scalar pressure cannot reverse a localized push:** In a pure pressure fluid ($`\partial_t \mathbf{v} = -\nabla P`$), vorticity is untouched because $`\nabla \times (-\nabla P) \equiv 0`$, so a localized forward push cannot rebound cleanly without transverse/shear restoring stress.
3. **Simply scaling earthly stiffness up doesn't fix it:** Multiplying density $`\rho_0`$ and elastic stiffness $`K`$ inside a passive earthly wave law only speeds up the clock — the same outward ring still drains the core.

### The `v8.0` Mechanism — Stored Tension, Primer Hit-Back &amp; Pilot Wave

Instead of a soft passive medium resting at zero ambient energy, **`v8.0`** models an **exotic, pre-loaded tense continuum** that already carries stored internal tension $`E(x,y,t)`$ everywhere (resting loaded at $`E_0 = 1`$). The intuition is closer to **a tennis player returning a ball** — or **a bullet primer firing when dented past threshold** — than a passive cushion:

- **1. Single-pass 2D elastic wave field (`256 × 256`, `RGBA32F` WebGL2 MRT):**

  > $`\displaystyle \partial_t \mathbf{u} = \mathbf{v}, \qquad \partial_t \mathbf{v} = c_T^2 \nabla^2 \mathbf{u} + (c_L^2 - c_T^2)\nabla(\nabla\cdot \mathbf{u}) - \big(\omega_0^2 - b|\mathbf{u}|^2 + d|\mathbf{u}|^4\big)\mathbf{u} + \big(\beta q - \gamma - \sigma|\mathbf{v}|^2\big)\mathbf{v}`$

- **2. Dent-triggered primer ($`q`$) fueled by local stored tension ($`E`$):**

  > $`\displaystyle \partial_t q = \frac{\sigma_{\text{trig}}\big(\text{dent} - \theta\big)\,E - q}{\tau_q}, \qquad \partial_t E = -\alpha\,\sigma_{\text{trig}}\big(\text{dent} - \theta\big)\,E + \frac{1 - E}{\tau_E} + D_E \nabla^2 E`$

  - **Below dent threshold ($`\theta`$):** the primer stays off ($`q = 0`$). Small ripples behave passively and radiate outward smoothly as **diffusing pilot waves**, keeping the surrounding background calm (`BG q = 0.000`).
  - **Above dent threshold ($`\theta`$):** a firm localized dent fires $`q`$ using local stored tension $`E`$ and **actively hits back** ($`+\beta q \mathbf{v}`$), injecting real momentum into the reversal so the wave crosses center, dents the South side above $`\theta`$, and gets hit back North repeatedly.
  - **Diffusive reload shadow ($`D_E \nabla^2 E`$):** wherever the medium just fired, $`E`$ dips briefly before recharging back to $`1`$ at rate $`1/\tau_E`$. This local tension moat keeps the bouncing core compact (`~1–5%` of the grid) instead of exploding into a runaway forest fire — and naturally sustains forward **gliding** whenever fresh loaded medium ($`E = 1`$) sits ahead of a spent wake ($`E \approx 0.3`$).

### Verified `v8.0` Experiments (4 Presets + 4 Knobs)

Open **`v8.0.html`** (`120 FPS` WebGL2, with a live North/South oscilloscope, bounce counter, `Split: Tension` view, `Slow-Mo`, click/drag poking, and a one-click **`β = 0` Passive vs. Active** toggle):

1. **`1. Gliding Bouncer` (default):** A tilted push launches a compact bouncing core that **glides freely across the canvas** while flapping North ↔ South (not nailed to a fixed coordinate). Toggle **`Split: Tension`** (`V`) to watch the bright teal fresh tension (`E = 1`) ahead of its leading edge and the dark spent reload shadow (`E ≈ 0.3`) trailing behind.
2. **`2. Ping-Pong Bounce`:** A single upward (North) push triggers sustained, full-strength **North (gold) ↔ South (cyan)** hit-backs (`68+` undecayed bounces verified, `Peak |u| ≈ 1.7–2.0`, compact core, concentric diffusing pilot ripples, `BG q = 0.000`).
3. **`3. Gentle Poke (below θ)`:** Same push below the dent threshold — the primer stays dark (`q = 0.00`, `Min E = 1.00`) and the disturbance fades smoothly to `CALM`, demonstrating true threshold ignition.
4. **`4. Twin Pair`:** Two opposing bouncers interacting across space through their diffusing pilot waves.

### `v8.0` Scope Audit &amp; Next Horizon

- **What `v8.0` solves:** Pure single-pass continuum PDE with **zero discrete Lagrangian markers**, genuine repeated North ↔ South push-back sustained by the medium's own stored tension, real threshold discrimination, diffusing pilot waves, and free gliding.
- **What `v8.0` does *not* yet do:** Because the entire field is still a single uniform phase, the bouncing core naturally rounds into a smooth oval rather than holding a razor-sharp crescent arch, and it does not yet organically stamp a discrete multi-arch string or close into a knot.
- **Next hypothesis (`v8.1+` — reversible elastic membrane phase change):** Testing a compression-triggered local phase transition ($`\phi: 0 \to 1`$) that temporarily condenses high-compression fronts into a taut, low-loss elastic membrane layer to resist lateral diffusion and stamp discrete follow-up arch-waves cleanly.

---

## `v7.8` — Conceptual Mechanism (`t₀ → t₅` Stepping-Stone Model)

Building on `v7.1`'s clock-free Arch-Wave, **`v7.8`** implements a hybrid testbed for the conceptual **`t₀ → t₅` stepping-stone cascade** — testing whether neighbor synchronization, lateral alignment, and closed-ring stability can be mediated **strictly through the elastic grid PDE** with **zero pairwise inter-arch springs, dampers, shear locks, or alignment torques**.

![Curling Stepping-Stone Mechanism (t0 to t5)](assets/stepping-stone-cycle.png)

**Modeled cycle (`t₀ → t₅`):**

- **`t₀` – Forward Push (North):** An active arch pushes North, compressing the elastic lattice ahead (`+δρ`, orange) while generating opposite-sign shear curl around its flanks (`+curl` green / `-curl` purple).
- **`t₁` – Dormant Basis Instantiation:** When flank curl exceeds a threshold behind an open tail, a discrete phenomenological rule instantiates a **stationary, flat (`v = 0, qs = 0`) dormant `New Basis`** (`- - - → ___`) at parameterized spacing $`d_{\text{step}}(Z, \mu)`$.
  - *Parameterization note:* In this prototype, `steppingStoneDist(Z, μ)` algebraically maps high impedance (`Z = 84.6`) to tight spacing (`d_step = 0.40`) and soft settings (`Z = 6.8`) to wide spacing (`d_step = 1.16`) to test the geometric hit-vs-miss behavior (`Soft Medium` misses and dissolves with `0` activations).
- **`t₂` – Return Toward the Basis:** Restoring stress in the compressed North medium drives the arch back South toward the dormant basis.
- **`t₃` – Inelastic (`e = 0`) Contact & Activation:** On physical marker contact, the returning arch transfers momentum inelastically ($`e = 0`$, shared $`v_{\text{cm}} = \frac{1}{2} v_{\text{striker}}`$), waking the dormant basis so both press South together.
- **`t₄` – Grid-Mediated Collective Rebound:** Restoring stress from the elastic lattice underneath rebounds both arches North together in phase.
- **`t₅` – Tail Extension:** A wake-shadow guard (`!hasRearNeighbor`) restricts subsequent dormant-basis instantiation to open tails rather than the interior of an existing stack.

---

## Simulation Architecture (`v7.8`)

1. **Nonlinear 2D Elastic Substrate PDE (`600 × 375` over `120 × 75`, `H = 0.20`):**
   - Solves finite-difference 2D elastodynamics for lattice displacement $`\mathbf{s}(x,y)`$ and velocity $`\mathbf{v}(x,y)`$ with nonlinear bulk stress $`P(\delta\rho)`$ (hardening in compression and tension), deviatoric shear rigidity $`\mu`$, strain-dependent local density $`\rho_{\text{eff}}(\delta\rho)`$, CFL-adaptive substepping, and an outer absorbing sponge boundary.
   - Default stiff regime (`K = 950`, `μ = 480`, `ρ₀ = 5.0`) gives sound speed **$`c_0 = 16.91\text{ c/s}`$**, impedance **$`Z = 84.6`$**, and low Mach number **$`Ma = 0.12`$**.
   - Runs on a **strict fixed timestep (`FIXED_DT = 1/240 s`)** for deterministic, refresh-rate-independent behavior across `60 Hz`, `120 Hz`, and `144 Hz` displays.
2. **Two-Way Semi-Implicit Immersed Boundary (No-Slip) Coupling:**
   - Active 9-marker arches splat their surface velocity and Gaussian occupancy mask $`W(\mathbf{x})`$ to the grid; each medium substep implicitly relaxes lattice velocity toward the immersed arch surface:

     > $`\displaystyle \mathbf{v}_{\text{new}} = \frac{\mathbf{v} + \mathbf{a}_{\text{elastic}}\,\Delta t + (\alpha_{\text{IB}}\,\Delta t)\,\mathbf{v}_{\text{arch}}}{1 + (\alpha_{\text{IB}} + \gamma)\,\Delta t}`$
   - Arches read back grid pressure jumps `-(pFront - pBack)`, semi-implicit axial IB velocity coupling, grid shear torque, and lateral lattice advection `vMedLat` — with **no pairwise inter-arch glue** (only hard-core `e = 0` contact when markers physically touch).
   - **Measured benchmark behaviors (fixed-dt WebGL2):**
     - **Dense Climb (`22s`):** Grows to **`23` active arches** (`56` reversals, `100%` phase sync, `LatSlip = 0.00`, `MinGap = 0.25`, `120 FPS`).
     - **Tight Closed Ring (`16` arches):** Pre-seeded 16-arch ring remains locked in a symmetric 16-fold pinwheel (`100%` sync, `MinGap = 0.24`, `120 FPS`) balanced between a compressed central core and an outer rarefaction collar.
     - **Soft Medium (`Z = 6.8`):** Returning arch misses the widely spaced dormant basis (`activeCount = 1`, `0` activations).
3. **Visualization:**
   - Uses soft-knee tone mapping (`x / (x + knee)`) for $`\delta\rho`$ and $`\nabla \times \mathbf{v}`$, and draws reference material grid lines displaced by `4.5×` the raw displacement field $`\mathbf{s}`$ to make small elastic strains legible. Press **`H`** to toggle the HUD.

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

## Development History (`v5.1` to `v9.0`)

All milestone and intermediate experimental builds are archived so behavior and assumptions can be inspected directly in the browser:

1. **`v5.1` (`v5.1.html`) & Ablations (`v5.1-ablations.html`):** Viscoelastic lattice (`320 × 200`) with a 1.5-sine Fourier body and ablation tests falsifying heuristic cues (`leaderCue`, `rearFollower`, `fCruise`).
2. **`v6.0`–`v6.1` (`v6.0.html`, `v6.1.html`) & `v7.0` (`v7.0.html`):** Unanchored momentum-conserving Jaumann–Maxwell viscoelastic core tests; isolated arches damped out too rapidly in that formulation.
3. **`v7.1` (`v7.1.html`):** Returned to the pinned elastic displacement lattice (`480 × 300`) with the clock-free Arch-Wave, `9 × 9` no-overlap exclusion, and live `Vibration Size` slider.
4. **`v7.2`–`v7.3` (`v7.2.html`, `v7.3.html`):** Early tip-curl ignition (`v7.2`) and higher-impedance stiffening (`v7.3`: $`K = 180,\; \mu = 95,\; \rho_0 = 4.5`$) stabilizing pre-seeded closed rings.
5. **`v7.4`–`v7.5` (`v7.4.html`, `v7.5.html`):** Added the stationary dormant purple `New Basis` (`v = 0, qs = 0`), strictly inelastic (`e = 0`) contact, and wake-shadow guard (`100%` sync up to 7 arches on `480 × 300`).
6. **`v7.6`–`v7.7` (`v7.6.html`, `v7.7.html`):** Upgraded to `600 × 375` (`c₀ = 16.91`, `Ma = 0.12`) and fixed `1/240 s` timestepping; `v7.7` tested prescribed 2D curving caterpillars with pairwise wafer glue to inspect inner-curve pressure trapping.
7. **`v7.8` (`index.html` / `v7.8.html`):** Removed all pairwise wafer glue and prescribed curve angles from `v7.6`/`v7.7`, replacing open-loop force splatting with two-way semi-implicit Immersed Boundary velocity coupling, an absorbing sponge rim, and calibrated soft-knee visualization.
8. **`v8.0` (`v8.0.html`):** Pivoted to a pure single-pass continuum PDE (`256 × 256` `RGBA32F`, zero discrete arches) after falsifying passive fluids and elastic sheets; introduced pre-loaded local stored tension ($`E`$), dent-triggered primer hit-back ($`q`$), diffusive reload moat, diffusing pilot waves, live oscilloscope, `β = 0` passive comparison, and seamless in-app switching with `v7.8`.
9. **`v8.1-beta` (`v8.1.html`):** Embedded a 2-pass variational Bi-Laplacian (`-∇²(D∇²u) - ∂_tt(D_t ∂_tt u)`) cohesive membrane inside `v8.0` with scale-invariant thin-ridge compression baking, tangential curvature fracture (`kBreak`), deformed world-space rendering (`Red ⌒ ↔ White — ↔ Cyan ⌣`), and a lockstep bare-`v8.0` control twin (`View: Ablation`) proving real `~32–49%` continuum physics changes at `120 FPS`.
10. **`Pushback Lab` (`pushback-lab.html` — Side Lab 1):** Isolated the single-medium pushback problem by removing membranes, `+β q v` alternation, and any 2nd acoustic fluid; demonstrated **83–86% purely passive rebound** with **0.1% forward leakage** via a rooted one-medium hair/elastic-cell bed with one-sided Sonic-Vacuum contact (`c₀ = 0`), plus live **`Hairs`** and **`Cells (O → 0)`** views.
11. **`Exotic-Cohort Lab` (`exotic-cohort-lab.html` — Side Lab 2):** Removed all rooted home-tether springs (`k₀ = k₃ = w₀ = 0`) and stationary callus baking; introduced an exact TVD finite-volume conserved moving cohort (`100.0%` mass, `~2.0×` film pancaking), excess-gated ground-restoring stored-energy decompression (`~81%` unsplit rebound, `0%` with `Exotic E: OFF`), and a live `56 × 56` Velocity Vectors split view.
12. **`v9.0` (`v9.0.html` + `diagnostics/v9.0/`):** New passive, strictly momentum-conserving (`k₀ = 0`) **Micromorphic Sub-Vibrational Accommodation (MSVA)** continuum + **Curvature-Neutral Eulerian Interlock Cohort `(S, T, N)`** targeting the `t₀ → t₄ / t'₀` flexing-arch cycle without fluid/superfluid/pinned-spring analogs. Verified exact **Fluid-OFF** preservation and **flat-band optical outer-sea quietness** (`~42:1` peak-to-outer contrast, zero detached rings), while honestly flagging Check `#2–#4` failure due to uniform `νB` bulk energy drain as the exact target for `v9.1`.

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
| **v11.1 (Final Depth Update)** | **Final Depth/Wake Update (`O1–O4`)** — adds `Bell Bulge (Med)` &amp; `Filled Bulge` inputs, amplitude-gated `Weak-Wave Damp`, `Arc Scale 0.01×–1.65×`, `2.80×` default inertia (`ΔPy_tot ~ 1e-8–1e-9`, strictly passive); closes water-wave analogy track | [Open v11.1](https://virtualorganics.github.io/Aether-Strings/v11.1.html) | [`v11.1.html`](v11.1.html) |
| **v11.0 (Depth/Wake)** | **Supercritical 3D-Depth, Dispersive Kelvin Wake &amp; Concrete-Hard Multi-Option Lab (`O1–O4`)** — exact conservative MUSCL-FV + Helmholtz-Boussinesq Korteweg stress + `|η|^1.8` wall, `Fr > 1` boat-wake control, `Shaded Water` view, `ΔMass ~ 1e-8`, `ΔPy_tot ~ 1e-7`, strictly passive `E_tot = KE+PE ≤ 100%` | [Open v11.0](https://virtualorganics.github.io/Aether-Strings/v11.0.html) | [`v11.0.html`](v11.0.html) |
| **v10.1 (Study Lab)** | **5-Setup `wsVcRK` Lab (`S0–S4`) + `Arc Scale` + Auto-Reset ON/OFF Switches** — adds `dPeff Push`, `S2 Z-Heat`, `Wall Shove`, and `kAlign Bug` switches + live `KE_tot / KE₀` monitor | [Open v10.1](https://virtualorganics.github.io/Aether-Strings/v10.1.html) | [`v10.1.html`](v10.1.html) |
| **v10.0 (Reintegration)** | **GPU `wsVcRK` Sub-Cell Reintegration + `C¹` Sonic-Vacuum `G(r)` + Watertight Aligned Cohort** — `384×384` `120 FPS` WebGL2, `ΔPy_tot ~ 1e-5`, passive `KE_tot ≤ 100%` | [Open v10.0](https://virtualorganics.github.io/Aether-Strings/v10.0.html) | [`v10.0.html`](v10.0.html) |
| **v9.0 (Legacy Continuum)** | **Passive MSVA Continuum &amp; Curvature-Neutral `(S,T,N)` Interlock Cohort (`k₀=0`)** — zero gapless acoustic branch, verified Fluid-OFF &amp; flat-band pitch-dark outer sea (`~42:1`), live `νB/ω₀/K₁/v₀/Y` sliders + `Fluid-OFF` toggle *(bannered diagnostic: Checks `#2–#4` open for `v9.1`)* | [Open v9.0](https://virtualorganics.github.io/Aether-Strings/v9.0.html) | [`v9.0.html`](v9.0.html) |
| **Exotic-Cohort Lab (R&D)** | **Unpinned Moving Cohort &amp; Stored-Energy Decompression (`k₀=k₃=w₀=0`)** — exact TVD finite-volume `100.0%` conserved cohort film, excess-gated ground decompression (`~81%` rebound, `0%` with `E=OFF`), live `56×56` Velocity Vectors view | [Open Exotic-Cohort Lab](https://virtualorganics.github.io/Aether-Strings/exotic-cohort-lab.html) | [`exotic-cohort-lab.html`](exotic-cohort-lab.html) |
| **Pushback Lab (v8.2 R&D)** | **Pure One-Medium Hair / Elastic-Cell Side Lab** — zero 2nd fluid, one-sided Sonic-Vacuum contact (`c₀=0`), 83–86% passive rebound (`0.1%` leak), live `Hairs` &amp; `Cells (O→0)` views | [Open Pushback Lab](https://virtualorganics.github.io/Aether-Strings/pushback-lab.html) | [`pushback-lab.html`](pushback-lab.html) |
| **v8.1-beta (Latest)** | **Bi-Laplacian Membrane in Active Tense Medium** — 2-pass variational `-∇⁴` bending on `v8.0`, thin-ridge baking, curvature fracture, lockstep bare-`v8.0` live `Δu` ablation proof | [Open v8.1-beta](https://virtualorganics.github.io/Aether-Strings/v8.1.html) | [`v8.1.html`](v8.1.html) |
| **v8.0 (Continuum Base)** | **Active Tense Medium** — pure continuum (`256×256` `RGBA32F`, stored tension `E`, primer hit-back `q`, pilot wave, gliding bouncer, `β=0` compare) | [Open v8.0](https://virtualorganics.github.io/Aether-Strings/v8.0.html) | [`v8.0.html`](v8.0.html) |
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

> **Michel Van de gaer (VirtualOrganics)** — *Aether-Strings: Flapping Vibrations &amp; Exotic Continuum (`v9.0` MSVA / `v8.1-beta` / `v8.0` / `v7.8`)*, 2026.  
> https://github.com/VirtualOrganics/Aether-Strings
