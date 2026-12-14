// Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry.
// HUD, catch card, market shop and the weighed-in log.

import { INK, CREAM, YELLOW, CORAL, TEAL, roundRect, drawFish } from "./art.js";
import { UPGRADES } from "./species.js";
import { QUOTA_COINS, QUOTA_FISH, gradeShift } from "./world.js";

export function text(ctx, str, x, y, size, color, align, weight) {
  ctx.fillStyle = color || INK;
  ctx.font = (weight || "bold") + " " + size + "px Georgia, 'Times New Roman', serif";
  ctx.textAlign = align || "left";
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

export function panel(ctx, x, y, w, h, fill) {
  ctx.fillStyle = "rgba(23,50,59,.28)";
  roundRect(ctx, x + 8, y + 10, w, h, 18); ctx.fill();
  ctx.fillStyle = fill || CREAM;
  roundRect(ctx, x, y, w, h, 18); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
}

export function drawHud(ctx, state) {
  // top-left: the shift board
  panel(ctx, 22, 18, 392, 104);
  text(ctx, "TESSA'S CRANE", 44, 46, 30, INK);
  text(ctx, "Fish the harbor before the 6:14 ferry", 44, 78, 18, "#5d4a2a", "left", "normal");
  const mins = Math.floor(state.timeLeft / 60);
  const secs = Math.floor(state.timeLeft % 60);
  const clock = mins + ":" + String(secs).padStart(2, "0");
  ctx.fillStyle = state.timeLeft < 30 ? CORAL : TEAL;
  roundRect(ctx, 322, 32, 76, 42, 10); ctx.fill();
  text(ctx, clock, 360, 54, 25, "#fff", "center");
  text(ctx, "TO FERRY", 360, 92, 13, "#5d4a2a", "center");
  // top-center: quota bars
  panel(ctx, 432, 18, 416, 104);
  text(ctx, "SHIFT QUOTA", 640, 42, 20, INK, "center");
  bar(ctx, 456, 58, 368, 20, state.coins / QUOTA_COINS, YELLOW);
  text(ctx, state.coins + " / " + QUOTA_COINS + " coins", 640, 68, 17, INK, "center");
  bar(ctx, 456, 86, 368, 20, state.catches / QUOTA_FISH, TEAL);
  text(ctx, state.catches + " / " + QUOTA_FISH + " fish weighed in", 640, 96, 17, "#fff", "center");
  // top-right: combo + keys
  panel(ctx, 866, 18, 392, 104);
  text(ctx, state.combo > 1 ? "CLEAN CATCH x" + state.combo : "CLEAN CATCH = +25%", 1062, 46, 24, state.combo > 1 ? CORAL : INK, "center");
  text(ctx, "A/D crane · SPACE drop & reel · B market", 1062, 80, 17, "#5d4a2a", "center", "normal");
  text(ctx, "Mouse aims · hold to reel · P pause · M mute", 1062, 102, 15, "#5d4a2a", "center", "normal");
  if (state.t < state.messageUntil) {
    ctx.fillStyle = "rgba(23,50,59,.88)";
    roundRect(ctx, 340, 742, 600, 42, 21); ctx.fill();
    text(ctx, state.message, 640, 764, 20, CREAM, "center");
  }
}

function bar(ctx, x, y, w, h, frac, color) {
  ctx.fillStyle = "rgba(23,50,59,.18)";
  roundRect(ctx, x, y, w, h, h / 2); ctx.fill();
  ctx.fillStyle = color;
  const fw = Math.max(h, Math.min(1, frac) * w);
  roundRect(ctx, x, y, fw, h, h / 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
  roundRect(ctx, x, y, w, h, h / 2); ctx.stroke();
}

export function drawTension(ctx, state) {
  if (!state.hooked) return;
  const x = 270, y = 172, w = 340, h = 30;
  panel(ctx, x - 16, y - 34, w + 32, 92);
  text(ctx, "LINE TENSION — keep it in the green", x + w / 2, y - 14, 17, INK, "center");
  ctx.fillStyle = "#d8cfb4"; roundRect(ctx, x, y, w, h, 15); ctx.fill();
  ctx.fillStyle = "#58a05c";
  const limit = 100 + state.upgrades.line * 18;
  const gx = x + w * (34 / limit), gw = w * (46 / limit);
  ctx.fillRect(gx, y, gw, h);
  ctx.fillStyle = CORAL; ctx.fillRect(x + w * (88 / limit), y, w * (12 / limit), h);
  const frac = Math.min(1, state.tension / limit);
  ctx.fillStyle = state.tension > 88 ? CORAL : INK;
  roundRect(ctx, x, y, Math.max(h, frac * w), h, 15); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; roundRect(ctx, x, y, w, h, 15); ctx.stroke();
  text(ctx, state.hooked.fish.species.name + "  ·  " + Math.round(state.reelProgress * 100) + "% to the crane", x + w / 2, y + 48, 18, INK, "center");
}

export function drawCover(ctx, state) {
  // poster title block, left
  ctx.fillStyle = "rgba(255,243,214,.94)";
  roundRect(ctx, 68, 128, 560, 330, 22); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  text(ctx, "TESSA'S CRANE", 348, 196, 58, INK, "center");
  text(ctx, "FISH THE HARBOR SHIFT", 348, 248, 30, CORAL, "center");
  text(ctx, "Tessa Vale turned the harbor crane into the", 348, 296, 21, "#43351f", "center", "normal");
  text(ctx, "biggest fishing rod on the coast. Land 12 fish", 348, 324, 21, "#43351f", "center", "normal");
  text(ctx, "worth 900 coins before the 6:14 ferry sails —", 348, 352, 21, "#43351f", "center", "normal");
  text(ctx, "and mind Old Brassback in the deep water.", 348, 380, 21, "#43351f", "center", "normal");
  ctx.fillStyle = CORAL; roundRect(ctx, 188, 398, 320, 48, 24); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, "CLICK OR SPACE TO START", 348, 423, 21, "#fff", "center");
  // legend badge
  ctx.save();
  ctx.translate(1120, 168); ctx.rotate(0.12);
  ctx.fillStyle = YELLOW; ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, "OLD", 0, -30, 22, INK, "center");
  text(ctx, "BRASSBACK", 0, -4, 22, INK, "center");
  text(ctx, "650 coins", 0, 24, 19, CORAL, "center");
  text(ctx, "in the deep", 0, 46, 15, INK, "center", "normal");
  ctx.restore();
}

export function drawCatchCard(ctx, state) {
  const c = state.lastCatch;
  if (!c) return;
  ctx.fillStyle = "rgba(11,40,48,.45)"; ctx.fillRect(0, 0, 1280, 800);
  panel(ctx, 300, 150, 680, 470);
  text(ctx, c.legend ? "THE LEGEND, LANDED!" : "WEIGHED IN!", 640, 205, 44, c.legend ? CORAL : INK, "center");
  text(ctx, "Catch No. " + c.n + " of the shift", 640, 244, 21, "#5d4a2a", "center", "normal");
  drawFish(ctx, { species: c.species, x: 640, y: 350, dir: 1, phase: 1, scale: 2.35, tilt: -0.06 }, state.t);
  text(ctx, c.name, 640, 452, 40, INK, "center");
  text(ctx, c.weight.toFixed(1) + " kg   ·   " + c.value + " coins" + (c.clean ? "   ·   CLEAN CATCH +25%" : ""), 640, 496, 26, TEAL, "center");
  text(ctx, c.note, 640, 532, 20, "#43351f", "center", "normal");
  text(ctx, state.catches + " fish · " + state.coins + " coins so far — SPACE to keep fishing", 640, 578, 20, INK, "center");
}

export function drawShop(ctx, state) {
  ctx.fillStyle = "rgba(11,40,48,.5)"; ctx.fillRect(0, 0, 1280, 800);
  panel(ctx, 120, 92, 1040, 616);
  text(ctx, "TESSA'S MARKET — SHOP & LOG", 640, 140, 40, INK, "center");
  text(ctx, state.coins + " coins in the till · " + state.catches + " fish weighed · press 1–4 to buy · B to return", 640, 178, 20, "#5d4a2a", "center", "normal");
  // upgrades, left
  UPGRADES.forEach((up, i) => {
    const y = 214 + i * 104;
    const lvl = state.upgrades[up.id];
    const cost = Math.round(up.base * Math.pow(1.65, lvl));
    ctx.fillStyle = lvl >= up.max ? "#e5dcc0" : "#fffaf0";
    roundRect(ctx, 156, y, 520, 90, 14); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = CORAL; ctx.beginPath(); ctx.arc(196, y + 45, 24, 0, Math.PI * 2); ctx.fill();
    text(ctx, String(i + 1), 196, y + 46, 26, "#fff", "center");
    text(ctx, up.name, 238, y + 28, 24, INK);
    text(ctx, up.desc, 238, y + 56, 17, "#5d4a2a", "left", "normal");
    for (let p = 0; p < up.max; p++) {
      ctx.fillStyle = p < lvl ? TEAL : "rgba(23,50,59,.18)";
      ctx.beginPath(); ctx.arc(560 + p * 28, y + 30, 10, 0, Math.PI * 2); ctx.fill();
    }
    text(ctx, lvl >= up.max ? "MAXED" : cost + " coins", 640, y + 64, 21, state.coins >= cost ? TEAL : CORAL, "right");
  });
  // log, right
  ctx.fillStyle = "#20362e"; roundRect(ctx, 712, 214, 412, 416, 14); ctx.fill();
  ctx.strokeStyle = "#c9a15a"; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, "THE DAY'S LOG", 918, 246, 26, CREAM, "center");
  if (!state.log.length) {
    text(ctx, "No fish yet. The chalk is waiting.", 918, 300, 19, "#cfe3d8", "center", "normal");
  }
  state.log.slice(0, 8).forEach((e, i) => {
    const y = 288 + i * 38;
    text(ctx, "#" + e.n + " " + e.name, 736, y, 19, e.legend ? "#ffd166" : CREAM);
    text(ctx, e.weight.toFixed(1) + "kg · " + e.value + "c" + (e.clean ? " ★" : ""), 1100, y, 19, "#cfe3d8", "right");
  });
  const total = state.log.reduce((a, e) => a + e.value, 0);
  text(ctx, "What the day was worth: " + total + " coins", 918, 600, 21, "#ffd166", "center");
}

export function drawEnd(ctx, state) {
  ctx.fillStyle = "rgba(11,40,48,.5)"; ctx.fillRect(0, 0, 1280, 800);
  panel(ctx, 260, 140, 760, 500);
  text(ctx, "THE 6:14 FERRY SAILS", 640, 205, 42, INK, "center");
  text(ctx, gradeShift(state), 640, 256, 34, state.won ? TEAL : CORAL, "center");
  text(ctx, state.catches + " fish weighed in · " + state.coins + " coins earned", 640, 312, 27, INK, "center");
  text(ctx, "Best clean-catch streak: x" + state.bestCombo, 640, 352, 21, "#5d4a2a", "center", "normal");
  const best = state.log.slice().sort((a, b) => b.value - a.value)[0];
  if (best) text(ctx, "Catch of the day: " + best.name + ", " + best.weight.toFixed(1) + " kg, " + best.value + " coins", 640, 396, 21, "#43351f", "center", "normal");
  state.log.slice(0, 5).forEach((e, i) => {
    text(ctx, "#" + e.n + " " + e.name + " — " + e.value + " coins", 640, 448 + i * 32, 19, INK, "center", "normal");
  });
  ctx.fillStyle = CORAL; roundRect(ctx, 470, 560, 340, 50, 25); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, "SPACE — NEXT SHIFT", 640, 586, 22, "#fff", "center");
}
