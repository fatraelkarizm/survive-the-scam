import { QUIZ, COUNTRIES, LEVELS, RATING, DAYS, START } from './content.js';
import { DAY_COUNT, resolveDay, gameScore, scoreBand, quizScore, stats } from './engine.js';
import { DELETE_BY, GAME_VERSION } from './config.js';
import { newSessionId, sync } from './sync.js';
import { drawBadge } from './badge.js';
import { createWorld } from './world.js';
import { createVN } from './vn.js';

const $ = (id) => document.getElementById(id);
const panel = $('panel');
const body = $('panel-body');
const hud = $('hud');
const hint = $('hint');
const marker = $('marker');
const fade = $('fade');
const vnEl = $('vn');
const vn = createVN(vnEl);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const usd = (n) => `$${n.toLocaleString('en-US')}`;
const FRIENDS = ['aina', 'kai', 'lina'];

let world;
try {
  world = createWorld($('scene'));
} catch (err) {
  // No WebGL: the story still plays as a visual novel over a plain background.
  console.warn('3D disabled', err);
  document.body.classList.add('no3d');
}

let state;
function reset(keep = {}) {
  state = {
    session: newSessionId(), startedAt: new Date().toISOString(), step: 'intro', plays: 1,
    profile: {}, pre: {}, choices: {}, post: {}, rating: null, day: 0, ...keep,
  };
}

// ---------- data ----------

function row() {
  const s = stats(state.choices);
  const r = {
    session: state.session, version: GAME_VERSION, started_at: state.startedAt, play_number: state.plays,
    step: state.step, country: state.profile.country || '', level: state.profile.level || '',
  };
  QUIZ.forEach((q) => { r[`pre_${q.id}`] = state.pre[q.id] || ''; });
  r.pre_score = Object.keys(state.pre).length ? quizScore(state.pre) : '';
  DAYS.forEach((d) => { r[d.id] = state.choices[d.id] || ''; });
  r.d4_variant = state.choices.d3 ? resolveDay(3, state.choices).variant : '';
  r.game_score = gameScore(state.choices);
  r.savings_end = s.money;
  r.locks_end = s.security;
  QUIZ.forEach((q) => { r[`post_${q.id}`] = state.post[q.id] || ''; });
  r.post_score = Object.keys(state.post).length ? quizScore(state.post) : '';
  r.rating = state.rating ?? '';
  r.finished = state.step === 'finish' ? 1 : 0;
  return r;
}

function track(step) {
  state.step = step;
  sync(row());
}

// ---------- HUD, panels, transitions ----------

const LOCK = (on) => `<svg viewBox="0 0 24 24" class="lock ${on ? 'on' : ''}" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke-width="2.4"/></svg>`;

function renderHud() {
  const s = stats(state.choices);
  const d = DAYS[Math.min(state.day, DAY_COUNT - 1)];
  hud.innerHTML = `
    <div class="pill day">Day ${Math.min(state.day + 1, DAY_COUNT)}<small>/${DAY_COUNT} · ${d.weekday}</small></div>
    <div class="pill money ${s.money < START.money ? 'hurt' : ''}" title="Savings"><small>Savings</small>${usd(s.money)}</div>
    <div class="pill locks" title="Account security" aria-label="Security ${s.security} of ${START.security}">${[0, 1, 2].map((i) => LOCK(i < s.security)).join('')}</div>
    <div class="pill score" aria-label="Score ${gameScore(state.choices)}">★ ${gameScore(state.choices)}</div>`;
}

function float(text, kind) {
  const el = document.createElement('div');
  el.className = `float ${kind}`;
  el.textContent = text;
  const p = vnEl.hidden && world ? world.playerPos() : { x: window.innerWidth / 2, y: window.innerHeight * 0.28 };
  el.style.left = `${p.x}px`;
  el.style.top = `${p.y}px`;
  $('floats').appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

function showPanel(html, cls = '') {
  body.innerHTML = html;
  panel.className = `panel ${cls}`;
  panel.hidden = false;
  body.scrollTop = 0;
  world?.freeze(true);
  body.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
}

function hidePanel() {
  panel.hidden = true;
  world?.freeze(false);
}

async function fadeText(lines, mid) {
  fade.classList.add('on');
  await wait(450);
  for (const l of lines) {
    $('fade-text').innerHTML = l;
    await wait(1100);
  }
  mid?.();
  fade.classList.remove('on');
  await wait(350);
  $('fade-text').innerHTML = '';
}

async function playVN(beats) {
  hint.hidden = true;
  world?.freeze(true);
  const picked = await vn.play(beats);
  return picked;
}

function closeVN() {
  vn.close();
  world?.freeze(false);
}

// marker follows the active object on screen
(function trackMarker() {
  const p = world?.markerPos();
  marker.hidden = !p || !panel.hidden || !vnEl.hidden;
  if (p) {
    marker.style.left = `${p.x}px`;
    marker.style.top = `${p.y}px`;
  }
  requestAnimationFrame(trackMarker);
})();

// ---------- message cards shown inside scenes ----------

function itemCard(d) {
  return `<div class="scene ${d.kind}">
      <div class="scene-head"><span class="avatar" aria-hidden="true">${{ email: '@', sms: '!', note: '…' }[d.kind] || '✉'}</span>
      <div><strong>${h(d.from)}</strong>${d.meta ? `<small>${h(d.meta)}</small>` : ''}</div></div>
      ${d.lines.map((l) => `<p class="bubble">${h(l)}</p>`).join('')}
    </div>`;
}

const smsCard = (text) => `<div class="scene sms"><div class="scene-head"><span class="avatar" aria-hidden="true">!</span><div><strong>SMS</strong><small>just now</small></div></div><p class="bubble">${h(text)}</p></div>`;

// ---------- screens ----------

function quizFields(prefix) {
  return QUIZ.map((q, n) => `
    <fieldset class="q">
      <legend><span class="qn">${n + 1}</span>${h(q.text)}</legend>
      ${q.options.map((o) => `<label class="opt"><input type="radio" name="${prefix}_${q.id}" value="${o.id}" required><span>${h(o.label)}</span></label>`).join('')}
    </fieldset>`).join('');
}

function title() {
  hud.hidden = true;
  hint.hidden = true;
  showPanel(`
    <div class="title">
      <p class="kicker">A 5-minute scam survival story</p>
      <h1 tabindex="-1">Week One:<br>Survive the Scam</h1>
      <p class="lede">You just moved into your hostel room in Penang. Six days, six surprises, one senior buddy watching your back. Keep your savings and your accounts safe.</p>
      <ul class="pcl">
        <li class="p"><b>Pause.</b> Pressure is the red flag.</li>
        <li class="c"><b>Check.</b> Verify through a channel you found yourself.</li>
        <li class="l"><b>Lock.</b> Unique passwords, MFA on, never share the code.</li>
      </ul>
      <p class="consent">Anonymous: no names, no emails, no sign-in. Answers are used only for a USM CST339 course project and deleted by ${h(DELETE_BY)}. Pressing Play means you agree to take part.</p>
      <button class="btn primary big-btn" data-act="profile">Play</button>
      <p class="controls">Tap the floor to walk · WASD / arrows · tap or Space to continue dialogue</p>
    </div>`, 'title-panel');
}

function profile() {
  showPanel(`
    <form data-form="profile">
      <p class="kicker">Hostel check-in · optional</p>
      <h2 tabindex="-1">Welcome! Where are you from?</h2>
      <label class="field">Country
        <select name="country"><option value="">Skip</option>${COUNTRIES.map((c) => `<option>${h(c)}</option>`).join('')}</select>
      </label>
      <label class="field">Level of study
        <select name="level"><option value="">Skip</option>${LEVELS.map((c) => `<option>${h(c)}</option>`).join('')}</select>
      </label>
      <button class="btn primary">Check in</button>
    </form>`);
}

async function prologue() {
  hidePanel();
  await playVN([
    { say: 'Penang. Your first night in the hostel. The suitcase is still half packed.' },
    { show: 'aina', mood: 'happy' },
    { who: 'aina', say: 'Hey! You must be the new one. I\'m Aina, your senior buddy this semester.' },
    { who: 'aina', say: 'Quick warning before you unpack: the first week is when scammers love new students the most.' },
    { mood: 'worried', id: 'aina' },
    { who: 'aina', say: 'They pretend to be police, banks, even USM. And they are good at it.' },
    { mood: 'happy', id: 'aina' },
    { who: 'aina', say: 'So remember three words.' },
    { who: 'aina', tag: 'PAUSE', say: 'Pause. Pressure is the red flag.' },
    { who: 'aina', tag: 'CHECK', say: 'Check. Verify through a channel you found yourself.' },
    { who: 'aina', tag: 'LOCK', say: 'Lock. Unique passwords, MFA on, and never share the code.' },
    { who: 'aina', say: 'But first, let me see what you already know.' },
  ]);
  closeVN();
  preQuiz();
}

function preQuiz() {
  track('pre');
  showPanel(`
    <form data-form="pre">
      <p class="kicker">Aina's orientation check · 3 questions</p>
      <h2 tabindex="-1">What do you already know?</h2>
      <p class="muted">Pick "I'm not sure" if you don't know.</p>
      ${quizFields('pre')}
      <button class="btn primary">Done</button>
    </form>`);
}

async function afterPreQuiz() {
  hidePanel();
  if (state.plays === 1) {
    await playVN([
      { show: 'aina', mood: 'happy' },
      { who: 'aina', say: 'Okay, noted! Now settle in.' },
      { who: 'aina', say: 'Tap the floor to walk around, or use WASD. When something needs you, a marker will pop up.' },
      { who: 'aina', say: 'I\'ll check on you every day. Good luck, newbie!' },
      { hide: 'aina' },
    ]);
    closeVN();
  }
  startDay(0, true);
}

async function startDay(i, first) {
  state.day = i;
  const d = resolveDay(i, state.choices);
  hint.hidden = true;
  if (!first && world) {
    world.setTime('night');
    await wait(1200);
  }
  const lines = first ? [] : ['<span class="moon">☾</span> Night falls…'];
  lines.push(`<small>Day ${i + 1}</small>${d.weekday}`);
  await fadeText(lines, () => {
    world?.setTime('day');
    world?.resetPlayer();
    renderHud();
    hud.hidden = false;
    hidePanel();
  });
  track(`day${i}`);
  $('hint-text').textContent = d.cue;
  hint.hidden = false;
  if (world) world.setActive(d.spot, () => runDay(i));
  else runDay(i);
}

async function runDay(i) {
  world?.setActive(null);
  const d = resolveDay(i, state.choices);
  const c0 = d.cast;

  // 1. the scam (or situation) plays out
  const beats = [{ say: d.cue }];
  if (d.sms) beats.push({ item: smsCard(d.sms) }, { say: 'A one-time code. You never asked for one. Then the phone rings.' }, { item: '' });
  if (c0) {
    beats.push({ show: c0.who, mood: c0.mood, via: c0.via });
    d.lines.forEach((l) => beats.push({ who: c0.who, say: l }));
  } else {
    beats.push({ item: itemCard(d) });
  }
  beats.push({ say: d.prompt, wait: false }, { choice: d.choices.map((c) => ({ id: c.id, label: h(c.label) })) });
  const picked = await playVN(beats);

  // 2. apply the choice
  const before = stats(state.choices);
  state.choices[DAYS[i].id] = picked;
  const after = stats(state.choices);
  const c = d.choices.find((x) => x.id === picked);
  const good = c.points === 1;
  track(`result${i}`);
  renderHud();

  const effects = () => {
    world?.burst(good ? 'good' : 'bad');
    const dm = after.money - before.money;
    const ds = after.security - before.security;
    if (dm < 0) { world?.coins(14); float(`−${usd(-dm)}`, 'bad'); }
    if (dm > 0) float(`+${usd(dm)} recovered`, 'good');
    if (ds < 0) setTimeout(() => float('−1 lock', 'bad'), 400);
    if (ds > 0) setTimeout(() => float('+1 lock', 'good'), 400);
    if (good) setTimeout(() => float('+1 ★', 'good'), 800);
  };

  // 3. consequence, then Aina explains why
  const friendly = c0 && FRIENDS.includes(c0.who);
  const react = !c0 ? [] : [
    { mood: friendly ? (good ? 'happy' : 'worried') : (good ? 'angry' : 'smug'), id: c0.who },
    ...(!friendly && good ? [{ who: c0.who, say: '…Tch.' }] : []),
  ];
  const tagFor = { good: 'GOOD MOVE', mid: 'CLOSE, BUT…', bad: 'OUCH' };
  const last = i === DAY_COUNT - 1;
  const aina = [
    { item: '' },
    { show: 'aina', mood: good ? 'happy' : 'worried' },
    { who: 'aina', say: good ? 'Nice. That was the right call.' : c.outcome.tone === 'mid' ? 'Close, but not quite. Let me explain.' : 'Oof. Let\'s talk about what just happened.' },
    { who: 'aina', tag: 'RED FLAG', say: d.why.redFlag },
    { who: 'aina', tag: 'THE TRICK', say: d.why.trick.endsWith('.') ? d.why.trick : `${d.why.trick}.` },
    { who: 'aina', tag: 'RIGHT MOVE', say: d.why.rightMove },
    { who: 'aina', tag: 'THE RULE', say: d.why.rule },
  ];
  if (d.backHome) {
    aina.push(
      { item: `<div class="card home-card"><h3>Back home? Report here</h3><ul class="home">${d.backHome.map(([k, v]) => `<li><b>${h(k)}</b> ${h(v)}</li>`).join('')}</ul></div>` },
      { who: 'aina', say: 'And when you are back home, this is where to report.' },
      { item: '' },
    );
  }
  aina.push({ mood: 'happy', id: 'aina' }, { who: 'aina', say: last ? 'That\'s your whole first week. Let\'s see how you did.' : 'Get some sleep. Tomorrow is another day.' });

  await playVN([
    { who: 'you', say: c.label },
    ...react,
    { run: effects },
    { say: `${c.outcome.title}. ${c.outcome.text}`, tag: tagFor[c.outcome.tone] },
    ...(c0 ? [{ hide: c0.who }] : []),
    ...aina,
  ]);
  closeVN();
  if (last) score();
  else startDay(i + 1);
}

async function score() {
  hint.hidden = true;
  await fadeText(['<span class="moon">☀</span> Sunday morning'], () => world?.setTime('day'));
  track('score');
  const s = gameScore(state.choices);
  const b = scoreBand(s);
  await playVN([
    { show: 'aina', mood: s >= 4 ? 'happy' : 'worried' },
    { who: 'aina', say: b.aina },
  ]);
  closeVN();
  const st = stats(state.choices);
  const marks = DAYS.map((d, i) => {
    const ok = resolveDay(i, state.choices).choices.find((c) => c.id === state.choices[d.id])?.points;
    return `<li class="${ok ? 'ok' : 'no'}"><span>Day ${i + 1}</span>${ok ? '✓' : '✗'}</li>`;
  }).join('');
  showPanel(`
    <div class="center">
      <p class="kicker">Your week is over</p>
      <p class="big">${s}<span>/6</span></p>
      <h2 tabindex="-1" class="band">${h(b.name)}</h2>
      <p class="lede">${h(b.line)}</p>
      <div class="endstats">
        <div><small>Savings left</small><b>${usd(st.money)}</b></div>
        <div><small>Locks left</small><b>${st.security} / ${START.security}</b></div>
      </div>
      <ul class="marks">${marks}</ul>
      <button class="btn primary" data-act="post">Claim your badge</button>
      <p class="muted small">Answer 4 quick questions first, so we can see what the game taught.</p>
    </div>`);
}

function postQuiz() {
  track('post');
  showPanel(`
    <form data-form="post">
      <p class="kicker">Exit check · 4 questions</p>
      <h2 tabindex="-1">Same questions, one more time</h2>
      ${quizFields('post')}
      <fieldset class="q">
        <legend><span class="qn">4</span>${h(RATING.text)}</legend>
        <div class="rating">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rating" value="${n}" required><span>${n}</span></label>`).join('')}</div>
        <div class="rating-ends"><span>${h(RATING.low)}</span><span>${h(RATING.high)}</span></div>
      </fieldset>
      <button class="btn primary">Finish</button>
    </form>`);
}

function finish() {
  track('finish');
  const s = gameScore(state.choices);
  showPanel(`
    <div class="center">
      <p class="kicker">Thanks for playing</p>
      <h2 tabindex="-1">Your badge</h2>
      <img class="badge" id="badge" alt="Badge: ${s} out of 6, ${h(scoreBand(s).name)}">
      <div class="row">
        <a class="btn primary" id="dl" download="survive-the-scam-badge.png">Download badge</a>
        <button class="btn" data-act="share">Share the game</button>
      </div>
      <div class="card">
        <h3>Keep this in your pocket</h3>
        <ul class="pcl">
          <li class="p"><b>Pause.</b> Pressure is the red flag.</li>
          <li class="c"><b>Check.</b> Call back on a number you found yourself.</li>
          <li class="l"><b>Lock.</b> Unique passwords, MFA on, never share the code.</li>
        </ul>
        <p class="small">Scammed in Malaysia? Call <b>997</b> right away, then your bank.</p>
      </div>
      <button class="btn ghost" data-act="again">Play again</button>
    </div>`);
  drawBadge(document.createElement('canvas'), { score: s, band: scoreBand(s) }).then((url) => {
    $('badge').src = url;
    $('dl').href = url;
  });
}

// ---------- events ----------

panel.addEventListener('click', async (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  const act = t.dataset.act;
  if (act === 'profile') return profile();
  if (act === 'post') return postQuiz();
  if (act === 'again') {
    reset({ profile: state.profile, plays: state.plays + 1 });
    return preQuiz();
  }
  if (act === 'share') {
    const data = { title: 'Week One: Survive the Scam', text: 'Can you survive your first week in Penang without getting scammed?', url: location.href.split('?')[0] };
    if (navigator.share) return navigator.share(data).catch(() => {});
    await navigator.clipboard?.writeText(data.url);
    t.textContent = 'Link copied';
  }
});

panel.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const f = new FormData(form);
  const kind = form.dataset.form;
  if (kind === 'profile') {
    state.profile = { country: f.get('country'), level: f.get('level') };
    track('profile');
    return prologue();
  }
  QUIZ.forEach((q) => { state[kind][q.id] = f.get(`${kind}_${q.id}`); });
  if (kind === 'pre') return afterPreQuiz();
  state.rating = Number(f.get('rating'));
  return finish();
});

$('hint-go').addEventListener('click', () => {
  if (world) world.walkToActive();
  else runDay(state.day);
});

reset();
title();
