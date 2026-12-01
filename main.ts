// The Dinner Table Argument Line — make.fun bounty entry.
// Writes one sharp, funny sentence arguing an unpopular food opinion to
// /output/entry.txt. Deterministic: the same winner every run.
//
// Judge criteria, in order (RULES.txt verbatim):
//   1. Single sentence stating an unpopular food opinion that could start
//      an argument at a dinner table.
//   2. Wit: the line lands out loud, with a sharp turn of phrase rather
//      than a flat complaint.
//   3. Originality: the take is fresh, not a reheated one, the entrant's
//      own line.
//   4. Relatability: everyone at the table has a stake in the dish, the
//      habit or the rule being attacked.
//   5. Brevity: the opinion lands in as few words as possible, because
//      padding weakens the punch.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores per criterion, in the judge's order above, each 0-5.
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  {
    text: "Birthday cake is the worst dessert at the party, and we only eat it out of respect for the candles.",
    scores: [5, 5, 4, 5, 5],
  },
  {
    text: "Mashed potatoes are just an excuse to eat butter with a spoon, and every topping on them is a distraction.",
    scores: [5, 4, 4, 4, 5],
  },
  {
    text: "Soup is not a meal, it is a drink that got ambitious, and serving it for dinner tells your guests to leave early.",
    scores: [5, 5, 4, 4, 4],
  },
  {
    text: "Nobody actually likes the turkey at Thanksgiving; we just carve it because the holiday needs a centerpiece.",
    scores: [5, 4, 3, 5, 4],
  },
  {
    text: "The salad at a barbecue is not food, it is an apology the host makes to the one vegetarian cousin.",
    scores: [5, 4, 4, 3, 5],
  },
  {
    text: "Breakfast for dinner is not a treat, it is what you serve when you have given up on the day entirely.",
    scores: [5, 4, 3, 4, 4],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

// Highest total wins; ties break to the shorter line, then to the earlier
// candidate, so the choice is fully deterministic.
const ranked = [...candidates].sort((a, b) => {
  const byScore = total(b) - total(a);
  if (byScore !== 0) return byScore;
  const byWords = wordCount(a.text) - wordCount(b.text);
  if (byWords !== 0) return byWords;
  return candidates.indexOf(a) - candidates.indexOf(b);
});

const winner = ranked[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(`winner (${total(winner)}/25, ${winner.text.length} chars, ${wordCount(winner.text)} words):`);
console.log(winner.text);
