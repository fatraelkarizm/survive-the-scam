// Draws the shareable finish badge as a 1080×1080 PNG.
const C = { ink: '#16151b', paper: '#f6f2ea', pause: '#f0a43a', check: '#3b74f0', lock: '#22a06b' };

export async function drawBadge(canvas, { score, band }) {
  await document.fonts?.ready;
  const s = 1080;
  canvas.width = s;
  canvas.height = s;
  const g = canvas.getContext('2d');
  const head = '"Bricolage Grotesque", system-ui, sans-serif';

  g.fillStyle = C.ink;
  g.fillRect(0, 0, s, s);

  // three stripes: Pause / Check / Lock
  [C.pause, C.check, C.lock].forEach((col, i) => {
    g.fillStyle = col;
    g.fillRect(0, s - 120 + i * 40, s, 40);
  });

  g.fillStyle = C.paper;
  g.textAlign = 'center';
  g.font = `600 44px ${head}`;
  g.fillText('WEEK ONE: SURVIVE THE SCAM', s / 2, 150);

  g.font = `800 300px ${head}`;
  g.fillText(`${score}/6`, s / 2, 500);

  g.font = `700 92px ${head}`;
  g.fillStyle = score === 6 ? C.lock : score >= 4 ? C.pause : C.paper;
  g.fillText(band.name, s / 2, 650);

  g.font = `600 64px ${head}`;
  const words = [['Pause.', C.pause], ['Check.', C.check], ['Lock.', C.lock]];
  const gap = 28;
  const widths = words.map(([w]) => g.measureText(w).width);
  let x = s / 2 - (widths.reduce((a, b) => a + b) + gap * 2) / 2;
  g.textAlign = 'left';
  words.forEach(([w, col], i) => {
    g.fillStyle = col;
    g.fillText(w, x, 820);
    x += widths[i] + gap;
  });

  return canvas.toDataURL('image/png');
}
