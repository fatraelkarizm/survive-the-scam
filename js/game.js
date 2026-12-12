import { QUIZ, COUNTRIES, LEVELS, RATING, DAYS, START } from './content.js';
import { DAY_COUNT, resolveDay, gameScore, scoreBand, quizScore, stats } from './engine.js';
import { DELETE_BY, GAME_VERSION } from './config.js';
import { newSessionId, sync } from './sync.js';
import { drawBadge } from './badge.js';
import { createWorld } from './world.js';

const $ = (id) => document.getElementById(id);
const panel = $('panel');
const body = $('panel-body');
const hud = $('hud');
const hint = $('hint');
const marker = $('marker');
const fade = $('fade');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rm = (n) => `RM ${n.toLocaleString('en-MY')}`;

let world;
try {
  world = createWorld($('scene'));
} catch (err) {
  // No WebGL: the game still works as panels over a plain background.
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

// ---------- UI pieces ----------

const LOCK = (on) => `<svg viewBox="0 0 24 24" class="lock ${on ? 'on' : ''}" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke-width="2.4"/></svg>`;

function renderHud() {
  const s = stats(state.choices);
  const score = gameScore(state.choices);
  const d = DAYS[Math.min(state.day, DAY_COUNT - 1)];
  hud.innerHTML = `
    <div class="pill day">Day ${Math.min(state.day + 1, DAY_COUNT)}<small>/${DAY_COUNT} · ${d.weekday}</small></div>
    <div class="pill money ${s.money < START.money ? 'hurt' : ''}" title="Savings"><small>Savings</small>${rm(s.money)}</div>
    <div class="pill locks" title="Account security" aria-label="Security ${s.security} of ${START.security}">${[0, 1, 2].map((i) => LOCK(i < s.security)).join('')}</div>
    <div class="pill score" aria-label="Score ${score}">★ ${score}</div>`;
}

function float(text, kind) {
  if (!world) return;
  const p = world.playerPos();
  const el = document.createElement('div');
  el.className = `float ${kind}`;
  el.textContent = text;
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

function showHint(text, withGo) {
  $('hint-text').textContent = text;
  $('hint-go').hidden = !withGo;
  hint.hidden = false;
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

// marker follows the active object on screen
(function trackMarker() {
  const p = world?.markerPos();
  marker.hidden = !p || !panel.hidden;
  if (p) {
    marker.style.left = `${p.x}px`;
    marker.style.top = `${p.y}px`;
  }
  requestAnimationFrame(trackMarker);
})();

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
      <p class="kicker">A 5-minute scam survival game</p>
      <h1 tabindex="-1">Week One:<br>Survive the Scam</h1>
      <p class="lede">You just moved into your hostel room in Penang. Six days, six surprises. Keep your savings and your accounts safe.</p>
      <ul class="pcl">
        <li class="p"><b>Pause.</b> Pressure is the red flag.</li>
        <li class="c"><b>Check.</b> Verify through a channel you found yourself.</li>
        <li class="l"><b>Lock.</b> Unique passwords, MFA on, never share the code.</li>
      </ul>
      <p class="consent">Anonymous: no names, no emails, no sign-in. Answers are used only for a USM CST339 course project and deleted by ${h(DELETE_BY)}. Pressing Play means you agree to take part.</p>
      <button class="btn primary big-btn" data-act="profile">Play</button>
      <p class="controls">Tap the floor to walk · or use WASD / arrow keys</p>
    </div>`, 'title-panel');
}

function profile() {
  showPanel(`
    <form data-form="profile">
      <p class="kicker">Check-in · optional</p>
      <h2 tabindex="-1">Welcome to the hostel</h2>
      <label class="field">Where are you from?
        <select name="country"><option value="">Skip</option>${COUNTRIES.map((c) => `<option>${h(c)}</option>`).join('')}</select>
      </label>
      <label class="field">Level of study
        <select name="level"><option value="">Skip</option>${LEVELS.map((c) => `<option>${h(c)}</option>`).join('')}</select>
      </label>
      <button class="btn primary">Next</button>
    </form>`);
}

function preQuiz() {
  track('pre');
  showPanel(`
    <form data-form="pre">
      <p class="kicker">Orientation check · 3 questions</p>
      <h2 tabindex="-1">What do you already know?</h2>
      <p class="muted">Pick "I'm not sure" if you don't know.</p>
      ${quizFields('pre')}
      <button class="btn primary">Move in →</button>
    </form>`);
}

async function startDay(i, first) {
  state.day = i;
  const d = resolveDay(i, state.choices);
  hint.hidden = true;
  if (!first && world) {
    panel.hidden = true;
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
  showHint(d.cue, true);
  if (world) world.setActive(d.spot, () => scenario(i));
  else scenario(i);
}

const ICON = { call: '☎', chat: '✉', email: '@', sms: '!', note: '…' };

function scenario(i) {
  hint.hidden = true;
  world?.setActive(null);
  const d = resolveDay(i, state.choices);
  const frame = d.spot === 'laptop' ? 'laptop' : d.spot === 'door' ? 'door' : 'phone';
  showPanel(`
    <p class="kicker">Day ${i + 1} · ${d.weekday} <span class="chip ${d.topic.toLowerCase()}">${d.topic}</span></p>
    <div class="device ${frame}">
      <div class="scene ${d.kind}">
        <div class="scene-head">
          <span class="avatar" aria-hidden="true">${ICON[d.kind]}</span>
          <div><strong>${h(d.from)}</strong>${d.meta ? `<small>${h(d.meta)}</small>` : ''}</div>
        </div>
        ${d.lines.map((l, n) => `<p class="bubble" style="animation-delay:${0.15 + n * 0.45}s">${h(l)}</p>`).join('')}
      </div>
    </div>
    <h2 tabindex="-1" class="prompt">${h(d.prompt)}</h2>
    <div class="choices">
      ${d.choices.map((c, n) => `<button class="btn choice" data-choice="${c.id}"><kbd>${n + 1}</kbd>${h(c.label)}</button>`).join('')}
    </div>`, 'scenario-panel');
}

async function choose(i, choiceId) {
  const before = stats(state.choices);
  state.choices[DAYS[i].id] = choiceId;
  const after = stats(state.choices);
  const d = resolveDay(i, state.choices);
  const c = d.choices.find((x) => x.id === choiceId);
  hidePanel();
  world?.freeze(true);
  renderHud();

  const good = c.points === 1;
  world?.burst(good ? 'good' : 'bad');
  const dm = after.money - before.money;
  const ds = after.security - before.security;
  if (dm < 0) { world?.coins(14); float(`−${rm(-dm)}`, 'bad'); }
  if (dm > 0) float(`+${rm(dm)} recovered`, 'good');
  if (ds < 0) setTimeout(() => float('−1 lock', 'bad'), 350);
  if (ds > 0) setTimeout(() => float('+1 lock', 'good'), 350);
  if (good) float('+1 ★', 'good');
  await wait(1300);
  result(i);
}

function result(i) {
  track(`result${i}`);
  const d = resolveDay(i, state.choices);
  const c = d.choices.find((x) => x.id === state.choices[d.id]);
  const last = i === DAY_COUNT - 1;
  showPanel(`
    <div class="outcome ${c.outcome.tone}">
      <p class="kicker">${c.points ? '+1 star' : 'No star this time'}</p>
      <h2 tabindex="-1">${h(c.outcome.title)}</h2>
      <p>${h(c.outcome.text)}</p>
    </div>
    <div class="why">
      <h3>Why?</h3>
      <dl>
        <dt>The red flag</dt><dd>${h(d.why.redFlag)}</dd>
        <dt>The trick</dt><dd>${h(d.why.trick)}</dd>
        <dt>The right move</dt><dd>${h(d.why.rightMove)}</dd>
        <dt>The rule</dt><dd>${h(d.why.rule)}</dd>
      </dl>
      ${d.backHome ? `<h4>Back home? Report here</h4><ul class="home">${d.backHome.map(([k, v]) => `<li><b>${h(k)}</b> ${h(v)}</li>`).join('')}</ul>` : ''}
    </div>
    <button class="btn primary" data-act="${last ? 'score' : 'next'}">${last ? 'End of the week →' : 'Go to sleep 🌙'}</button>`);
}

async function score() {
  hint.hidden = true;
  await fadeText(['<span class="moon">☀</span> Sunday morning'], () => world?.setTime('day'));
  track('score');
  const s = gameScore(state.choices);
  const b = scoreBand(s);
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
        <div><small>Savings left</small><b>${rm(st.money)}</b></div>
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
  if (t.dataset.choice) return choose(state.day, t.dataset.choice);
  if (act === 'profile') return profile();
  if (act === 'next') return startDay(state.day + 1);
  if (act === 'score') return score();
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
    return preQuiz();
  }
  QUIZ.forEach((q) => { state[kind][q.id] = f.get(`${kind}_${q.id}`); });
  if (kind === 'pre') return startDay(0, true);
  state.rating = Number(f.get('rating'));
  return finish();
});

// number keys pick a choice
window.addEventListener('keydown', (e) => {
  if (panel.hidden || !/^[1-3]$/.test(e.key)) return;
  body.querySelectorAll('[data-choice]')[Number(e.key) - 1]?.click();
});

$('hint-go').addEventListener('click', () => {
  if (world) world.walkToActive();
  else scenario(state.day);
});

reset();
title();
