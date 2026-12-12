// Pure game rules: no DOM, so they can be tested with `node --test`.
import { DAYS, QUIZ, BANDS, START } from './content.js';

export const DAY_COUNT = DAYS.length;

// Returns the day's content with any branch (Day 4) resolved from earlier choices.
export function resolveDay(index, choices) {
  const day = DAYS[index];
  if (!day.branchOn) return day;
  const { day: dep, choice, ifMatch, otherwise } = day.branchOn;
  const variant = choices[dep] === choice ? ifMatch : otherwise;
  return { ...day, ...day.variants[variant], variant };
}

export function choicePoints(day, choiceId) {
  const c = day.choices.find((x) => x.id === choiceId);
  if (!c) throw new Error(`Unknown choice ${choiceId} on ${day.id}`);
  return c.points;
}

export function gameScore(choices) {
  let score = 0;
  DAYS.forEach((d, i) => {
    if (choices[d.id]) score += choicePoints(resolveDay(i, choices), choices[d.id]);
  });
  return score;
}

export function scoreBand(score) {
  return BANDS.find((b) => score >= b.min);
}

export function quizScore(answers) {
  return QUIZ.reduce((n, q) => n + (answers[q.id] === q.correct ? 1 : 0), 0);
}

// Savings (RM) and security locks after the choices so far.
export function stats(choices) {
  let money = START.money;
  let security = START.security;
  DAYS.forEach((d, i) => {
    if (!choices[d.id]) return;
    const e = resolveDay(i, choices).choices.find((c) => c.id === choices[d.id]).effect || {};
    money = Math.max(0, money + (e.money || 0));
    security = Math.min(START.security, Math.max(0, security + (e.security || 0)));
    if (e.recover) money += Math.round((START.money - money) * e.recover);
  });
  return { money, security };
}
