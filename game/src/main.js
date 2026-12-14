// Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry.
// TESSA'S CRANE — main loop, crane controls, the fight on the line.

import { drawSky, drawWater, drawFerry, drawMarket, drawCrane, drawFish, drawLineAndHook, drawSplash, INK, CREAM } from "./art.js";
import { LANES, UPGRADES } from "./species.js";
import { newShift, updateSchool, nearestBite, landCatch, quotaMet, speciesById } from "./world.js";
import { drawHud, drawTension, drawCover, drawCatchCard, drawShop, drawEnd, text } from "./ui.js";
import { HarborAudio } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const audio = new HarborAudio();
const params = new URLSearchParams(location.search);
const scene = params.get("scene");

let state = newShift(614);
const keys = new Set();
let mouseDown = false;
let reelHeld = false;
let lastGull = 0;
let clickTimer = 0;

function say(msg, secs) {
  state.message = msg;
  state.messageUntil = state.t + (secs || 3.2);
}

function startShift() {
  const keepMuted = audio.muted;
  state = newShift((Date.now() % 100000) + 614);
  audio.muted = keepMuted;
  state.mode = "play";
  say("Drop the lure in a lane. The current pushes fish sideways.");
  audio.bell();
}

function dropOrStop() {
  if (state.mode !== "play" || state.hooked) return;
  if (state.hook.state === "ready") {
    state.hook.state = "sinking";
    audio.cast();
    say("Lure away! SPACE again to hold it in a lane.");
  } else if (state.hook.state === "sinking") {
    state.hook.state = "waiting";
    audio.splash();
    say("Waiting… W/S trims the depth. Watch for the bite!");
  } else if (state.hook.state === "waiting") {
    state.hook.state = "ready";
    state.hook.y = 430;
    say("Reeled the lure back. Pick a better lane.");
  }
}

function hookFish(fish) {
  state.hooked = { fish, clean: true, burst: state.rng() * 6 };
  state.hook.state = "hooked";
  state.tension = 42;
  state.reelProgress = 0;
  state.strainTime = 0;
  state.slackTime = 0;
  audio.bite();
  say(fish.species.legend ? "OLD BRASSBACK! Ease off when he surges!" : "Fish on! Hold SPACE to reel, release to ease the line.", 4);
}

function loseFish(reason) {
  const name = state.hooked ? state.hooked.fish.species.name : "fish";
  state.hooked = null;
  state.hook.state = "ready";
  state.hook.y = 430;
  state.tension = 0;
  state.combo = 0;
  audio.snap();
  say(reason === "snap" ? "The line snapped — the " + name + " keeps the harbor." : "Slack line — the " + name + " shook the lure free.", 4);
}

function finishCatch() {
  const clean = state.hooked.clean;
  const entry = landCatch(state, clean);
  audio.coin();
  state.splashes.push({ x: state.hook.x, y: 458, until: state.t + 0.9, big: true });
  if (quotaMet(state)) {
    state.won = true;
    state.mode = "end";
    audio.win();
  } else {
    state.mode = "catch";
  }
  return entry;
}

function buy(index) {
  const up = UPGRADES[index];
  if (!up) return;
  const lvl = state.upgrades[up.id];
  if (lvl >= up.max) { say(up.name + " is already maxed."); return; }
  const cost = Math.round(up.base * Math.pow(1.65, lvl));
  if (state.coins < cost) { say("Not enough coins for " + up.name + " yet."); audio.snap(); return; }
  state.coins -= cost;
  state.upgrades[up.id] += 1;
  audio.coin();
  say(up.name + " upgraded to level " + state.upgrades[up.id] + ".");
}

function update(dt) {
  state.t += dt;
  if (state.frozen) return;
  updateSchool(state, dt);
  state.splashes = state.splashes.filter((s) => s.until > state.t);
  if (state.t - lastGull > 9 && state.mode === "play") { lastGull = state.t; audio.gull(); }
  if (state.mode !== "play" || state.paused) return;

  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.won = quotaMet(state);
    state.mode = "end";
    if (state.won) audio.win(); else audio.lose();
    return;
  }

  const travel = 340 * (1 + state.upgrades.trolley * 0.24);
  if (keys.has("a") || keys.has("arrowleft")) state.trolleyX -= travel * dt;
  if (keys.has("d") || keys.has("arrowright")) state.trolleyX += travel * dt;
  state.trolleyX = Math.max(300, Math.min(990, state.trolleyX));
  if (!state.hooked) state.hook.x += (state.trolleyX - state.hook.x) * Math.min(1, dt * 7);

  const hook = state.hook;
  if (hook.state === "sinking") {
    hook.y += 150 * dt;
    if (hook.y >= 730) { hook.y = 730; hook.state = "waiting"; }
    tryBite(dt);
  } else if (hook.state === "waiting") {
    if (keys.has("w") || keys.has("arrowup")) hook.y -= 130 * dt;
    if (keys.has("s") || keys.has("arrowdown")) hook.y += 130 * dt;
    hook.y = Math.max(470, Math.min(735, hook.y));
    tryBite(dt);
  } else if (hook.state === "hooked" && state.hooked) {
    fight(dt);
  }
}

function tryBite(dt) {
  const fish = nearestBite(state);
  if (fish && state.rng() < dt * 2.6) hookFish(fish);
}

function fight(dt) {
  const h = state.hooked;
  const fish = h.fish;
  h.burst += dt * (1.5 + fish.species.fight * 0.35);
  const surge = Math.max(0, Math.sin(h.burst)) * fish.species.fight;
  const limit = 100 + state.upgrades.line * 18;
  if (reelHeld || mouseDown) {
    state.tension += (46 + surge * 34) * dt;
    const inGreen = state.tension >= 34 && state.tension <= 80;
    const rate = (0.16 + state.upgrades.reel * 0.035) / fish.species.fight;
    state.reelProgress += rate * (inGreen ? 1.35 : 0.55) * dt;
    clickTimer -= dt;
    if (clickTimer <= 0) { clickTimer = 0.14; audio.click(); }
    if (state.tension > 88) { h.clean = false; audio.strain(); }
  } else {
    state.tension -= (58 - surge * 22) * dt;
    state.reelProgress -= 0.028 * fish.species.fight * dt;
  }
  state.tension = Math.max(0, state.tension);
  state.reelProgress = Math.max(0, Math.min(1, state.reelProgress));
  // the fish rides the line toward the crane
  const targetY = 452 - state.reelProgress * 90;
  hookFollow(fish, targetY, dt);
  if (state.tension >= limit) { state.strainTime += dt; if (state.strainTime > 0.55) return loseFish("snap"); }
  else state.strainTime = Math.max(0, state.strainTime - dt);
  if (state.tension < 9 && state.reelProgress < 0.92) { state.slackTime += dt; if (state.slackTime > 1.6) return loseFish("slack"); }
  else state.slackTime = 0;
  if (state.reelProgress >= 1) finishCatch();
}

function hookFollow(fish, targetY, dt) {
  const pull = 1 - Math.exp(-dt * 5);
  fish.x += (state.hook.x - fish.dir * 58 * fish.species.size - fish.x) * pull;
  fish.y += (targetY - fish.y) * pull;
  fish.tilt = -0.5 + Math.sin(state.t * 8) * 0.14;
  state.hook.y = fish.y - 6;
  if (fish.y < 486 && Math.random() < dt * 7) {
    state.splashes.push({ x: fish.x, y: 458, until: state.t + 0.55, big: false });
  }
}

function laneLabels() {
  for (const lane of LANES) {
    ctx.fillStyle = "rgba(11,40,48,.55)";
    const w = lane.label.length * 11 + 26;
    ctx.beginPath();
    ctx.roundRect(18, lane.y - 17, w, 34, 17);
    ctx.fill();
    text(ctx, lane.label + " · " + lane.depth + "m", 18 + w / 2, lane.y + 1, 16, CREAM, "center");
  }
}

function render() {
  const t = state.t;
  drawSky(ctx, t);
  drawFerry(ctx, t);
  drawWater(ctx, t);
  // school, deep lanes first
  const sorted = state.school.slice().sort((a, b) => a.lane - b.lane);
  for (const fish of sorted) {
    if (state.hooked && fish === state.hooked.fish) continue;
    drawFish(ctx, fish, t);
  }
  laneLabels();
  drawMarket(ctx, t, state.catches);
  const crane = drawCrane(ctx, state.trolleyX, t, state.tension);
  // line from trolley to hook / fish
  const hookVisible = state.mode !== "cover";
  if (hookVisible) {
    drawLineAndHook(ctx, state.trolleyX, crane.trolleyY, state.hook.x, state.hook.y, state.tension, state.hook.state === "waiting");
  }
  if (state.hooked) {
    drawFish(ctx, state.hooked.fish, t);
    if (state.hooked.fish.y < 500) drawSplash(ctx, state.hooked.fish.x, 458, t, true);
  }
  for (const s of state.splashes) drawSplash(ctx, s.x, s.y, t, s.big);
  if (state.mode === "cover") {
    // hero leap: Old Brassback clears the water by the market
    drawFish(ctx, { species: speciesById("brassback"), x: 830, y: 408, dir: -1, phase: 2, scale: 1.85, tilt: 0.42 }, t);
    drawSplash(ctx, 905, 460, t, true);
    drawLineAndHook(ctx, state.trolleyX, crane.trolleyY, 762, 392, 58, false);
    drawCover(ctx, state);
  } else {
    drawHud(ctx, state);
    drawTension(ctx, state);
    if (state.mode === "catch") drawCatchCard(ctx, state);
    if (state.mode === "shop") drawShop(ctx, state);
    if (state.mode === "end") drawEnd(ctx, state);
    if (state.paused) {
      ctx.fillStyle = "rgba(11,40,48,.55)"; ctx.fillRect(0, 0, 1280, 800);
      text(ctx, "PAUSED — P to resume", 640, 400, 44, CREAM, "center");
    }
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}

function pressAction() {
  audio.wake();
  if (state.mode === "cover") return startShift();
  if (state.mode === "catch") { state.mode = "play"; say("Next cast. The ferry clock is ticking."); return; }
  if (state.mode === "end") return startShift();
  if (state.mode === "play") dropOrStop();
}

window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) e.preventDefault();
  keys.add(k);
  if (e.repeat) return;
  audio.wake();
  if (k === " ") { reelHeld = true; if (!state.hooked) pressAction(); }
  else if (k === "b" || k === "l") {
    if (state.mode === "play" && !state.hooked) state.mode = "shop";
    else if (state.mode === "shop") state.mode = "play";
  }
  else if (k === "p") state.paused = !state.paused;
  else if (k === "m") { audio.muted = !audio.muted; say(audio.muted ? "Sound off." : "Sound on."); }
  else if (k === "r" && state.mode !== "cover") startShift();
  else if (state.mode === "shop" && ["1", "2", "3", "4"].includes(k)) buy(Number(k) - 1);
  else if (k === "enter") pressAction();
});
window.addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase();
  keys.delete(k);
  if (k === " ") reelHeld = false;
});
canvas.addEventListener("mousemove", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (1280 / r.width);
  if (state.mode === "play") state.trolleyX = Math.max(300, Math.min(990, x));
});
canvas.addEventListener("mousedown", () => {
  mouseDown = true;
  if (!state.hooked) pressAction(); else audio.wake();
});
window.addEventListener("mouseup", () => { mouseDown = false; });

// Deterministic screenshot scenes: real renders of this same code, preset state.
function presetScene(name) {
  state.frozen = true;
  state.t = 12.4;
  state.catches = 7;
  state.coins = 540;
  state.timeLeft = 96;
  state.combo = 2;
  state.log = [
    { n: 7, name: "Ferry Tuna", weight: 9.8, value: 214, clean: true, legend: false },
    { n: 6, name: "Breakwater Bass", weight: 3.9, value: 96, clean: true, legend: false },
    { n: 5, name: "Cable Eel", weight: 2.7, value: 118, clean: false, legend: false },
    { n: 4, name: "Market Bream", weight: 2.2, value: 58, clean: true, legend: false },
    { n: 3, name: "Ledger Mackerel", weight: 1.4, value: 39, clean: false, legend: false },
    { n: 2, name: "Silver Sardine", weight: 0.5, value: 21, clean: true, legend: false },
    { n: 1, name: "Market Bream", weight: 1.8, value: 49, clean: false, legend: false },
  ];
  if (name === "cover") { state.mode = "cover"; state.trolleyX = 700; }
  if (name === "action") {
    state.mode = "play";
    state.trolleyX = 720;
    const fish = state.school.find((f) => f.lane === 2) || state.school[0];
    fish.species = speciesById("tuna");
    fish.weight = 11.2; fish.dir = -1; fish.scale = 1.75;
    fish.x = 800; fish.y = 438; fish.tilt = -0.55;
    state.hooked = { fish, clean: true, burst: 2 };
    state.hook = { x: 720, y: 432, state: "hooked", depthLane: 2 };
    state.tension = 64;
    state.reelProgress = 0.58;
    say("Fish on! Hold SPACE to reel, release to ease the line.", 99);
  }
  if (name === "catch") {
    state.mode = "catch";
    state.catches = 8; state.coins = 754;
    state.lastCatch = {
      n: 8, name: "Ferry Tuna", weight: 11.2, value: 214, clean: true, legend: false,
      note: speciesById("tuna").note, species: speciesById("tuna"),
    };
  }
  if (name === "shop") {
    state.mode = "shop";
    state.catches = 9; state.coins = 640;
    state.upgrades = { line: 2, reel: 1, lure: 2, trolley: 1 };
    state.log.unshift(
      { n: 9, name: "Harbor Sturgeon", weight: 16.4, value: 322, clean: true, legend: false },
      { n: 8, name: "Ferry Tuna", weight: 11.2, value: 214, clean: true, legend: false },
    );
  }
  render();
}

if (scene) presetScene(scene);
requestAnimationFrame(frame);
