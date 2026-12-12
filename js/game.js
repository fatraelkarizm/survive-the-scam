import { QUIZ, COUNTRIES, LEVELS, RATING, DAYS } from './content.js';
import { DAY_COUNT, resolveDay, gameScore, scoreBand, quizScore } from './engine.js';
import { DELETE_BY, GAME_VERSION } from './config.js';
import { newSessionId, sync } from './sync.js';
import { drawBadge } from './badge.js';

const app = document.getElementById('app');
let state;

function reset() {
  state = { session: newSessionId(), startedAt: new Date().toISOString(), step: 'intro', plays: 1, profile: {}, pre: {}, choices: {}, post: {}, rating: null };
}

// ---------- data ----------

function row() {
  const d4 = state.choices.d3 ? resolveDay(3, state.choices).variant : '';
  const r = {
    session: state.session,
    version: GAME_VERSION,
    started_at: state.startedAt,
    play_number: state.plays,
    step: state.step,
    country: state.profile.country || '',
    level: state.profile.level || '',
  };
  QUIZ.forEach((q) => { r[`pre_${q.id}`] = state.pre[q.id] || ''; });
  r.pre_score = Object.keys(state.pre).length ? quizScore(state.pre) : '';
  DAYS.forEach((d) => { r[d.id] = state.choices[d.id] || ''; });
  r.d4_variant = d4;
  r.game_score = gameScore(state.choices);
  QUIZ.forEach((q) => { r[`post_${q.id}`] = state.post[q.id] || ''; });
  r.post_score = Object.keys(state.post).length ? quizScore(state.post) : '';
  r.rating = state.rating ?? '';
  r.finished = state.step === 'finish' ? 1 : 0;
  return r;
}

function go(step) {
  state.step = step;
  if (step !== 'intro') sync(row());
  render();
}

// ---------- views ----------

const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function progress(dayIndex) {
  const segs = DAYS.map((d, i) => {
    const cls = i < dayIndex ? 'done' : i === dayIndex ? 'now' : '';
    return `<span class="seg ${cls}" title="Day ${i + 1}"></span>`;
  }).join('');
  return `<div class="progress" aria-label="Day ${dayIndex + 1} of ${DAY_COUNT}">${segs}</div>`;
}

function quizFields(prefix) {
  return QUIZ.map((q, n) => `
    <fieldset class="q">
      <legend><span class="qn">${n + 1}</span>${h(q.text)}</legend>
      ${q.options.map((o) => `
        <label class="opt"><input type="radio" name="${prefix}_${q.id}" value="${o.id}" required><span>${h(o.label)}</span></label>
      `).join('')}
    </fieldset>`).join('');
}

const VIEWS = {
  intro: () => `
    <section class="screen intro">
      <p class="kicker">A 5-minute scam survival game</p>
      <h1 tabindex="-1">Week One:<br>Survive the Scam</h1>
      <p class="lede">You've just landed in Penang for your first week at USM. Six days, six messages, six decisions. Some of them are scams.</p>
      <ul class="pcl" aria-label="Key message">
        <li class="p"><b>Pause.</b> Pressure is the red flag.</li>
        <li class="c"><b>Check.</b> Verify through a channel you found yourself.</li>
        <li class="l"><b>Lock.</b> Unique passwords, MFA on, never share the code.</li>
      </ul>
      <p class="consent">This game is anonymous: no names, no emails, no sign-in. Your answers are used only for a USM CST339 course project and are deleted by ${h(DELETE_BY)}. By pressing Start you agree to take part.</p>
      <button class="btn primary" data-go="profile">Start</button>
    </section>`,

  profile: () => `
    <form class="screen" data-form="profile">
      <p class="kicker">Before you start · optional</p>
      <h2 tabindex="-1">A bit about you</h2>
      <label class="field">Where are you from?
        <select name="country"><option value="">Skip</option>${COUNTRIES.map((c) => `<option>${h(c)}</option>`).join('')}</select>
      </label>
      <label class="field">Level of study
        <select name="level"><option value="">Skip</option>${LEVELS.map((c) => `<option>${h(c)}</option>`).join('')}</select>
      </label>
      <button class="btn primary">Next</button>
    </form>`,

  pre: () => `
    <form class="screen" data-form="pre">
      <p class="kicker">Warm-up · 3 questions</p>
      <h2 tabindex="-1">What do you already know?</h2>
      <p class="muted">No pressure. Pick "I'm not sure" if you don't know.</p>
      ${quizFields('pre')}
      <button class="btn primary">Begin Day 1</button>
    </form>`,

  day: (i) => {
    const d = resolveDay(i, state.choices);
    return `
    <section class="screen">
      ${progress(i)}
      <p class="kicker">Day ${i + 1} · ${d.weekday} <span class="chip ${d.topic.toLowerCase()}">${d.topic}</span></p>
      <div class="scene ${d.kind}">
        <div class="scene-head">
          <span class="avatar" aria-hidden="true">${{ call: '☎', chat: '✉', email: '@', sms: '!', note: '…' }[d.kind]}</span>
          <div><strong>${h(d.from)}</strong>${d.meta ? `<small>${h(d.meta)}</small>` : ''}</div>
        </div>
        ${d.lines.map((l) => `<p class="bubble">${h(l)}</p>`).join('')}
      </div>
      <h2 tabindex="-1" class="prompt">${h(d.prompt)}</h2>
      <div class="choices">
        ${d.choices.map((c) => `<button class="btn choice" data-choice="${c.id}">${h(c.label)}</button>`).join('')}
      </div>
    </section>`;
  },

  result: (i) => {
    const d = resolveDay(i, state.choices);
    const c = d.choices.find((x) => x.id === state.choices[d.id]);
    const last = i === DAY_COUNT - 1;
    return `
    <section class="screen">
      ${progress(i)}
      <div class="outcome ${c.outcome.tone}">
        <p class="kicker">${c.points ? '+1 point' : 'No point this time'}</p>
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
        ${d.backHome ? `
          <h4>Back home? Report here</h4>
          <ul class="home">${d.backHome.map(([k, v]) => `<li><b>${h(k)}</b> ${h(v)}</li>`).join('')}</ul>` : ''}
      </div>
      <button class="btn primary" data-go="${last ? 'score' : `day${i + 1}`}">${last ? 'See your score' : `Day ${i + 2} →`}</button>
    </section>`;
  },

  score: () => {
    const s = gameScore(state.choices);
    const b = scoreBand(s);
    const marks = DAYS.map((d, i) => {
      const day = resolveDay(i, state.choices);
      const ok = day.choices.find((c) => c.id === state.choices[d.id])?.points;
      return `<li class="${ok ? 'ok' : 'no'}"><span>Day ${i + 1}</span>${ok ? '✓' : '✗'}</li>`;
    }).join('');
    return `
    <section class="screen center">
      <p class="kicker">Your week is over</p>
      <p class="big">${s}<span>/6</span></p>
      <h2 tabindex="-1" class="band">${h(b.name)}</h2>
      <p class="lede">${h(b.line)}</p>
      <ul class="marks">${marks}</ul>
      <button class="btn primary" data-go="post">Get your badge</button>
      <p class="muted small">Answer 4 quick questions first, so we can see what the game taught.</p>
    </section>`;
  },

  post: () => `
    <form class="screen" data-form="post">
      <p class="kicker">Last step · 4 questions</p>
      <h2 tabindex="-1">Same questions, one more time</h2>
      ${quizFields('post')}
      <fieldset class="q">
        <legend><span class="qn">4</span>${h(RATING.text)}</legend>
        <div class="rating">
          ${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rating" value="${n}" required><span>${n}</span></label>`).join('')}
        </div>
        <div class="rating-ends"><span>${h(RATING.low)}</span><span>${h(RATING.high)}</span></div>
      </fieldset>
      <button class="btn primary">Finish</button>
    </form>`,

  finish: () => `
    <section class="screen center">
      <p class="kicker">Thanks for playing</p>
      <h2 tabindex="-1">Your badge</h2>
      <img class="badge" id="badge" alt="Badge: ${gameScore(state.choices)} out of 6, ${h(scoreBand(gameScore(state.choices)).name)}">
      <div class="row">
        <a class="btn primary" id="dl" download="survive-the-scam-badge.png">Download badge</a>
        <button class="btn" data-share>Share the game</button>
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
      <button class="btn ghost" data-again>Play again</button>
    </section>`,
};

function render() {
  const step = state.step;
  let html;
  if (step.startsWith('day')) html = VIEWS.day(Number(step.slice(3)));
  else if (step.startsWith('result')) html = VIEWS.result(Number(step.slice(6)));
  else html = VIEWS[step]();
  app.innerHTML = html;
  window.scrollTo(0, 0);
  app.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });

  if (step === 'finish') {
    const s = gameScore(state.choices);
    drawBadge(document.createElement('canvas'), { score: s, band: scoreBand(s) }).then((url) => {
      document.getElementById('badge').src = url;
      document.getElementById('dl').href = url;
    });
  }
}

// ---------- events ----------

app.addEventListener('click', async (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;

  if (t.dataset.go) return go(t.dataset.go);

  if (t.dataset.choice) {
    const i = Number(state.step.slice(3));
    state.choices[DAYS[i].id] = t.dataset.choice;
    return go(`result${i}`);
  }

  if (t.hasAttribute('data-again')) {
    const { profile, plays } = state;
    reset();
    Object.assign(state, { profile, plays: plays + 1 });
    return go('pre');
  }

  if (t.hasAttribute('data-share')) {
    const data = { title: 'Week One: Survive the Scam', text: 'Can you survive your first week in Penang without getting scammed?', url: location.href.split('?')[0] };
    if (navigator.share) return navigator.share(data).catch(() => {});
    await navigator.clipboard?.writeText(data.url);
    t.textContent = 'Link copied';
  }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const f = new FormData(form);
  const kind = form.dataset.form;

  if (kind === 'profile') {
    state.profile = { country: f.get('country'), level: f.get('level') };
    return go('pre');
  }
  if (kind === 'pre' || kind === 'post') {
    QUIZ.forEach((q) => { state[kind][q.id] = f.get(`${kind}_${q.id}`); });
    if (kind === 'post') {
      state.rating = Number(f.get('rating'));
      return go('finish');
    }
    return go('day0');
  }
});

reset();
render();
