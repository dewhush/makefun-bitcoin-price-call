import { writeFileSync, mkdirSync } from "node:fs";

// Bitcoin Price Call: one specific BTC/USD price for 21:00 WIB (14:00 UTC)
// on 5 December 2026, plus the reasoning, in at most 280 characters.
const price = "$54,850";
const when = "21:00 WIB, 5 Dec 2026";
const why =
  "The $50,730 capitulation low held and price reclaimed the $52,884 realized-price line, so short-covering grinds toward $55,500 resistance and stalls just under it. A close below $50,700 kills this call.";
const forecast = `${price} at ${when}. ${why}`;
if (forecast.length > 280) throw new Error(`forecast is ${forecast.length} chars, gate is 280`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
