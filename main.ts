// Bitcoin Prediction Price Tomorrow — make.fun entry
// Writes one short BTC price forecast for the close of 6 Dec 2026
// (the day after entries close on 5 Dec 2026) to /output/entry.txt.
// Node stdlib only, no network: the forecast is a fixed, researched
// call written into the program, so both grader runs are identical.

import { mkdirSync, writeFileSync } from "node:fs";

// Base facts (4 Dec 2026, ~00:30 UTC): BTC ~$53,200 after the Dec 3
// quantum-fear crash from $59,200 down to a $50,730 low, with buyers
// already reclaiming the $52,884 on-chain realized price and daily
// RSI at 19 — deeply oversold. The call: the oversold bounce extends
// toward the $55,500 resistance into the Dec 6 close.
const FORECAST =
  "Bitcoin closes Dec 6 at $55,000. Dec 3's quantum-fear crash " +
  "($59,200 to $50,730) was headline panic, not a change in Bitcoin's " +
  "code, and buyers reclaimed the $52,884 realized price. With RSI " +
  "at 19, the oversold bounce can hit $55,500 resistance. " +
  "Wrong on a close below $52,000.";

// Gate guard: the sealed scorer only accepts 1-280 UTF-8 characters.
if (FORECAST.length < 1 || FORECAST.length > 280 || !FORECAST.trim()) {
  throw new Error(`Forecast is ${FORECAST.length} chars; must be 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to /output/entry.txt`);
