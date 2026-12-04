import { writeFileSync, mkdirSync } from "node:fs";

// Bitcoin Price Call: one specific BTC/USD price for 21:00 WIB (14:00 UTC)
// on 5 December 2026, plus the reasoning, in at most 280 characters.
const forecast = "$54,850 at 21:00 WIB, 5 Dec 2026. The $50,730 capitulation low held and price reclaimed the $52,884 realized-price line, so short-covering should grind toward $55,500 resistance and stall just under it. Below $50,700, this call is wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
