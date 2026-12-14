// Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry.
// The harbor shift: one crane, three lanes, a ferry that will not wait.

import { LANES, SPECIES, makeRng, pickSpecies, rollWeight, priceFor } from "./species.js";

export const SHIFT_SECONDS = 210;
export const QUOTA_COINS = 900;
export const QUOTA_FISH = 12;

export function newShift(seed) {
  const rng = makeRng(seed || 614);
  return {
    rng,
    mode: "cover", // cover | play | catch | shop | end
    paused: false,
    frozen: false,
    t: 0,
    timeLeft: SHIFT_SECONDS,
    trolleyX: 620,
    hook: { x: 620, y: 430, state: "ready", depthLane: 1 },
    tension: 0,
    strainTime: 0,
    slackTime: 0,
    hooked: null,
    reelProgress: 0,
    struggle: 0,
    coins: 0,
    catches: 0,
    combo: 0,
    bestCombo: 0,
    log: [],
    lastCatch: null,
    message: "Move the crane. Drop the lure where the fish are.",
    messageUntil: 0,
    upgrades: { line: 0, reel: 0, lure: 0, trolley: 0 },
    school: spawnSchool(rng),
    splashes: [],
    won: false,
    brassbackSeen: false,
  };
}

export function spawnSchool(rng) {
  const school = [];
  let legends = 0;
  for (let lane = 0; lane < 3; lane++) {
    const count = lane === 2 ? 4 : 5;
    for (let i = 0; i < count; i++) {
      const fish = makeFish(rng, lane, 140 + rng() * 980);
      if (fish.species.legend && ++legends > 1) fish.species = speciesById("sturgeon");
      school.push(fish);
    }
  }
  return school;
}

export function makeFish(rng, lane, x) {
  const species = pickSpecies(rng, lane, 0.4);
  const dir = rng() > 0.5 ? 1 : -1;
  return {
    species,
    lane,
    x: x === undefined ? (dir > 0 ? -90 : 1370) : x,
    y: LANES[lane].y + (rng() - 0.5) * 34,
    baseY: LANES[lane].y + (rng() - 0.5) * 34,
    dir,
    speed: species.speed * (26 + rng() * 22),
    phase: rng() * Math.PI * 2,
    scale: 0.92 + rng() * 0.22,
    tilt: 0,
    weight: rollWeight(rng, species),
  };
}

export function updateSchool(state, dt) {
  const current = Math.sin(state.t * 0.35) * 14; // the tide pushes the middle lane
  for (const fish of state.school) {
    if (state.hooked && fish === state.hooked.fish) continue;
    const drift = fish.lane === 1 ? current : current * 0.3;
    fish.x += (fish.dir * fish.speed + drift) * dt;
    fish.y = fish.baseY + Math.sin(state.t * 1.6 + fish.phase) * 9;
    if (fish.x < -150) { fish.x = 1430; fish.dir = -1; }
    if (fish.x > 1430) { fish.x = -150; fish.dir = 1; }
    if (fish.species.legend) state.brassbackSeen = true;
  }
}

export function nearestBite(state) {
  const radius = 62 * (1 + state.upgrades.lure * 0.26);
  let best = null, bestDist = 1e9;
  for (const fish of state.school) {
    const mouthX = fish.x + fish.dir * 40 * fish.species.size;
    const dx = mouthX - state.hook.x;
    const dy = fish.y - state.hook.y;
    const dist = Math.hypot(dx, dy);
    if (dist < radius && dist < bestDist) { best = fish; bestDist = dist; }
  }
  return best;
}

export function landCatch(state, clean) {
  const fish = state.hooked.fish;
  const value = priceFor(fish.species, fish.weight, clean);
  state.coins += value;
  state.catches += 1;
  state.combo = clean ? state.combo + 1 : 0;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const entry = {
    n: state.catches,
    name: fish.species.name,
    weight: fish.weight,
    value,
    clean,
    note: fish.species.note,
    legend: !!fish.species.legend,
  };
  state.log.unshift(entry);
  state.lastCatch = { ...entry, species: fish.species };
  // the lane refills; the harbor always sends another
  const idx = state.school.indexOf(fish);
  if (idx >= 0) state.school[idx] = makeFish(state.rng, fish.lane);
  state.hooked = null;
  state.hook.state = "ready";
  state.hook.y = 430;
  state.tension = 0;
  state.reelProgress = 0;
  return entry;
}

export function quotaMet(state) {
  return state.coins >= QUOTA_COINS && state.catches >= QUOTA_FISH;
}

export function gradeShift(state) {
  if (state.log.some((e) => e.legend) && quotaMet(state)) return "LEGEND OF THE HARBOR";
  if (quotaMet(state)) return "FERRY CAUGHT — SHIFT SAVED";
  if (state.coins >= QUOTA_COINS * 0.7) return "SO CLOSE THE FERRY WAVED";
  if (state.catches >= 6) return "A RESPECTABLE MORNING";
  return "THE FISH KEPT THE HARBOR";
}

export function speciesById(id) {
  return SPECIES.find((sp) => sp.id === id);
}
