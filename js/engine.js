// Pure game rules: no DOM, so they can be tested with `node --test`.
import { DAYS, QUIZ, BANDS } from './content.js';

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
