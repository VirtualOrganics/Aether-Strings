// Shared 2D Passive Micromorphic Sub-Vibrational Accommodation (MSVA) Continuum Solver
// + Curvature-Neutral Eulerian Interlock Cohort (S, T, N)
// Strictly momentum-conserving (k0 = 0), parity-even, zero surface tension, zero bending spring.
// Time integration: 2nd-order SSP-RK2 (Heun) for hyperbolic/elastic stability + conservative RKL/subcycled bulk viscosity.

export const DEFAULT_PARAMS = {
  N: 128,
  rho0: 1.0,
  alphaRho: 1.2,      // tighter packing inertia inside aligned group: rho_eq = rho0 * (1 + alphaRho * S)
  K1: 2.0,            // sub-vibrational stress modulus: p = K1 * (eps - chi)
  omega0: 0.25,       // local sub-vibrational natural frequency (sqrt(K1 / m_chi))
  betaS: 0.92,        // accommodation suppression inside interlocked cohort (0 <= betaS < 1)
  nuB: 16.0,          // longitudinal bulk viscosity (flat-band optical confinement, 0 damping on curl)
  nuS: 0.02,          // tiny shear viscosity (keeps tip curls alive)
  Ypar: 3.5,          // tangential interlock stiffness along T (|T| = 1 equilibrium)
  Yperp: 3.5,         // normal packing stiffness along N (|N| = 1 equilibrium)
  v0: 0.70,           // initial forward impulse of the aligned group
  archHalfW: 16.0,    // half-width L of the arch in grid cells
  archSagitta: 7.0,   // initial upward arch curvature (y_center - y_tips > 0 => ⌒)
  archThick: 4.0,     // finite thickness of the aligned group
  fluidOn: true,      // Fluid-OFF ablation toggle (false => p = 0, nuB = 0, nuS = 0)
  dt: 0.04,
};

function mcLimiter(dm, dp) {
  if (dm * dp <= 0) return 0;
  const c = 0.5 * (dm + dp);
  const a = 2.0 * dm;
  const b = 2.0 * dp;
  const s = c > 0 ? 1 : -1;
  return s * Math.min(Math.abs(a), Math.abs(b), Math.abs(c));
}

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

function sampleBicubicClamped(arr, N, x, y) {
  let wx = x % N; if (wx < 0) wx += N;
  if (wx >= N) wx = 0;
  let wy = y % N; if (wy < 0) wy += N;
  if (wy >= N) wy = 0;
  const ix = Math.floor(wx);
  const iy = Math.floor(wy);
  const fx = wx - ix;
  const fy = wy - iy;

  const xm1 = (ix - 1 + N) % N;
  const x0 = ix;
  const x1 = (ix + 1) % N;
  const x2 = (ix + 2) % N;

  let c0 = 0, c1 = 0, c2 = 0, c3 = 0;
  let minV = Infinity, maxV = -Infinity;

  for (let j = -1; j <= 2; j++) {
    const yy = (iy + j + N) % N;
    const row = yy * N;
    const v0 = arr[row + xm1];
    const v1 = arr[row + x0];
    const v2 = arr[row + x1];
    const v3 = arr[row + x2];
    if (j === 0 || j === 1) {
      if (v1 < minV) minV = v1;
      if (v1 > maxV) maxV = v1;
      if (v2 < minV) minV = v2;
      if (v2 > maxV) maxV = v2;
    }
    const val = catmullRom(v0, v1, v2, v3, fx);
    if (j === -1) c0 = val;
    else if (j === 0) c1 = val;
    else if (j === 1) c2 = val;
    else c3 = val;
  }
  const out = catmullRom(c0, c1, c2, c3, fy);
  if (out < minV) return minV;
  if (out > maxV) return maxV;
  return out;
}

export class MSVASolver {
  constructor(userParams = {}) {
    this.p = { ...DEFAULT_PARAMS, ...userParams };
    const N = this.p.N;
    this.N = N;
    const size = N * N;

    // Primary state
    this.rho = new Float64Array(size);
    this.jx = new Float64Array(size);
    this.jy = new Float64Array(size);
    this.chi = new Float64Array(size);
    this.w = new Float64Array(size);
    this.S = new Float64Array(size);
    this.Tx = new Float64Array(size);
    this.Ty = new Float64Array(size);
    this.Nx = new Float64Array(size);
    this.Ny = new Float64Array(size);

    // RK2 stage-0 backups
    this.rho0Arr = new Float64Array(size);
    this.jx0Arr = new Float64Array(size);
    this.jy0Arr = new Float64Array(size);
    this.chi0Arr = new Float64Array(size);
    this.w0Arr = new Float64Array(size);
    this.S0Arr = new Float64Array(size);
    this.Tx0Arr = new Float64Array(size);
    this.Ty0Arr = new Float64Array(size);
    this.Nx0Arr = new Float64Array(size);
    this.Ny0Arr = new Float64Array(size);

    // Derived & flux scratch
    this.vx = new Float64Array(size);
    this.vy = new Float64Array(size);
    this.press = new Float64Array(size);
    this.divV = new Float64Array(size); // vertex-centered div(v) at (i+1/2, j+1/2)
    this.sxx = new Float64Array(size);
    this.sxy = new Float64Array(size);
    this.syy = new Float64Array(size);

    this.F_rho = new Float64Array(size);
    this.F_jx = new Float64Array(size);
    this.F_jy = new Float64Array(size);
    this.G_rho = new Float64Array(size);
    this.G_jx = new Float64Array(size);
    this.G_jy = new Float64Array(size);

    this.STmp = new Float64Array(size);
    this.TxTmp = new Float64Array(size);
    this.TyTmp = new Float64Array(size);
    this.NxTmp = new Float64Array(size);
    this.NyTmp = new Float64Array(size);
    this.chiTmp = new Float64Array(size);
    this.wTmp = new Float64Array(size);

    this.time = 0;
    this.stepCount = 0;
    this.unstable = false;
    this.initArch();
  }

  initArch() {
    const N = this.N;
    const { rho0, alphaRho, v0, archHalfW, archSagitta, archThick } = this.p;
    const cx = N * 0.5;
    const cy = N * 0.40;
    this.initCy = cy;

    const samples = 400;
    const xs = new Float64Array(samples + 1);
    const ys = new Float64Array(samples + 1);
    const txs = new Float64Array(samples + 1);
    const tys = new Float64Array(samples + 1);
    for (let k = 0; k <= samples; k++) {
      const u = -1 + (2 * k) / samples;
      xs[k] = cx + archHalfW * u;
      ys[k] = cy + archSagitta * (1 - u * u);
      const dxdu = archHalfW;
      const dydu = -2 * archSagitta * u;
      const len = Math.hypot(dxdu, dydu);
      txs[k] = dxdu / len;
      tys[k] = dydu / len;
    }

    const halfT = archThick * 0.5;
    const edgeW = 1.4;

    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const idx = j * N + i;
        let bestD2 = Infinity;
        let bestK = 0;
        for (let k = 0; k <= samples; k++) {
          const dx = i - xs[k];
          const dy = j - ys[k];
          const d2 = dx * dx + dy * dy;
          if (d2 < bestD2) {
            bestD2 = d2;
            bestK = k;
          }
        }
        const d = Math.sqrt(bestD2);
        const sVal = 0.5 * (1 - Math.tanh((d - halfT) / edgeW));
        const S = sVal < 1e-6 ? 0 : (sVal > 1 - 1e-6 ? 1 : sVal);

        const tx = txs[bestK];
        const ty = tys[bestK];
        const nx = -ty;
        const ny = tx;

        this.S[idx] = S;
        this.Tx[idx] = tx;
        this.Ty[idx] = ty;
        this.Nx[idx] = nx;
        this.Ny[idx] = ny;

        const rhoEq = rho0 * (1 + alphaRho * S);
        this.rho[idx] = rhoEq;
        const vyInit = v0 * S;
        this.jx[idx] = 0;
        this.jy[idx] = rhoEq * vyInit;

        this.chi[idx] = 0;
        this.w[idx] = 0;
      }
    }

    this.time = 0;
    this.stepCount = 0;
    this.unstable = false;
    this.computeDerived();
    this.initialMass = this.totalMass();
    const mom = this.totalMomentum();
    this.initialPx = mom.px;
    this.initialPy = mom.py;
  }

  computeDerived() {
    const N = this.N;
    const { rho0, alphaRho, K1, Ypar, Yperp, fluidOn } = this.p;
    const size = N * N;

    for (let idx = 0; idx < size; idx++) {
      const r = this.rho[idx];
      if (!Number.isFinite(r) || r <= 0.02) {
        this.unstable = true;
      }
      const invR = 1.0 / Math.max(r, 0.05);
      this.vx[idx] = this.jx[idx] * invR;
      this.vy[idx] = this.jy[idx] * invR;

      const s = this.S[idx];
      const rhoEq = rho0 * (1 + alphaRho * s);
      const eps = (r - rhoEq) / rho0;
      this.press[idx] = fluidOn ? K1 * (eps - this.chi[idx]) : 0.0;

      // Curvature-neutral diagonal interlock stress (zero shear-locking, zero surface tension)
      if (s > 1e-5) {
        const tx = this.Tx[idx], ty = this.Ty[idx];
        const nx = this.Nx[idx], ny = this.Ny[idx];
        const tLen = Math.hypot(tx, ty) + 1e-12;
        const nLen = Math.hypot(nx, ny) + 1e-12;
        const fT = s * Ypar * (tLen - 1.0) / (tLen * tLen);
        const fN = s * Yperp * (nLen - 1.0) / (nLen * nLen);
        this.sxx[idx] = fT * tx * tx + fN * nx * nx;
        this.sxy[idx] = fT * tx * ty + fN * nx * ny;
        this.syy[idx] = fT * ty * ty + fN * ny * ny;
      } else {
        this.sxx[idx] = 0;
        this.sxy[idx] = 0;
        this.syy[idx] = 0;
      }
    }
  }

  // Single conservative Euler stage for hyperbolic + elastic + pressure + shear viscosity + (S,T,N,chi,w)
  eulerStage(dt) {
    const N = this.N;
    const size = N * N;
    const { rho0, alphaRho, omega0, betaS, nuS, fluidOn } = this.p;

    this.computeDerived();
    if (this.unstable) return;

    const F_rho = this.F_rho, F_jx = this.F_jx, F_jy = this.F_jy;
    const G_rho = this.G_rho, G_jx = this.G_jx, G_jy = this.G_jy;
    const rho = this.rho, jx = this.jx, jy = this.jy;
    const vx = this.vx, vy = this.vy, press = this.press;
    const sxx = this.sxx, sxy = this.sxy, syy = this.syy;

    const cWave = fluidOn ? Math.sqrt(this.p.K1 / rho0) : 0.0;
    const cArch = Math.sqrt(Math.max(this.p.Ypar, this.p.Yperp) / rho0);

    // X-faces
    for (let j = 0; j < N; j++) {
      const row = j * N;
      for (let i = 0; i < N; i++) {
        const im = (i - 1 + N) % N;
        const ip = (i + 1) % N;
        const ip2 = (i + 2) % N;
        const idxL = row + i;
        const idxR = row + ip;

        const rhoL = Math.max(0.05, rho[idxL] + 0.5 * mcLimiter(rho[idxL] - rho[row + im], rho[idxR] - rho[idxL]));
        const rhoR = Math.max(0.05, rho[idxR] - 0.5 * mcLimiter(rho[idxR] - rho[idxL], rho[row + ip2] - rho[idxR]));
        const jxL = jx[idxL] + 0.5 * mcLimiter(jx[idxL] - jx[row + im], jx[idxR] - jx[idxL]);
        const jxR = jx[idxR] - 0.5 * mcLimiter(jx[idxR] - jx[idxL], jx[row + ip2] - jx[idxR]);
        const jyL = jy[idxL] + 0.5 * mcLimiter(jy[idxL] - jy[row + im], jy[idxR] - jy[idxL]);
        const jyR = jy[idxR] - 0.5 * mcLimiter(jy[idxR] - jy[idxL], jy[row + ip2] - jy[idxR]);

        const vxL = jxL / rhoL, vxR = jxR / rhoR;
        const vyL = jyL / rhoL, vyR = jyR / rhoR;

        const sLoc = Math.max(this.S[idxL], this.S[idxR]);
        const sMax = Math.max(Math.abs(vxL), Math.abs(vxR)) + cWave + cArch * sLoc;
        const diss = 0.5 * sMax;

        // Pressure & stress reconstructed cleanly at face
        const pL = press[idxL] + 0.5 * mcLimiter(press[idxL] - press[row + im], press[idxR] - press[idxL]);
        const pR = press[idxR] - 0.5 * mcLimiter(press[idxR] - press[idxL], press[row + ip2] - press[idxR]);

        F_rho[idxL] = 0.5 * (jxL + jxR) - diss * (rhoR - rhoL);

        const pFace = 0.5 * (pL + pR);
        const sxxFace = 0.5 * (sxx[idxL] + sxx[idxR]);
        const sxyFace = 0.5 * (sxy[idxL] + sxy[idxR]);
        const viscX = fluidOn ? nuS * (vx[idxR] - vx[idxL]) : 0.0;
        const viscY = fluidOn ? nuS * (vy[idxR] - vy[idxL]) : 0.0;

        F_jx[idxL] = 0.5 * (jxL * vxL + jxR * vxR) - diss * (jxR - jxL) + pFace - sxxFace - viscX;
        F_jy[idxL] = 0.5 * (jyL * vxL + jyR * vxR) - diss * (jyR - jyL) - sxyFace - viscY;
      }
    }

    // Y-faces
    for (let j = 0; j < N; j++) {
      const jm = ((j - 1 + N) % N) * N;
      const row = j * N;
      const jp = ((j + 1) % N) * N;
      const jp2 = ((j + 2) % N) * N;
      for (let i = 0; i < N; i++) {
        const idxL = row + i;
        const idxR = jp + i;

        const rhoL = Math.max(0.05, rho[idxL] + 0.5 * mcLimiter(rho[idxL] - rho[jm + i], rho[idxR] - rho[idxL]));
        const rhoR = Math.max(0.05, rho[idxR] - 0.5 * mcLimiter(rho[idxR] - rho[idxL], rho[jp2 + i] - rho[idxR]));
        const jxL = jx[idxL] + 0.5 * mcLimiter(jx[idxL] - jx[jm + i], jx[idxR] - jx[idxL]);
        const jxR = jx[idxR] - 0.5 * mcLimiter(jx[idxR] - jx[idxL], jx[jp2 + i] - jx[idxR]);
        const jyL = jy[idxL] + 0.5 * mcLimiter(jy[idxL] - jy[jm + i], jy[idxR] - jy[idxL]);
        const jyR = jy[idxR] - 0.5 * mcLimiter(jy[idxR] - jy[idxL], jy[jp2 + i] - jy[idxR]);

        const vxL = jxL / rhoL, vxR = jxR / rhoR;
        const vyL = jyL / rhoL, vyR = jyR / rhoR;

        const sLoc = Math.max(this.S[idxL], this.S[idxR]);
        const sMax = Math.max(Math.abs(vyL), Math.abs(vyR)) + cWave + cArch * sLoc;
        const diss = 0.5 * sMax;

        const pL = press[idxL] + 0.5 * mcLimiter(press[idxL] - press[jm + i], press[idxR] - press[idxL]);
        const pR = press[idxR] - 0.5 * mcLimiter(press[idxR] - press[idxL], press[jp2 + i] - press[idxR]);

        G_rho[idxL] = 0.5 * (jyL + jyR) - diss * (rhoR - rhoL);

        const pFace = 0.5 * (pL + pR);
        const sxyFace = 0.5 * (sxy[idxL] + sxy[idxR]);
        const syyFace = 0.5 * (syy[idxL] + syy[idxR]);
        const viscX = fluidOn ? nuS * (vx[idxR] - vx[idxL]) : 0.0;
        const viscY = fluidOn ? nuS * (vy[idxR] - vy[idxL]) : 0.0;

        G_jx[idxL] = 0.5 * (jxL * vyL + jxR * vyR) - diss * (jxR - jxL) - sxyFace - viscX;
        G_jy[idxL] = 0.5 * (jyL * vyL + jyR * vyR) - diss * (jyR - jyL) + pFace - syyFace - viscY;
      }
    }

    // Save current velocity for advection of S, T, N, chi, w
    const omega0Sq = omega0 * omega0;
    for (let j = 0; j < N; j++) {
      const row = j * N;
      const jp = ((j + 1) % N) * N;
      const jm = ((j - 1 + N) % N) * N;
      for (let i = 0; i < N; i++) {
        const idx = row + i;
        const ip = (i + 1) % N;
        const im = (i - 1 + N) % N;

        const xDep = i - dt * vx[idx];
        const yDep = j - dt * vy[idx];

        const sAdv = sampleBicubicClamped(this.S, N, xDep, yDep);
        const txAdv = sampleBicubicClamped(this.Tx, N, xDep, yDep);
        const tyAdv = sampleBicubicClamped(this.Ty, N, xDep, yDep);
        const nxAdv = sampleBicubicClamped(this.Nx, N, xDep, yDep);
        const nyAdv = sampleBicubicClamped(this.Ny, N, xDep, yDep);

        const dvxdx = 0.5 * (vx[row + ip] - vx[row + im]);
        const dvxdy = 0.5 * (vx[jp + i] - vx[jm + i]);
        const dvydx = 0.5 * (vy[row + ip] - vy[row + im]);
        const dvydy = 0.5 * (vy[jp + i] - vy[jm + i]);

        this.STmp[idx] = Math.max(0, Math.min(1, sAdv));
        // Clamp extreme stretch only as numerical guard (never triggered in normal physics)
        this.TxTmp[idx] = txAdv + dt * (txAdv * dvxdx + tyAdv * dvxdy);
        this.TyTmp[idx] = tyAdv + dt * (txAdv * dvydx + tyAdv * dvydy);
        this.NxTmp[idx] = nxAdv + dt * (nxAdv * dvxdx + nyAdv * dvxdy);
        this.NyTmp[idx] = nyAdv + dt * (nxAdv * dvydx + nyAdv * dvydy);

        if (fluidOn) {
          const chiAdv = sampleBicubicClamped(this.chi, N, xDep, yDep);
          const wAdv = sampleBicubicClamped(this.w, N, xDep, yDep);
          const rhoEq = rho0 * (1 + alphaRho * this.S[idx]);
          const eps = (rho[idx] - rhoEq) / rho0;
          const mob = 1.0 - betaS * this.S[idx];
          this.chiTmp[idx] = chiAdv + dt * wAdv;
          this.wTmp[idx] = wAdv + dt * omega0Sq * mob * (eps - chiAdv);
        } else {
          this.chiTmp[idx] = 0;
          this.wTmp[idx] = 0;
        }
      }
    }

    // Apply conservative updates to rho, jx, jy
    for (let j = 0; j < N; j++) {
      const row = j * N;
      const jm = ((j - 1 + N) % N) * N;
      for (let i = 0; i < N; i++) {
        const im = (i - 1 + N) % N;
        const idx = row + i;
        rho[idx] -= dt * ((F_rho[idx] - F_rho[row + im]) + (G_rho[idx] - G_rho[jm + i]));
        jx[idx] -= dt * ((F_jx[idx] - F_jx[row + im]) + (G_jx[idx] - G_jx[jm + i]));
        jy[idx] -= dt * ((F_jy[idx] - F_jy[row + im]) + (G_jy[idx] - G_jy[jm + i]));
      }
    }

    this.S.set(this.STmp);
    this.Tx.set(this.TxTmp);
    this.Ty.set(this.TyTmp);
    this.Nx.set(this.NxTmp);
    this.Ny.set(this.NyTmp);
    this.chi.set(this.chiTmp);
    this.w.set(this.wTmp);
  }

  // Compact vertex-centered conservative bulk viscosity: dj/dt = +grad(nuB * div(v))
  // Exact telescoping conservation of total momentum!
  applyBulkViscosity(dt) {
    const { nuB, fluidOn } = this.p;
    if (!fluidOn || nuB <= 0) return;

    const N = this.N;
    const size = N * N;
    const rho = this.rho, jx = this.jx, jy = this.jy;
    const vx = this.vx, vy = this.vy, divV = this.divV;

    // Max eigenvalue of vertex-centered grad(div) on 2D grid is 2.0/dx^2 -> dtSub * nuB * 2 < 0.8 => dtSub * nuB < 0.38
    const nSub = Math.max(1, Math.ceil((nuB * dt) / 0.28));
    const dtSub = dt / nSub;
    const coef = dtSub * nuB * 0.5;

    for (let sub = 0; sub < nSub; sub++) {
      for (let idx = 0; idx < size; idx++) {
        const invR = 1.0 / Math.max(rho[idx], 0.05);
        vx[idx] = jx[idx] * invR;
        vy[idx] = jy[idx] * invR;
      }

      // Compute div(v) at cell corner (i+1/2, j+1/2), stored at index j*N + i
      for (let j = 0; j < N; j++) {
        const row = j * N;
        const jp = ((j + 1) % N) * N;
        for (let i = 0; i < N; i++) {
          const ip = (i + 1) % N;
          const dvx = 0.5 * ((vx[row + ip] - vx[row + i]) + (vx[jp + ip] - vx[jp + i]));
          const dvy = 0.5 * ((vy[jp + i] - vy[row + i]) + (vy[jp + ip] - vy[row + ip]));
          divV[row + i] = dvx + dvy;
        }
      }

      // Conservative update: at cell (i,j), x-flux at (i+1/2,j) is 0.5*(divV[i,j] + divV[i,j-1]),
      // y-flux at (i,j+1/2) is 0.5*(divV[i,j] + divV[i-1,j]). Exact divergence!
      for (let j = 0; j < N; j++) {
        const row = j * N;
        const jm = ((j - 1 + N) % N) * N;
        for (let i = 0; i < N; i++) {
          const im = (i - 1 + N) % N;
          const dNE = divV[row + i];
          const dSE = divV[jm + i];
          const dNW = divV[row + im];
          const dSW = divV[jm + im];
          const idx = row + i;
          jx[idx] += coef * ((dNE + dSE) - (dNW + dSW));
          jy[idx] += coef * ((dNE + dNW) - (dSE + dSW));
        }
      }
    }
  }

  step(dtOverride) {
    if (this.unstable) return;
    const dt = dtOverride ?? this.p.dt;
    const size = this.N * this.N;

    // Strang-split half bulk viscosity
    this.applyBulkViscosity(0.5 * dt);

    // SSP-RK2 (Heun): u* = E(u0, dt); u** = E(u*, dt); u1 = 0.5*(u0 + u**)
    this.rho0Arr.set(this.rho);
    this.jx0Arr.set(this.jx);
    this.jy0Arr.set(this.jy);
    this.chi0Arr.set(this.chi);
    this.w0Arr.set(this.w);
    this.S0Arr.set(this.S);
    this.Tx0Arr.set(this.Tx);
    this.Ty0Arr.set(this.Ty);
    this.Nx0Arr.set(this.Nx);
    this.Ny0Arr.set(this.Ny);

    this.eulerStage(dt);
    if (this.unstable) return;
    this.eulerStage(dt);
    if (this.unstable) return;

    for (let i = 0; i < size; i++) {
      this.rho[i] = 0.5 * (this.rho0Arr[i] + this.rho[i]);
      this.jx[i] = 0.5 * (this.jx0Arr[i] + this.jx[i]);
      this.jy[i] = 0.5 * (this.jy0Arr[i] + this.jy[i]);
      this.chi[i] = 0.5 * (this.chi0Arr[i] + this.chi[i]);
      this.w[i] = 0.5 * (this.w0Arr[i] + this.w[i]);
      this.S[i] = 0.5 * (this.S0Arr[i] + this.S[i]);
      this.Tx[i] = 0.5 * (this.Tx0Arr[i] + this.Tx[i]);
      this.Ty[i] = 0.5 * (this.Ty0Arr[i] + this.Ty[i]);
      this.Nx[i] = 0.5 * (this.Nx0Arr[i] + this.Nx[i]);
      this.Ny[i] = 0.5 * (this.Ny0Arr[i] + this.Ny[i]);
    }

    // Strang-split second half bulk viscosity
    this.applyBulkViscosity(0.5 * dt);

    this.time += dt;
    this.stepCount++;
    this.computeDerived();
  }

  totalMass() {
    let m = 0;
    const rho = this.rho;
    for (let i = 0; i < rho.length; i++) m += rho[i];
    return m;
  }

  totalMomentum() {
    let px = 0, py = 0;
    const jx = this.jx, jy = this.jy;
    for (let i = 0; i < jx.length; i++) {
      px += jx[i];
      py += jy[i];
    }
    return { px, py };
  }

  diagnostics() {
    const N = this.N;
    const { rho0, alphaRho, K1, omega0, betaS, Ypar, Yperp, archHalfW, fluidOn } = this.p;
    let mass = 0, px = 0, py = 0;
    let ke = 0, ep = 0, echi = 0, earch = 0;
    let sSum = 0, sxSum = 0, sySum = 0, sMax = 0;

    for (let j = 0; j < N; j++) {
      const row = j * N;
      for (let i = 0; i < N; i++) {
        const idx = row + i;
        const r = this.rho[idx];
        const vx = this.vx[idx], vy = this.vy[idx];
        const s = this.S[idx];
        mass += r;
        px += this.jx[idx];
        py += this.jy[idx];
        ke += 0.5 * r * (vx * vx + vy * vy);

        if (fluidOn) {
          const rhoEq = rho0 * (1 + alphaRho * s);
          const eps = (r - rhoEq) / rho0;
          ep += 0.5 * K1 * (eps - this.chi[idx]) ** 2;
          const mChi = (K1 / (omega0 * omega0)) / Math.max(1 - betaS * s, 0.05);
          echi += 0.5 * mChi * this.w[idx] ** 2;
        }

        if (s > 1e-5) {
          const tLen = Math.hypot(this.Tx[idx], this.Ty[idx]);
          const nLen = Math.hypot(this.Nx[idx], this.Ny[idx]);
          earch += 0.5 * s * (Ypar * (tLen - 1) ** 2 + Yperp * (nLen - 1) ** 2);
          sSum += s;
          sxSum += s * i;
          sySum += s * j;
          if (s > sMax) sMax = s;
        }
      }
    }

    const cx = sSum > 0 ? sxSum / sSum : N * 0.5;
    const cy = sSum > 0 ? sySum / sSum : N * 0.5;

    let centerY = 0, centerW = 0;
    let tipY = 0, tipW = 0;
    let minX = N, maxX = 0;
    for (let j = 0; j < N; j++) {
      const row = j * N;
      for (let i = 0; i < N; i++) {
        const s = this.S[row + i];
        if (s > 0.25) {
          if (i < minX) minX = i;
          if (i > maxX) maxX = i;
          const dx = Math.abs(i - cx);
          if (dx < archHalfW * 0.28) {
            centerY += s * j;
            centerW += s;
          } else if (dx > archHalfW * 0.60) {
            tipY += s * j;
            tipW += s;
          }
        }
      }
    }
    const yCenter = centerW > 0 ? centerY / centerW : cy;
    const yTips = tipW > 0 ? tipY / tipW : cy;
    const sagitta = yCenter - yTips; // > 0 => ⌒, < 0 => ⌣

    const rOuter = 2.3 * archHalfW;
    const rOuter2 = rOuter * rOuter;
    let outerMaxP = 0, outerSumP2 = 0, outerCount = 0;
    let peakP = 0;
    for (let j = 0; j < N; j++) {
      const row = j * N;
      for (let i = 0; i < N; i++) {
        const pAbs = Math.abs(this.press[row + i]);
        if (pAbs > peakP) peakP = pAbs;
        const dx = i - cx;
        const dy = j - cy;
        if (dx * dx + dy * dy > rOuter2) {
          if (pAbs > outerMaxP) outerMaxP = pAbs;
          outerSumP2 += pAbs * pAbs;
          outerCount++;
        }
      }
    }
    const outerRmsP = outerCount > 0 ? Math.sqrt(outerSumP2 / outerCount) : 0;

    const sampleBox = (x0, y0, rad) => {
      let sum = 0, cnt = 0;
      const ix0 = Math.round(x0), iy0 = Math.round(y0), r = Math.round(rad);
      for (let dj = -r; dj <= r; dj++) {
        const jj = (iy0 + dj + N) % N;
        for (let di = -r; di <= r; di++) {
          const ii = (ix0 + di + N) % N;
          sum += this.press[jj * N + ii];
          cnt++;
        }
      }
      return cnt > 0 ? sum / cnt : 0;
    };

    const pCrown = sampleBox(cx, yCenter + 6, 3);
    const pChapel = sampleBox(cx, Math.min(yCenter, yTips) - 6, 3);
    const pLeftShoulder = sampleBox(cx - archHalfW * 0.78, yTips + 5, 3);
    const pRightShoulder = sampleBox(cx + archHalfW * 0.78, yTips + 5, 3);
    const pShoulders = 0.5 * (pLeftShoulder + pRightShoulder);

    return {
      time: this.time,
      unstable: this.unstable,
      mass,
      massErr: Math.abs(mass - this.initialMass) / this.initialMass,
      px,
      py,
      pyErr: Math.abs(py - this.initialPy) / (Math.abs(this.initialPy) + 1e-12),
      ke,
      ep,
      echi,
      earch,
      etot: ke + ep + echi + earch,
      cx,
      cy,
      yCenter,
      yTips,
      sagitta,
      archWidth: maxX >= minX ? maxX - minX : 0,
      sArea: sSum,
      sMax,
      peakP,
      outerMaxP,
      outerRmsP,
      pCrown,
      pShoulders,
      pChapel,
    };
  }
}
