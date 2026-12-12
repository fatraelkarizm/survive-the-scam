import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAYS, QUIZ } from '../js/content.js';
import { resolveDay, gameScore, scoreBand, quizScore, stats } from '../js/engine.js';

const best = { d1: 'hangup', d2: 'report', d3: 'check', d4: 'unique', d5: 'hangup', d6: 'report' };

test('perfect run scores 6 and is Scam-proof', () => {
  assert.equal(gameScore(best), 6);
  assert.equal(scoreBand(6).name, 'Scam-proof');
});

test('score bands match the plan: 6, 4-5, 0-3', () => {
  assert.equal(scoreBand(5).name, 'Almost there');
  assert.equal(scoreBand(4).name, 'Almost there');
  assert.equal(scoreBand(3).name, 'Play again');
  assert.equal(scoreBand(0).name, 'Play again');
});

test('Day 4 shows the takeover version only after logging in on Day 3', () => {
  assert.equal(resolveDay(3, { d3: 'login' }).variant, 'takeover');
  assert.equal(resolveDay(3, { d3: 'check' }).variant, 'reuse');
  assert.equal(resolveDay(3, { d3: 'forward' }).variant, 'reuse');
});

test('takeover branch can still earn the Day 4 point', () => {
  const run = { ...best, d3: 'login', d4: 'resetall' };
  assert.equal(gameScore(run), 5);
});

test('every day (and every Day 4 version) has exactly one 1-point choice', () => {
  const versions = DAYS.flatMap((d) => (d.variants ? Object.values(d.variants) : [d]));
  for (const v of versions) {
    assert.equal(v.choices.filter((c) => c.points === 1).length, 1);
  }
});

test('quiz scoring counts correct answers', () => {
  const all = Object.fromEntries(QUIZ.map((q) => [q.id, q.correct]));
  assert.equal(quizScore(all), 3);
  assert.equal(quizScore({ q1: 'x', q2: 'b', q3: 'a' }), 1);
});

test('perfect run keeps all savings and locks', () => {
  assert.deepEqual(stats(best), { money: 2000, security: 3 });
});

test('savings never go below zero, and reporting on Day 6 recovers half the loss', () => {
  const worst = { d1: 'obey', d2: 'accept', d3: 'login', d4: 'resetone', d5: 'readout', d6: 'quiet' };
  assert.deepEqual(stats(worst), { money: 0, security: 0 });
  assert.equal(stats({ ...worst, d6: 'report' }).money, 1000);
});

test('security cannot rise above the starting 3 locks', () => {
  assert.equal(stats({ d3: 'check', d4: 'unique' }).security, 3);
  assert.equal(stats({ d3: 'login', d4: 'resetall' }).security, 3);
});

test('every speaking character in the days exists in the cast', async () => {
  const { CAST } = await import('../js/cast.js');
  const versions = DAYS.flatMap((d) => (d.variants ? Object.values(d.variants) : [d]));
  for (const v of versions) if (v.cast) assert.ok(CAST[v.cast.who], v.cast.who);
});
