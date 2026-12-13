"use strict";

function drawWallpaper(canvas, { design, background, accent, seed }) {
  const ctx = canvas.getContext("2d");
  const { width, height } = canvas;
  const random = (i) => {
    const n = Math.sin(seed * 0.001 + i * 143.13) * 43758.5453;
    return n - Math.floor(n);
  };
  const mix = (a, b, amount) => {
    const rgb = [1, 3, 5].map((i) => {
      const start = parseInt(a.slice(i, i + 2), 16);
      const end = parseInt(b.slice(i, i + 2), 16);
      return Math.round(start + (end - start) * amount);
    });
    return `rgb(${rgb.join(",")})`;
  };
  const glow = (x, y, radius, color, opacity) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color + "00");
    ctx.globalAlpha = opacity;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;
  };

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);
  const phase = random(1) * Math.PI * 2;
  const centerX = width * (0.3 + random(2) * 0.4);
  const centerY = height * (0.57 + random(3) * 0.15);
  glow(centerX, centerY, width * 0.97, accent, 0.2);

  if (design === "orbit") {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((random(4) - 0.5) * 2.6);
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 67; i++) {
      ctx.beginPath();
      const radius = width * (0.23 + i / 300);
      ctx.ellipse(
        Math.sin(phase + i / 33) * width * 0.12, (i - 33) * width * 0.0024,
        radius, width * (0.12 + i / 1100), i / 110, 0, Math.PI * 2
      );
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.08 + 0.38 * Math.sin(Math.PI * i / 67);
      ctx.lineWidth = width / 760;
      ctx.stroke();
    }
    ctx.restore();
  }

  if (design === "fold" || design === "horizon") {
    const layered = design === "fold";
    for (let i = 0; i < 76; i++) {
      const baseline = height * ((layered ? 0.42 : 0.55) + i / 145);
      ctx.beginPath();
      for (let j = 0; j <= 100; j++) {
        const x = j / 100;
        const wave = Math.sin(x * (layered ? 6.6 : 4.3) + phase + i / 79);
        const next = Math.sin(x * 9.4 + 1.9 + phase);
        const y = baseline + height * (wave * (layered ? 0.14 : 0.043) + next * 0.022);
        if (j === 0) ctx.moveTo(0, y);
        else ctx.lineTo(x * width, y);
      }
      const tint = 0.22 + Math.pow(Math.sin((i + 5) / 12), 2) * 0.57;
      ctx.strokeStyle = mix(background, accent, tint);
      ctx.lineWidth = width * (i % 6 === 0 ? 0.0029 : 0.0014);
      ctx.globalAlpha = 0.25 + i / 135;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  if (design === "grain") {
    glow(centerX, centerY, width * 0.72, accent, 0.78);
    glow(width - centerX, height * 0.83, width * 0.64, accent, 0.35);
    glow(width * 0.1, height * 0.36, width * 0.79, accent, 0.18);
  }

  ctx.globalAlpha = 0.11;
  for (let i = 0; i < 19000; i++) {
    const x = random(20 + i * 3) * width;
    const y = random(21 + i * 3) * height;
    ctx.fillStyle = random(22 + i * 3) > 0.5 ? "#fff" : "#000";
    ctx.fillRect(x, y, width * 0.0013, width * 0.0013);
  }
  ctx.globalAlpha = 1;
}
