import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MSVASolver } from './msva-solver.js';
import { renderFrameRGBA, composeStripPNG } from './png-util.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'output');
fs.mkdirSync(OUT_DIR, { recursive: true });

function runCase(label, params, totalSteps, snapSteps, pScale, initMode = 'default') {
  const tStart = Date.now();
  const sim = new MSVASolver(params);
  if (initMode === 'uniform_v0') {
    for (let idx = 0; idx < sim.N * sim.N; idx++) {
      sim.jx[idx] = 0;
      sim.jy[idx] = sim.rho[idx] * sim.p.v0;
    }
    sim.computeDerived();
    const m = sim.totalMomentum();
    sim.initialPx = m.px;
    sim.initialPy = m.py;
  }

  const d0 = sim.diagnostics();
  const snaps = [];
  const snapSet = new Set(snapSteps);
  const history = [d0];

  if (snapSet.has(0)) {
    snaps.push(renderFrameRGBA(sim.N, sim.press, sim.S, pScale));
  }

  let minSag = d0.sagitta;
  let maxOuterP = 0;
  let maxPeakP = 0;
  let bestQuadScore = -Infinity;
  let bestQuadDiag = null;

  for (let step = 1; step <= totalSteps; step++) {
    sim.step();
    if (sim.unstable) {
      console.log(`  [ABORT] ${label} went unstable at step=${step}, t=${sim.time.toFixed(3)}`);
      break;
    }
    if (step % 15 === 0 || snapSet.has(step)) {
      const d = sim.diagnostics();
      history.push(d);
      if (d.sagitta < minSag) minSag = d.sagitta;
      if (d.outerMaxP > maxOuterP) maxOuterP = d.outerMaxP;
      if (d.peakP > maxPeakP) maxPeakP = d.peakP;
      if (d.pCrown > 0 && d.pChapel > 0 && d.pShoulders < 0) {
        const qScore = Math.min(d.pCrown, d.pChapel, -d.pShoulders);
        if (qScore > bestQuadScore) {
          bestQuadScore = qScore;
          bestQuadDiag = d;
        }
      }
    }
    if (snapSet.has(step)) {
      snaps.push(renderFrameRGBA(sim.N, sim.press, sim.S, pScale));
    }
  }

  const dEnd = sim.diagnostics();
  const elapsed = ((Date.now() - tStart) / 1000).toFixed(2);
  console.log(`\n=== ${label} (${elapsed}s) ===`);
  console.log(`  Conservation: massErr=${dEnd.massErr.toExponential(2)}, pyErr=${dEnd.pyErr.toExponential(2)}`);
  console.log(`  Energy: E0=${d0.etot.toFixed(2)} -> Eend=${dEnd.etot.toFixed(2)} (KE=${dEnd.ke.toFixed(2)}, Ep=${dEnd.ep.toFixed(2)}, Echi=${dEnd.echi.toFixed(2)}, Earch=${dEnd.earch.toFixed(2)})`);
  console.log(`  Arch: sagitta0=${d0.sagitta.toFixed(2)} -> minSag=${minSag.toFixed(2)} -> endSag=${dEnd.sagitta.toFixed(2)} | adv=${(dEnd.yCenter - d0.yCenter).toFixed(2)}`);
  console.log(`  Outer sea (r > 2.3L): max|p|=${maxOuterP.toFixed(4)} (${(100 * maxOuterP / pScale).toFixed(1)}% of scale ${pScale}), peak|p|=${maxPeakP.toFixed(4)}`);
  if (bestQuadDiag) {
    console.log(`  t2 Quadrupole peak at t=${bestQuadDiag.time.toFixed(2)}: crown=${bestQuadDiag.pCrown.toFixed(4)}, shld=${bestQuadDiag.pShoulders.toFixed(4)}, chap=${bestQuadDiag.pChapel.toFixed(4)}`);
  } else {
    console.log(`  t2 Quadrupole: NOT FOUND`);
  }

  if (snaps.length > 0) {
    const outPath = path.join(OUT_DIR, `${label}.png`);
    fs.writeFileSync(outPath, composeStripPNG(snaps, sim.N));
    console.log(`  Saved strip: ${outPath}`);
  }
}

const snaps = [0, 150, 350, 600, 900];
const total = 900;
const fixedPScale = 0.20;

runCase('0a_fluid_off_static', { fluidOn: false, v0: 0.0, dt: 0.04 }, total, snaps, fixedPScale);
runCase('0b_fluid_off_uniform_translate', { fluidOn: false, v0: 0.5, dt: 0.04 }, total, snaps, fixedPScale, 'uniform_v0');
runCase('1a_msva_nuB0_control', { fluidOn: true, K1: 2.0, omega0: 0.25, nuB: 0.0, nuS: 0.015, v0: 0.70, dt: 0.04 }, total, snaps, fixedPScale);
runCase('1c_msva_nuB24_flatband30', { fluidOn: true, K1: 2.0, omega0: 0.25, nuB: 24.0, nuS: 0.015, v0: 0.70, dt: 0.04 }, total, snaps, fixedPScale);
runCase('1d_msva_nuB40_flatband50', { fluidOn: true, K1: 2.0, omega0: 0.25, nuB: 40.0, nuS: 0.015, v0: 0.70, dt: 0.04 }, total, snaps, fixedPScale);
