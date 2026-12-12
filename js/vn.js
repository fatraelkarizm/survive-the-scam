// Minimal visual-novel runner: plays a list of beats (lines, sprites, item
// cards, choices) and resolves with the id of the last choice made.
import { CAST, portrait } from './cast.js';

const SPEED = 18; // ms per character

export function createVN(root) {
  root.innerHTML = `
    <div class="vn-stage"></div>
    <div class="vn-item"></div>
    <div class="vn-choices" role="group"></div>
    <div class="vn-box" aria-live="polite">
      <div class="vn-name"></div>
      <span class="vn-tag"></span>
      <p class="vn-text"></p>
      <span class="vn-next" aria-hidden="true">▼</span>
    </div>`;
  const stage = root.querySelector('.vn-stage');
  const item = root.querySelector('.vn-item');
  const choices = root.querySelector('.vn-choices');
  const box = root.querySelector('.vn-box');
  const nameEl = root.querySelector('.vn-name');
  const tagEl = root.querySelector('.vn-tag');
  const textEl = root.querySelector('.vn-text');
  const sprites = new Map();

  let advance = null; // resolves the current wait
  let readyAt = 0;

  // A tap right after a line finishes is usually the tail of a double-tap: ignore it.
  const go = () => {
    if (box.classList.contains('ready') && performance.now() - readyAt < 200) return;
    advance?.();
  };
  box.addEventListener('click', go);
  stage.addEventListener('click', go);
  item.addEventListener('click', go);
  window.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === ' ' || e.key === 'Enter') {
      if (e.target.closest?.('button')) return;
      e.preventDefault();
      go();
    }
    if (/^[1-4]$/.test(e.key)) choices.querySelectorAll('button')[Number(e.key) - 1]?.click();
  });

  function show(id, { mood = 'neutral', via, pos = 'center' } = {}) {
    let el = sprites.get(id);
    if (!el) {
      el = document.createElement('div');
      el.className = 'sprite enter';
      stage.appendChild(el);
      sprites.set(id, el);
    }
    el.dataset.pos = pos;
    el.classList.toggle('via-call', via === 'call');
    el.classList.toggle('via-chat', via === 'chat');
    el.innerHTML = portrait(id, mood) + (via ? `<span class="via">${via === 'call' ? '☎ On the phone' : '✉ Messaging you'}</span>` : '');
    el.dataset.mood = mood;
  }

  function hide(id) {
    const el = sprites.get(id);
    if (!el) return;
    sprites.delete(id);
    el.classList.add('leave');
    setTimeout(() => el.remove(), 400);
  }

  // wait=false: resolve as soon as the text is shown (used right before a choice menu)
  function say(who, text, tag, wait = true) {
    const c = CAST[who];
    nameEl.textContent = who === 'you' ? 'You' : c ? c.name : '';
    nameEl.style.background = who === 'you' ? '#16151b' : c ? c.color : 'transparent';
    nameEl.hidden = who === 'narrator';
    box.classList.toggle('narrator', who === 'narrator');
    box.classList.toggle('thought', who === 'you');
    tagEl.textContent = tag || '';
    tagEl.hidden = !tag;
    sprites.forEach((el, id) => {
      el.classList.toggle('dim', who !== 'narrator' && who !== 'you' && id !== who);
      el.classList.remove('talking');
    });
    const speaker = sprites.get(who);

    return new Promise((resolve) => {
      let i = 0;
      textEl.textContent = '';
      box.classList.remove('ready');
      speaker?.classList.add('talking');
      const timer = setInterval(() => {
        i += 1;
        textEl.textContent = text.slice(0, i);
        if (i >= text.length) finish();
      }, SPEED);
      function finish() {
        clearInterval(timer);
        textEl.textContent = text;
        speaker?.classList.remove('talking');
        if (!wait) { advance = null; resolve(); return; }
        box.classList.add('ready');
        readyAt = performance.now();
        advance = () => { advance = null; resolve(); };
      }
      advance = finish; // first tap completes the line, second tap moves on
    });
  }

  function choose(options) {
    box.classList.remove('ready');
    root.classList.add('choosing');
    return new Promise((resolve) => {
      choices.innerHTML = options.map((o, n) => `<button class="vn-choice" data-id="${o.id}"><kbd>${n + 1}</kbd>${o.label}</button>`).join('');
      choices.querySelector('button')?.focus({ preventScroll: true });
      choices.onclick = (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        choices.innerHTML = '';
        choices.onclick = null;
        root.classList.remove('choosing');
        resolve(b.dataset.id);
      };
    });
  }

  async function play(beats) {
    root.hidden = false;
    let picked = null;
    for (const b of beats) {
      if (b.show) show(b.show, b);
      else if (b.mood) { const el = sprites.get(b.id); if (el) show(b.id, { mood: b.mood, via: el.classList.contains('via-call') ? 'call' : el.classList.contains('via-chat') ? 'chat' : undefined, pos: el.dataset.pos }); }
      else if (b.hide) hide(b.hide);
      else if ('item' in b) { item.innerHTML = b.item || ''; item.classList.toggle('on', !!b.item); }
      else if (b.say) await say(b.who || 'narrator', b.say, b.tag, b.wait !== false);
      else if (b.choice) picked = await choose(b.choice);
      else if (b.run) await b.run(picked);
    }
    return picked;
  }

  function close() {
    root.hidden = true;
    item.innerHTML = '';
    item.classList.remove('on');
    sprites.forEach((el) => el.remove());
    sprites.clear();
  }

  return { play, close };
}
