// Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry.
// Poster-flat harbor art: safety-yellow crane, teal water, coral market.

export const INK = "#17323b";
export const CREAM = "#fff3d6";
export const YELLOW = "#f5b921";
export const CORAL = "#e4572e";
export const TEAL = "#177e89";

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 460);
  g.addColorStop(0, "#ffe9b8");
  g.addColorStop(0.55, "#ffd9a0");
  g.addColorStop(1, "#ffb98a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 462);
  ctx.fillStyle = "#fff7dc";
  ctx.beginPath(); ctx.arc(1128, 108, 62, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(228,87,46,.55)"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(1128, 108, 82, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(255,251,238,.9)";
  for (const [x, y, s] of [[150, 84, 1], [470, 58, 0.75], [820, 96, 0.9], [1030, 180, 0.6]]) {
    const dx = Math.sin(t * 0.12 + x) * 8;
    ctx.beginPath();
    ctx.ellipse(x + dx, y, 74 * s, 20 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 42 * s + dx, y + 6 * s, 52 * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // distant harbor skyline + lighthouse
  ctx.fillStyle = "rgba(23,50,59,.34)";
  const roofs = [0, 70, 150, 250, 360, 470, 590, 700, 810, 930, 1040, 1160];
  roofs.forEach((x, i) => {
    const h = 52 + ((i * 37) % 64);
    ctx.fillRect(x, 462 - h, 96, h);
    ctx.beginPath(); ctx.moveTo(x - 4, 462 - h); ctx.lineTo(x + 48, 462 - h - 24); ctx.lineTo(x + 100, 462 - h); ctx.fill();
  });
  ctx.fillStyle = "#f7ead0"; ctx.fillRect(1216, 300, 34, 162);
  ctx.fillStyle = CORAL; ctx.fillRect(1216, 330, 34, 26); ctx.fillRect(1216, 388, 34, 26);
  ctx.fillStyle = INK; ctx.fillRect(1210, 282, 46, 20);
  drawGulls(ctx, t);
}

export function drawGulls(ctx, t) {
  ctx.strokeStyle = "rgba(23,50,59,.75)"; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const x = 120 + i * 165 + Math.sin(t * 0.5 + i * 2.1) * 18;
    const y = 120 + (i % 3) * 44 + Math.cos(t * 0.7 + i) * 7;
    const flap = Math.sin(t * 6 + i * 1.7) * 6;
    ctx.beginPath();
    ctx.moveTo(x - 18, y + flap); ctx.quadraticCurveTo(x - 6, y - 8, x, y);
    ctx.quadraticCurveTo(x + 6, y - 8, x + 18, y + flap);
    ctx.stroke();
  }
}

export function drawWater(ctx, t) {
  const g = ctx.createLinearGradient(0, 452, 0, 800);
  g.addColorStop(0, "#2a9d8f");
  g.addColorStop(0.35, "#177e89");
  g.addColorStop(1, "#0b4f5c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 452, 1280, 348);
  // lane bands
  ctx.fillStyle = "rgba(255,243,214,.10)"; ctx.fillRect(0, 556, 1280, 6);
  ctx.fillStyle = "rgba(255,243,214,.08)"; ctx.fillRect(0, 648, 1280, 6);
  // scallop waves
  for (let row = 0; row < 7; row++) {
    const y = 472 + row * 48;
    ctx.strokeStyle = row === 0 ? "rgba(255,251,238,.95)" : "rgba(255,251,238,.28)";
    ctx.lineWidth = row === 0 ? 5 : 3;
    ctx.beginPath();
    for (let x = -40; x < 1320; x += 56) {
      const off = Math.sin(t * 1.4 + row + x * 0.02) * 4;
      ctx.arc(x + (row % 2) * 28, y + off, 26, Math.PI * 1.08, Math.PI * 1.92);
    }
    ctx.stroke();
  }
  // sun glitter path
  ctx.fillStyle = "rgba(255,220,140,.35)";
  for (let i = 0; i < 26; i++) {
    const y = 468 + i * 13;
    const w = 26 + (i % 5) * 18;
    const x = 1085 + Math.sin(t * 2 + i * 1.9) * 34;
    ctx.fillRect(x - w / 2, y, w, 4);
  }
  // buoys marking the lanes
  for (const [x, y, c] of [[330, 452, CORAL], [640, 452, YELLOW], [950, 452, CORAL]]) {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(x - 16, y + 8); ctx.lineTo(x, y - 30); ctx.lineTo(x + 16, y + 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = CREAM; ctx.fillRect(x - 9, y - 12, 18, 7);
  }
}

export function drawFerry(ctx, t) {
  const x = 905 + Math.sin(t * 0.22) * 10, y = 404;
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.moveTo(x, y + 42); ctx.lineTo(x + 210, y + 42); ctx.lineTo(x + 188, y + 66); ctx.lineTo(x + 22, y + 66); ctx.closePath(); ctx.fill();
  ctx.fillStyle = CREAM; ctx.fillRect(x + 28, y, 150, 44);
  ctx.fillStyle = CORAL; ctx.fillRect(x + 28, y, 150, 10);
  ctx.fillStyle = TEAL;
  for (let i = 0; i < 6; i++) ctx.fillRect(x + 40 + i * 23, y + 18, 15, 15);
  ctx.fillStyle = INK; ctx.fillRect(x + 150, y - 30, 18, 32);
  ctx.fillStyle = "rgba(255,251,238,.8)";
  ctx.beginPath(); ctx.ellipse(x + 168, y - 44, 20, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = CREAM; ctx.font = "bold 17px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("6:14 FERRY", x + 105, y + 60);
}

export function drawMarket(ctx, t, catches) {
  // pier deck
  ctx.fillStyle = "#7a4a2b"; ctx.fillRect(1010, 452, 270, 22);
  ctx.fillStyle = "#5d3820";
  for (let x = 1024; x < 1270; x += 42) ctx.fillRect(x, 474, 14, 120);
  // stall
  ctx.fillStyle = "#8a5a33"; ctx.fillRect(1042, 330, 216, 124);
  ctx.fillStyle = "#6e4525"; ctx.fillRect(1042, 420, 216, 34);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? CREAM : CORAL;
    ctx.beginPath();
    ctx.moveTo(1028 + i * 42, 332); ctx.lineTo(1070 + i * 42, 332);
    ctx.lineTo(1058 + i * 42, 292); ctx.lineTo(1040 + i * 42, 292);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(1042, 330, 216, 124);
  // chalkboard: the day's worth, always visible
  ctx.fillStyle = "#20362e"; ctx.fillRect(1060, 344, 180, 72);
  ctx.strokeStyle = "#c9a15a"; ctx.lineWidth = 4; ctx.strokeRect(1060, 344, 180, 72);
  ctx.fillStyle = CREAM; ctx.textAlign = "center";
  ctx.font = "bold 17px Georgia, serif"; ctx.fillText("TESSA'S MARKET", 1150, 370);
  ctx.font = "bold 20px Georgia, serif"; ctx.fillStyle = "#ffd166";
  ctx.fillText(catches + " FISH WEIGHED", 1150, 400);
  // crates of fish
  for (const [x, y] of [[1052, 428], [1122, 428], [1192, 428]]) {
    ctx.fillStyle = "#a9743f"; ctx.fillRect(x, y, 62, 26);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x, y, 62, 26);
    ctx.fillStyle = "#b9d6dd";
    ctx.beginPath(); ctx.ellipse(x + 24, y + 4, 20, 8, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 42, y + 6, 17, 7, 0.25, 0, Math.PI * 2); ctx.fill();
  }
  // hanging scale
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1150, 292); ctx.lineTo(1150, 330); ctx.stroke();
  ctx.fillStyle = YELLOW; ctx.beginPath(); ctx.arc(1150, 282, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1150, 282); ctx.lineTo(1159, 274); ctx.stroke();
}

export function drawCrane(ctx, trolleyX, t, tension) {
  const baseX = 118, topY = 96;
  // lattice mast
  ctx.strokeStyle = INK; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(baseX - 34, 462); ctx.lineTo(baseX, topY); ctx.lineTo(baseX + 40, 462); ctx.stroke();
  ctx.strokeStyle = YELLOW; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(baseX - 34, 462); ctx.lineTo(baseX, topY); ctx.lineTo(baseX + 40, 462); ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = INK;
  for (let i = 0; i < 6; i++) {
    const y1 = 430 - i * 56, y2 = y1 - 56;
    const lx1 = baseX - 30 + i * 5, rx1 = baseX + 36 - i * 6;
    const lx2 = baseX - 25 + i * 5, rx2 = baseX + 30 - i * 6;
    ctx.beginPath(); ctx.moveTo(lx1, y1); ctx.lineTo(rx2, y2); ctx.moveTo(rx1, y1); ctx.lineTo(lx2, y2); ctx.stroke();
  }
  // jib = the giant rod, bends with tension
  const bend = Math.min(46, tension * 0.45);
  const tipX = 1015, tipY = 118 + bend;
  ctx.strokeStyle = INK; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(baseX, topY); ctx.quadraticCurveTo(560, 58 + bend * 0.5, tipX, tipY); ctx.stroke();
  ctx.strokeStyle = YELLOW; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(baseX, topY); ctx.quadraticCurveTo(560, 58 + bend * 0.5, tipX, tipY); ctx.stroke();
  // tie bars + counterweight
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(baseX, topY - 26); ctx.lineTo(700, 76 + bend * 0.35); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(baseX, topY - 26); ctx.lineTo(38, 150); ctx.stroke();
  ctx.fillStyle = INK; ctx.fillRect(8, 148, 58, 74);
  ctx.fillStyle = CREAM; ctx.font = "bold 15px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("No.9", 37, 190);
  // trolley on the jib
  const ty = 84 + (trolleyX / 1280) * 60 + bend * (trolleyX / 1100);
  ctx.fillStyle = CORAL; roundRect(ctx, trolleyX - 30, ty - 20, 60, 38, 8); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(trolleyX - 17, ty - 24, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(trolleyX + 17, ty - 24, 10, 0, Math.PI * 2); ctx.fill();
  // reel drum in the cab
  const cabX = 196, cabY = 330;
  ctx.fillStyle = CREAM; roundRect(ctx, cabX, cabY, 128, 112, 12); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = "#a8d8dc"; ctx.fillRect(cabX + 12, cabY + 12, 104, 56);
  // Tessa at the controls
  ctx.fillStyle = CORAL; ctx.beginPath(); ctx.moveTo(cabX + 38, cabY + 72); ctx.lineTo(cabX + 78, cabY + 72); ctx.lineTo(cabX + 70, cabY + 52); ctx.lineTo(cabX + 46, cabY + 52); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f2c094"; ctx.beginPath(); ctx.arc(cabX + 58, cabY + 40, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cabX + 58, cabY + 32, 14, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = YELLOW; ctx.fillRect(cabX + 40, cabY + 24, 38, 8);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cabX + 66, cabY + 58); ctx.lineTo(cabX + 96, cabY + 76); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = "bold 16px Georgia, serif";
  ctx.fillText("TESSA VALE", cabX + 64, cabY + 96);
  // big reel drum beside cab, spokes turn with t
  const rx = 368, ry = 398;
  ctx.fillStyle = "#8a5a33"; ctx.beginPath(); ctx.arc(rx, ry, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = CREAM; ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) {
    const a = t * 0.8 + i * Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + Math.cos(a) * 38, ry + Math.sin(a) * 38); ctx.stroke();
  }
  ctx.fillStyle = CORAL; ctx.beginPath(); ctx.arc(rx, ry, 12, 0, Math.PI * 2); ctx.fill();
  return { trolleyY: ty + 18, tipX, tipY };
}

export function drawFish(ctx, fish, t) {
  const sp = fish.species;
  const s = sp.size * (fish.scale || 1) * 0.62;
  const wob = Math.sin(t * 7 + fish.phase) * 0.09;
  ctx.save();
  ctx.translate(fish.x, fish.y);
  ctx.scale((fish.dir || 1) * s, s);
  ctx.rotate(wob + (fish.tilt || 0));
  // tail
  ctx.fillStyle = sp.fin;
  ctx.beginPath();
  ctx.moveTo(-52, 0); ctx.lineTo(-88, -30 + Math.sin(t * 9 + fish.phase) * 8);
  ctx.lineTo(-78, 0); ctx.lineTo(-88, 30 - Math.sin(t * 9 + fish.phase) * 8);
  ctx.closePath(); ctx.fill();
  // body
  const g = ctx.createLinearGradient(0, -34, 0, 34);
  g.addColorStop(0, sp.body); g.addColorStop(1, sp.belly);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.quadraticCurveTo(-20, -38, 34, -26);
  ctx.quadraticCurveTo(66, -12, 70, 0);
  ctx.quadraticCurveTo(66, 14, 32, 27);
  ctx.quadraticCurveTo(-22, 38, -58, 0);
  ctx.fill();
  ctx.strokeStyle = "rgba(23,50,59,.65)"; ctx.lineWidth = 3 / s; ctx.stroke();
  // dorsal + pectoral fins
  ctx.fillStyle = sp.fin;
  ctx.beginPath(); ctx.moveTo(-18, -28); ctx.quadraticCurveTo(4, -52, 26, -26); ctx.quadraticCurveTo(2, -20, -18, -28); ctx.fill();
  ctx.beginPath(); ctx.moveTo(8, 16); ctx.quadraticCurveTo(26, 38, 40, 20); ctx.quadraticCurveTo(22, 10, 8, 16); ctx.fill();
  // patterns
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-58, 0); ctx.quadraticCurveTo(-20, -38, 34, -26);
  ctx.quadraticCurveTo(66, -12, 70, 0); ctx.quadraticCurveTo(66, 14, 32, 27);
  ctx.quadraticCurveTo(-22, 38, -58, 0); ctx.clip();
  if (sp.pattern === "bars" || sp.pattern === "plates") {
    ctx.fillStyle = "rgba(23,50,59,.4)";
    for (let i = 0; i < 5; i++) ctx.fillRect(-38 + i * 22, -40, 9, 80);
  } else if (sp.pattern === "stripe") {
    ctx.fillStyle = "rgba(228,87,46,.75)"; ctx.fillRect(-60, -6, 132, 11);
  } else if (sp.pattern === "scales") {
    ctx.strokeStyle = "rgba(122,77,20,.55)"; ctx.lineWidth = 2.5;
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.arc(-36 + i * 18 + (r % 2) * 9, -16 + r * 16, 10, 0, Math.PI); ctx.stroke();
    }
  } else if (sp.pattern === "finlets") {
    ctx.fillStyle = CORAL;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-46 + i * 13, -18); ctx.lineTo(-40 + i * 13, -34); ctx.lineTo(-33 + i * 13, -16); ctx.fill(); }
  } else if (sp.pattern === "eel") {
    ctx.strokeStyle = "rgba(255,243,214,.7)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-56, 8);
    for (let x = -56; x <= 66; x += 12) ctx.lineTo(x, 8 + Math.sin(x * 0.16 + t * 6) * 7);
    ctx.stroke();
  }
  ctx.restore();
  // gill + eye + mouth
  ctx.strokeStyle = "rgba(23,50,59,.55)"; ctx.lineWidth = 3 / s;
  ctx.beginPath(); ctx.arc(34, 0, 24, -1.1, 1.1); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(48, -9, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(50, -9, 4.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.4 / s;
  ctx.beginPath(); ctx.arc(64, 4, 8, 0.4, 2.2); ctx.stroke();
  if (sp.legend) {
    ctx.fillStyle = "#ffe9a8";
    for (const [x, y] of [[-30, -30], [8, -40], [42, -24]]) {
      ctx.beginPath();
      ctx.moveTo(x, y - 9); ctx.lineTo(x + 3, y - 3); ctx.lineTo(x + 9, y); ctx.lineTo(x + 3, y + 3);
      ctx.lineTo(x, y + 9); ctx.lineTo(x - 3, y + 3); ctx.lineTo(x - 9, y); ctx.lineTo(x - 3, y - 3);
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}

export function drawLineAndHook(ctx, x1, y1, x2, y2, tension, lureGlow) {
  ctx.strokeStyle = tension > 82 ? "#e4572e" : "rgba(23,50,59,.9)";
  ctx.lineWidth = tension > 82 ? 3.4 : 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const sag = Math.max(0, 26 - tension * 0.3);
  ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag, x2, y2);
  ctx.stroke();
  if (lureGlow) {
    const g = ctx.createRadialGradient(x2, y2, 2, x2, y2, 44);
    g.addColorStop(0, "rgba(255,209,102,.85)");
    g.addColorStop(1, "rgba(255,209,102,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x2, y2, 44, 0, Math.PI * 2); ctx.fill();
  }
  // brass lure + hook
  ctx.fillStyle = "#d9a441";
  ctx.beginPath(); ctx.ellipse(x2, y2 - 8, 7, 13, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x2 + 2, y2 + 8, 9, Math.PI * 0.9, Math.PI * 2.15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2 + 10, y2 + 2); ctx.lineTo(x2 + 16, y2 - 5); ctx.stroke();
}

export function drawSplash(ctx, x, y, t, big) {
  ctx.strokeStyle = "rgba(255,251,238,.95)"; ctx.lineWidth = 4; ctx.lineCap = "round";
  const n = big ? 11 : 7, r = big ? 58 : 34;
  for (let i = 0; i < n; i++) {
    const a = Math.PI + (i / (n - 1)) * Math.PI;
    const d = r * (0.65 + 0.35 * Math.sin(t * 9 + i * 2.4));
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 12, y);
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.72);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(x, y + 4, r, 10, 0, 0, Math.PI * 2); ctx.stroke();
}
