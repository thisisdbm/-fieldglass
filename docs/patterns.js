"use strict";

const atlasPalettes = [
  ["Mandarin", "#ed5a31", "#ffc453", "#622742"],
  ["Poolside", "#172d96", "#40d3de", "#ffeac2"],
  ["Pistachio", "#183e35", "#aadb63", "#eafaad"],
  ["Bubblegum", "#ed92b8", "#741d81", "#f9d753"],
  ["Interstellar", "#18132f", "#7767f9", "#e0b7ff"],
  ["Tomato Ink", "#f6ddab", "#dc3c30", "#213154"],
  ["Glacier", "#d7ecf9", "#2264a5", "#80d1cd"],
  ["Night Market", "#111218", "#eb5eac", "#f9a047"],
  ["Slate Teal", "#656c71", "#287b7b", "#c2c7be"],
  ["Fog Teal", "#c5c9ca", "#73a6a1", "#2d5864"],
  ["Rose Dust", "#ae8490", "#e2b59e", "#eed9c7"],
  ["Lichen", "#6b735a", "#bac286", "#dcd3b2"],
];

const atlasPatterns = [
  ["paper", "Paper Planes", "Material", "Overlapping sheets with crisp edges and soft elevation shadows."],
  ["steps", "Paper Steps", "Material", "An architectural stack of offset planes with raised edges."],
  ["fan", "Paper Fan", "Material", "Folded sheets meet in a fan of clean diagonal cuts."],
  ["bauhaus", "Shape Study", "Geometric", "Arches, circles and grids in a modernist composition."],
  ["tiles", "Play Tiles", "Geometric", "Quarter circles, diamonds and split squares in a modular grid."],
  ["ripple", "Ripple Map", "Patterns", "Contour lines radiate around shifting focal points."],
  ["checks", "Soft Checks", "Patterns", "A bending checkerboard with a screen-printed feel."],
  ["orbs", "Soft Focus", "Abstract", "Luminous circles and hazy gradients on a soft field of color."],
];
const patternInfo = new Map(atlasPatterns.map((row) => [row[0], row]));
const paletteTags = ["orange amber bright", "blue cyan teal bright", "green lime", "pink purple bright", "purple black dark", "red beige cream", "blue cyan light soft", "pink orange dark", "gray teal muted soft", "gray teal light soft", "pink beige soft", "green olive beige muted soft"];
const wallpaperPresets = atlasPalettes.flatMap(([palette, background, accent, third], p) =>
  atlasPatterns.map(([design, title, category, note], d) => ({
    id: `pattern-${design}-${p}`,
    title: `${palette} ${title}`,
    category,
    color: background,
    note,
    tags: `${palette} ${paletteTags[p]} geometry geometric pattern ${category === "Material" ? "paper google lollipop android 2014 2016 clock" : ""}`,
    settings: { design, background, accent, third, seed: 1701 + p * 271 + d * 121, scale: 100, angle: 0, depth: 64 },
  }))
);

function drawAtlasPattern(canvas, settings) {
  const { design, background, accent, third, seed, scale, angle, depth } = settings;
  if (design === "solid") {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return;
  }
  if (!patternInfo.has(design)) {
    drawWallpaper(canvas, settings);
    return;
  }
  const ctx = canvas.getContext("2d");
  const w = 330;
  const h = 717;
  const tau = 2 * Math.PI;
  const zoom = Number(scale) / 100;
  const shadow = Number(depth) / 100;
  const rand = (i) => {
    const val = Math.sin((Math.imul(seed + 1, 1471) + i * 4373) * .00039) * 10007;
    return val - Math.floor(val);
  };
  ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h * .55);
  ctx.rotate(Number(angle) * Math.PI / 180);
  ctx.scale(zoom, zoom);
  ctx.translate(-w / 2, -h * .55);

  const polygon = (color, points, raised = false) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = color;
    if (raised && shadow) {
      ctx.shadowColor = `rgba(20,11,30,${shadow * .62})`;
      ctx.shadowBlur = canvas.width / w * (4 + shadow * 16);
      ctx.shadowOffsetY = canvas.width / w * (3 + shadow * 8);
    }
    ctx.fill();
    ctx.shadowColor = "transparent";
  };
  const disk = (x, y, radius, color, from = 0, to = tau) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, radius, from, to);
    ctx.closePath();
    ctx.fill();
  };
  const x = w * (.42 + rand(1) * .20);
  const y = h * (.46 + rand(2) * .18);

  switch (design) {
    case "paper":
      polygon(third, [[-900, y + 190], [950, y - 335], [950, 1600], [-900, 1600]], true);
      polygon(accent, [[-900, y - 490], [x, y + 40], [950, y - 140], [950, y + 35], [x, y + 200], [-900, y + 510]], true);
      polygon(background, [[x, y + 200], [950, y + 35], [950, 1600], [-900, 1600]], true);
      break;
    case "steps":
      polygon(third, [[-900,y-130],[x-40,y-130],[x-40,y-190],[950,y-190],[950,1600],[-900,1600]], true);
      polygon(accent, [[-900,y+50],[x-65,y+50],[x-65,y-35],[950,y-35],[950,1600],[-900,1600]], true);
      polygon(background, [[-900,y+237],[x+45,y+237],[x+45,y+142],[950,y+142],[950,1600],[-900,1600]], true);
      break;
    case "fan":
      polygon(third, [[x,y],[950,y-490],[950,1600],[-900,1600]], true);
      polygon(accent, [[x,y],[950,y-95],[950,y+630],[x-160,y+470]], true);
      polygon(background, [[x,y],[x-60,y+640],[-900,1400],[-900,y+280]], true);
      break;
    case "bauhaus": {
      const size = 78 + 26 * rand(4);
      disk(x, y - size, size * .75, accent);
      disk(x, y + size * .53, size, third, Math.PI, tau);
      ctx.fillStyle = third;
      ctx.fillRect(x - size, y + size * .53, size * 2, size * .57);
      polygon(accent, [[x-size,y+size*1.1],[x,y+size*1.95],[x+size,y+size*1.1]]);
      ctx.fillStyle = accent;
      for (let i = 0; i < 7; i++) ctx.fillRect(x - size + 7, y + size * 2.08 + i * 8, size * 2 - 14, 2);
      break;
    }
    case "tiles": {
      const tile = 64 + 21 * rand(4);
      const offset = (rand(6) - .5) * tile;
      for (let row = -2; row < 12; row++) {
        for (let col = -5; col < 11; col++) {
          const left = col * tile + offset;
          const top = y - 170 + row * tile;
          if (top < h * .21) continue;
          const n = 50 + col * 21 + row;
          const color = rand(n) > .50 ? accent : third;
          if (rand(n + 7) > .42) {
            disk(left + tile / 2, top + tile / 2, tile / 2, color, Math.PI * (row + col) / 2, Math.PI * (row + col + 2) / 2);
          } else {
            polygon(color, [[left+tile/2,top],[left+tile,top+tile/2],[left+tile/2,top+tile],[left,top+tile/2]]);
          }
        }
      }
      break;
    }
    case "checks": {
      const cell = 47 + 19 * rand(8);
      const offset = Math.floor(rand(7) * 4);
      const warp = (col, row) => [col * cell + Math.sin(row * .62 + offset) * 36, y - 120 + row * cell + Math.sin(col * .52 + offset) * 22];
      for (let row = -2; row < 13; row++) {
        for (let col = -5; col < 13; col++) {
          if ((row + col + offset) % 2) continue;
          polygon(row % 3 === 0 ? third : accent, [warp(col,row),warp(col+1,row),warp(col+1,row+1),warp(col,row+1)]);
        }
      }
      break;
    }
    case "ripple": {
      const stretch = .76 + rand(5) * .55;
      const phase = rand(7) * tau;
      for (let i = 0; i < 42; i++) {
        ctx.beginPath();
        for (let j = 0; j <= 115; j++) {
          const t = j / 115 * tau;
          const r = 11 + i * 9 + Math.sin(t * 3 + phase + i * .12) * (5 + i * .78);
          const px = x + r * Math.cos(t);
          const py = y + r * Math.sin(t) * stretch;
          if (j) ctx.lineTo(px, py);
          else ctx.moveTo(px, py);
        }
        ctx.globalAlpha = .36 + .55 * Math.sin(i / 42 * Math.PI);
        ctx.strokeStyle = i % 4 === 0 ? third : accent;
        ctx.lineWidth = i % 4 === 0 ? 2.8 : 1.15;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "orbs":
      for (let i = 0; i < 6; i++) {
        const cx = x + (rand(i + 6) - .5) * 290;
        const cy = y + (rand(i + 12) - .35) * 415;
        const radius = 65 + rand(i + 18) * 120;
        const color = i % 2 ? accent : third;
        const grad = ctx.createRadialGradient(cx, cy, 3, cx, cy, radius);
        grad.addColorStop(0, color);
        grad.addColorStop(.36, color + "b0");
        grad.addColorStop(1, color + "00");
        ctx.fillStyle = grad;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }
      break;
  }
  ctx.restore();
  ctx.globalAlpha = .09;
  for (let i = 0; i < (canvas.width >= 330 ? 11000 : 1400); i++) {
    ctx.fillStyle = i % 2 ? "#fff" : "#000";
    ctx.fillRect(rand(80 + i * 2) * w, rand(81 + i * 2) * h, .53, .53);
  }
  ctx.globalAlpha = 1;
}

function atlasThumbnail(settings, width = 178) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round(width * 2868 / 1320);
  drawAtlasPattern(canvas, settings);
  return canvas.toDataURL("image/jpeg", .87);
}
