import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Iced Matcha Latte (1 glass): Sift 4g ceremonial matcha into a bowl, " +
  "add 60g water at 75°C, and whisk briskly in a W motion for 20-30 " +
  "seconds until smooth and lightly frothy; whisk in 10g honey until " +
  "dissolved. Fill a glass with 120g ice, pour in 180g cold milk, then " +
  "slowly pour the matcha over the back of a spoon so it layers on top. " +
  "Stir before drinking. Tip: keep the water at 75°C, never boiling, " +
  "or the matcha turns bitter.";

// Self-check against the gate and judge brief before writing anything:
// 1-500 characters, gram amounts for matcha/water/honey/ice/milk,
// whisking before layering, and one temperature tip.
const chars = [...entry].length;
const gramAmounts = entry.match(/\d+g\b/g) ?? [];
const required = ["ceremonial matcha", "water", "milk", "honey", "whisk", "layers", "Tip:", "75°C"];
if (
  chars < 1 ||
  chars > 500 ||
  gramAmounts.length < 5 ||
  required.some((part) => !entry.includes(part)) ||
  entry.indexOf("whisk") > entry.indexOf("layers")
) {
  console.error(`entry failed self-check (${chars} characters)`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
