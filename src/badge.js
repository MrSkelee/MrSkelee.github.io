// Disegna fronte, retro e laccio del badge 3D (Lanyard di react-bits) su canvas.
import { ACCENT, BG, INK, MUTED } from './theme';

const loadImg = src =>
  new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const W = 1024;
const H = Math.round((W * 2.25) / 1.6);

function grid(ctx, step, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
}

export async function makeBadge() {
  await Promise.all([document.fonts.load('700 80px "Space Mono"'), document.fonts.load('400 30px "JetBrains Mono"')]);
  const avatar = await loadImg('/media/avatar.png');

  /* fronte */
  const f = document.createElement('canvas');
  f.width = W;
  f.height = H;
  let c = f.getContext('2d');
  c.fillStyle = BG;
  c.fillRect(0, 0, W, H);
  grid(c, 64, 'rgba(239,233,221,0.05)');

  // fascia superiore
  c.fillStyle = ACCENT;
  c.fillRect(0, 0, W, 200);
  c.fillStyle = BG;
  c.font = '700 44px "Space Mono"';
  c.fillText('ACCESS // GRANTED', 70, 130);

  if (avatar) {
    const s = 680;
    const x = (W - s) / 2;
    const y = 290;
    c.save();
    c.beginPath();
    c.roundRect(x, y, s, s, 36);
    c.clip();
    c.drawImage(avatar, x, y, s, s);
    c.restore();
    c.strokeStyle = 'rgba(239,233,221,0.25)';
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(x, y, s, s, 36);
    c.stroke();
  }

  c.fillStyle = INK;
  c.font = '700 104px "Space Mono"';
  c.fillText('MRSKELE', 70, 1130);
  c.fillStyle = ACCENT;
  c.font = '400 34px "JetBrains Mono"';
  c.fillText('ETHICAL HACKING · GRAY HAT', 74, 1196);
  c.fillStyle = MUTED;
  c.fillText('github.com/MrSkelee', 74, 1250);

  // codice a barre decorativo
  let bx = 70;
  for (let i = 0; i < 46; i++) {
    const w = [3, 6, 9][(i * 7) % 3];
    c.fillStyle = i % 5 === 0 ? ACCENT : 'rgba(239,233,221,0.75)';
    c.fillRect(bx, 1330, w, 90);
    bx += w + 7;
  }
  c.fillStyle = MUTED;
  c.font = '400 26px "JetBrains Mono"';
  c.fillText('ID 127677552', 70, 1360 + 100);

  /* retro */
  const b = document.createElement('canvas');
  b.width = W;
  b.height = H;
  c = b.getContext('2d');
  c.fillStyle = BG;
  c.fillRect(0, 0, W, H);
  grid(c, 32, 'rgba(239,233,221,0.04)');
  c.fillStyle = ACCENT;
  c.font = '700 60px "Space Mono"';
  c.fillText('$ whoami', 80, 320);
  c.fillStyle = INK;
  c.font = '400 38px "JetBrains Mono"';
  ['ethical hacking', 'game modding', 'hardware hacking', 'open source'].forEach((t, i) => c.fillText(`> ${t}`, 80, 440 + i * 70));
  c.fillStyle = MUTED;
  c.font = '400 30px "JetBrains Mono"';
  c.fillText('trascinami ↓', 80, H - 120);

  /* laccio */
  const s = document.createElement('canvas');
  s.width = 1400;
  s.height = 192;
  c = s.getContext('2d');
  c.fillStyle = '#0f0f0f';
  c.fillRect(0, 0, s.width, s.height);
  c.fillStyle = ACCENT;
  c.font = '700 64px "Space Mono"';
  c.textBaseline = 'middle';
  c.fillText('MRSKELE  ▲  MRSKELE  ▲  ', 30, 100);

  return { front: f.toDataURL('image/png'), back: b.toDataURL('image/png'), strap: s.toDataURL('image/png') };
}
