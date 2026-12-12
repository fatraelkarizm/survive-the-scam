// Writes docs/CONTENT.md from js/content.js so P1 can fact-check the exact game text.
// Run: npm run content
import { writeFileSync } from 'node:fs';
import { QUIZ, DAYS, BANDS, RATING } from '../js/content.js';

const out = [];
const p = (s = '') => out.push(s);

p('# Game script');
p();
p('Generated from `js/content.js` by `npm run content`. Do not edit by hand: change `content.js` and regenerate.');
p();
p('**For P1:** check every "rule" line, law, number and piece of password advice. Mark issues in the group chat with the day and line.');
p();
p('## Start and end questions');
p();
QUIZ.forEach((q, i) => {
  p(`${i + 1}. **${q.text}** _(Gartner: ${q.gartner})_`);
  q.options.forEach((o) => p(`   - ${o.label}${o.id === q.correct ? ' ✓' : ''}`));
});
p();
p(`Rating: ${RATING.text} (1 = ${RATING.low}, 5 = ${RATING.high})`);

const dayBlock = (d) => {
  p(`**${d.from}**${d.meta ? ` · ${d.meta}` : ''}`);
  p();
  p(d.lines.map((l) => `> ${l}`).join('\n>\n'));
  p();
  p(`_${d.prompt}_`);
  p();
  p('| Choice | Points | Consequence |');
  p('|---|---|---|');
  d.choices.forEach((c) => p(`| ${c.label} | ${c.points} | **${c.outcome.title}.** ${c.outcome.text} |`));
  p();
};

DAYS.forEach((d, i) => {
  p();
  p(`## Day ${i + 1} · ${d.weekday} · ${d.topic}`);
  p();
  if (d.variants) {
    Object.entries(d.variants).forEach(([k, v]) => {
      p(`### Version: ${k}${k === d.branchOn.ifMatch ? ` (if Day 3 = "${d.branchOn.choice}")` : ' (everyone else)'}`);
      p();
      dayBlock(v);
    });
  } else dayBlock(d);
  p('**Why screen**');
  p();
  p(`- Red flag: ${d.why.redFlag}`);
  p(`- Trick: ${d.why.trick}`);
  p(`- Right move: ${d.why.rightMove}`);
  p(`- Rule: ${d.why.rule}`);
  if (d.backHome) {
    p();
    p('**Back home**');
    p();
    d.backHome.forEach(([k, v]) => p(`- ${k}: ${v}`));
    p('- Pakistan: _to confirm_');
  }
});

p();
p('## Score bands');
p();
BANDS.forEach((b) => p(`- **${b.name}** (${b.min === 6 ? '6' : b.min === 4 ? '4–5' : '0–3'}): ${b.line}`));
p();

writeFileSync(new URL('../docs/CONTENT.md', import.meta.url), out.join('\n'));
console.log('docs/CONTENT.md written');
