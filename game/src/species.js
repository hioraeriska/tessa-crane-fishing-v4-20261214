// Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry.
// TESSA'S CRANE — the harbor's fish, priced by the market board.

export const LANES = [
  { id: "shallows", label: "SHALLOWS", y: 512, depth: 4 },
  { id: "current", label: "THE CURRENT", y: 600, depth: 11 },
  { id: "deep", label: "DEEP WATER", y: 692, depth: 22 },
];

export const SPECIES = [
  { id: "sardine", name: "Silver Sardine", lane: 0, size: 0.55, weight: [0.2, 0.6], value: 18, fight: 0.5, speed: 1.5, body: "#b9d6dd", belly: "#f4ecd8", fin: "#5f8b99", pattern: "stripe", note: "Ferry crews buy them by the bucket." },
  { id: "mackerel", name: "Ledger Mackerel", lane: 0, size: 0.8, weight: [0.7, 1.6], value: 34, fight: 0.8, speed: 1.8, body: "#3e7d8c", belly: "#e8e0c8", fin: "#274b57", pattern: "bars", note: "Stripes like ruled account lines." },
  { id: "bream", name: "Market Bream", lane: 1, size: 0.95, weight: [1.2, 2.8], value: 52, fight: 1.0, speed: 1.1, body: "#d9a441", belly: "#f7e3ae", fin: "#a86f24", pattern: "scales", note: "The chalkboard price never moves." },
  { id: "bass", name: "Breakwater Bass", lane: 1, size: 1.15, weight: [2.0, 4.6], value: 86, fight: 1.35, speed: 1.3, body: "#4d6b4f", belly: "#dfe3c2", fin: "#2f4633", pattern: "stripe", note: "Lives under the third piling." },
  { id: "eel", name: "Cable Eel", lane: 1, size: 1.25, weight: [1.6, 3.4], value: 110, fight: 1.5, speed: 1.0, body: "#5a4a72", belly: "#b9a8cc", fin: "#382c4a", pattern: "eel", note: "It hums against the crane cable." },
  { id: "tuna", name: "Ferry Tuna", lane: 2, size: 1.5, weight: [6, 14], value: 190, fight: 1.9, speed: 1.6, body: "#2e5f7a", belly: "#eef0e2", fin: "#d96f32", pattern: "finlets", note: "Races the 6:14 ferry every morning." },
  { id: "sturgeon", name: "Harbor Sturgeon", lane: 2, size: 1.7, weight: [9, 22], value: 280, fight: 2.2, speed: 0.8, body: "#6d6a5e", belly: "#d8d2ba", fin: "#454238", pattern: "plates", note: "Older than the crane. Older than Tessa." },
  { id: "brassback", name: "OLD BRASSBACK", lane: 2, size: 2.3, weight: [28, 41], value: 650, fight: 3.0, speed: 0.65, body: "#b57a28", belly: "#f2d492", fin: "#7a4d14", pattern: "plates", note: "The legend on the market chalkboard.", legend: true },
];

export const UPGRADES = [
  { id: "line", name: "Braided Crane Line", desc: "Tension limit +18 per level", base: 90, max: 4 },
  { id: "reel", name: "Two-Speed Reel Drum", desc: "Reel-in progress +22% per level", base: 110, max: 4 },
  { id: "lure", name: "Brass Harbor Lure", desc: "Bite radius +26% per level", base: 80, max: 4 },
  { id: "trolley", name: "Oiled Trolley Rail", desc: "Crane travel +24% per level", base: 70, max: 4 },
];

export function makeRng(seed) {
  let s = seed >>> 0 || 1;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function pickSpecies(rng, lane, luck) {
  const pool = SPECIES.filter((sp) => sp.lane === lane);
  const weights = pool.map((sp) => {
    if (sp.legend) return 0.6 + luck * 0.8;
    return 10 / (1 + sp.value / 90);
  });
  let roll = rng() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return pool[i];
  }
  return pool[0];
}

export function rollWeight(rng, species) {
  const [lo, hi] = species.weight;
  return Math.round((lo + (hi - lo) * Math.pow(rng(), 1.4)) * 10) / 10;
}

export function priceFor(species, weightKg, clean) {
  const sizeBonus = 1 + Math.max(0, weightKg / species.weight[1] - 0.55);
  return Math.round(species.value * sizeBonus * (clean ? 1.25 : 1));
}
