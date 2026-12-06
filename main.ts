/**
 * One Line to Your Past Self Before That Trade — entry generator.
 *
 * Task (REQ.md): exactly ONE line, addressed to your past self moments
 * before a specific trade: the warning, fact or joke that would have
 * saved you. Judged pairwise by the kit's brief in strict order:
 * (1) one line addressed to the past self before a specific trade, real
 * or painfully familiar; (2) sharpest — most plausibly would have
 * stopped the trade; (3) funniest or most painfully true; (4) specific
 * about a real situation, number or moment, not generic advice;
 * (5) everything in one line, no explanation. Gate: entry.txt UTF-8,
 * 1-280 characters, not only whitespace.
 *
 * All char/word counts below were measured by script (code-point char
 * count, whitespace-split word count), not eyeballed. All 20 candidates
 * pass the 1-280 gate.
 *
 * Candidate pool (20 candidates):
 * #01 [ 97 chars, 19 words] Don't buy the top at $69,000 — in three years you'll still be explaining that trade to your wife.
 * #02 [100 chars, 21 words] Don't open that 100x long at 3 a.m. — it ends in a margin call and costs you $12,000 before sunrise.
 * #03 [ 83 chars, 17 words] You are not buying the dip — you are catching a falling knife with your rent money.
 * #04 [ 85 chars, 16 words] Close the app and walk away: that coin never comes back, and neither does the $5,000.
 * #05 [ 76 chars, 15 words] The 'guaranteed 10x' your group chat is hyping is the top — sell, don't buy.
 * #06 [ 79 chars, 15 words] Don't mortgage the house to average down — the bottom is still six months away.
 * #07 [103 chars, 20 words] You will sell at the bottom in three weeks — just hold, and stop checking the chart every four minutes.
 * #08 [ 97 chars, 16 words] That trade isn't analysis, it's revenge — and revenge trading already cost you $4,000 this month.
 * #09 [ 88 chars, 15 words] The influencer shilling this coin bought in yesterday and is selling into you right now.
 * #10 [ 96 chars, 18 words] Leverage doesn't make you rich, it makes the exchange rich — close the 50x before it closes you.
 * #11 [ 97 chars, 21 words] You don't need one more trade to get even — you need to stop, because the next one loses the car.
 * #12 [ 95 chars, 19 words] Buy the rumor, sell the news — you're doing it backwards again, and the dump starts in an hour.
 * #13 [ 97 chars, 18 words] That 'once in a lifetime' entry has happened four times this year and cost you every single time.
 * #14 [ 85 chars, 18 words] Don't chase the green candle at 2 a.m. — by morning it's red, and so is your account.
 * #15 [ 95 chars, 18 words] Your stop loss is not a suggestion — move it and you'll watch $8,000 evaporate in nine minutes.
 * #16 [ 89 chars, 18 words] The market will still be here tomorrow — your $5,000 won't be if you click buy right now.
 * #17 [ 89 chars, 17 words] You promised yourself you'd never trade on tilt again — this is tilt, put the phone down.
 * #18 [106 chars, 18 words] That coin's chart looks like a rocket because you're staring at the one-week pump, not the two-year bleed.
 * #19 [ 82 chars, 17 words] Selling now locks in the loss you can afford — holding locks in the one you can't.
 * #20 [ 95 chars, 23 words] Don't go all in on the coin named after a dog — in a month it will be worth less than the joke.
 *
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise.
 * Round 1 (20 -> 10):
 *   M1  #01 beats #20 — crit 2: a $69,000 top plus a three-year
 *       consequence is a harder stopper than a dog coin losing value;
 *       crit 3: the wife joke is funnier.
 *   M2  #02 beats #10 — crit 4: 100x / 3 a.m. / $12,000 is a specific
 *       trade; #10 is a generic aphorism, not a trade before a moment.
 *   M3  #03 beats #19 — crit 1/4: #03 names a specific act (buying the
 *       dip with rent money); #19 is generic advice with no trade moment.
 *   M4  #04 beats #16 — crit 2/4: "that coin never comes back" plus
 *       $5,000 is a concrete terminal fact; #16 is generic.
 *   M5  #05 beats #12 — crit 3/4: "guaranteed 10x" plus the group chat
 *       is fresher and more specific than the "buy the rumor" cliche.
 *   M6  #06 beats #11 — crit 2: mortgaging the house, with the bottom
 *       still six months away, is a bigger dated stopper than losing
 *       the car.
 *   M7  #07 beats #17 — crit 4: three weeks plus every four minutes
 *       beats tilt with no number or moment.
 *   M8  #08 beats #13 — crit 2: naming the mechanism (revenge) plus
 *       $4,000 this month is a sharper diagnosis than a pattern
 *       observation.
 *   M9  #09 beats #18 — crit 2: "selling into you right now" is an
 *       immediate stopper; #18 is an observation about a chart.
 *   M10 #15 beats #14 — crit 2/4: $8,000 gone in nine minutes is a
 *       harder, faster stopper than a red morning.
 * Round 2 (10 -> 5):
 *   M11 #15 beats #01 — crit 2: $8,000 evaporating in nine minutes
 *       stops the hand now; #01's pain arrives in three years.
 *   M12 #02 beats #09 — crit 2: a margin call plus $12,000 is a
 *       terminal outcome; #09's front-running is true but less directly
 *       a stopper.
 *   M13 #08 beats #03 — crit 2: naming the cause (revenge) attacks the
 *       decision itself; #03 warns about the act. Close; crit 2 decides.
 *   M14 #06 beats #04 — crit 2: mortgaging the house is the larger
 *       irreversible act; the six-months-away bottom is a dated fact.
 *   M15 #05 beats #07 — crit 2: "sell, don't buy" reverses the trade
 *       outright; #07's "just hold" is softer.
 * Round 3 (5 -> 3; #05 draws the bye):
 *   M16 #15 beats #08 — crit 2: a nine-minute evaporation is immediate;
 *       #08's monthly pattern is slower.
 *   M17 #02 beats #06 — crit 4: three specifics (100x, 3 a.m.,
 *       $12,000) against two (mortgage, six months); crit 2: a margin
 *       call is terminal.
 *   M18 #15 beats #05 — crit 2/4: $8,000 in nine minutes is a concrete
 *       priced loss event; #05's "it's the top" is a claim with no
 *       priced consequence.
 * Final (#02 vs #15):
 *   Crit 1 ties: both address the past self before a specific trade.
 *   Crit 2 decides: #02 stops the trade BEFORE it is opened — it
 *   speaks at the decision point (don't open the long). #15 assumes the
 *   trade is already open and warns about moving the stop, so it
 *   mitigates after entry rather than preventing it. Crit 4 confirms:
 *   #02 carries three specifics (100x, 3 a.m., $12,000) against #15's
 *   two ($8,000, nine minutes). Champion: #02.
 *
 * Champion (script-measured): 100 characters, 21 words, 102 bytes
 * (one em dash = 3 UTF-8 bytes). Well inside the 1-280 gate.
 *
 * R4 notes (2026-12-06, revision after R3 conditional rejection):
 * - Asset context: the champion line names the trade by leverage (100x
 *   long), hour (3 a.m.) and loss ($12,000) but leaves the asset/coin
 *   unnamed on purpose. Adding a ticker was evaluated in R3/R4 (S-2)
 *   and rejected: it would lengthen the line, force a re-run of the
 *   whole tournament, and could blunt the decision-point warning
 *   ("Don't open...") that won the final. The trade is a leveraged
 *   crypto long; the line's force is the warning, not the ticker.
 * - Kit note: no kit file (competition.yaml / kit.json / RULES.txt)
 *   carries a `level` field. `KIT_LEVEL = 129` is a constant inside
 *   the make.fun CLI (`cli/makefun.mjs`, line 41167), not a property
 *   of this kit (S-3 fix; see REQ.md / RULES.md).
 * - This header comment is the only R4 change to main.ts. The ENTRY
 *   string and all output logic are untouched, so the output is
 *   unchanged; the two post-edit runs and their sha256 are recorded
 *   in SHORT-REVIEW.md R4.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Don't open that 100x long at 3 a.m. — it ends in a margin call and costs you $12,000 before sunrise.";

function gate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-280`);
  }
  if (entry.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate: entry must be exactly one line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
gate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
