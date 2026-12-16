// Kitchen Candle: an original inspired-by Mahogany Teakwood recipe.
// Built only from the public notes; amounts are weighed in grams and
// the fragrance parts sum to the stated 8% load (7 + 5 + 2.5 + 1.5 = 16g).
// Lavender is deliberately the smallest part: in a kitchen it should
// freshen the deep woods, not turn the candle floral, powdery, or soapy
// over food smells. The woods carry the room; lavender just clears it.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "After-Dinner Mahogany Teakwood Kitchen Candle",
  "An original inspired-by blend from the public notes only — not the proprietary formula.",
  "Makes one 216g candle in a 240ml, 75mm-wide heatproof jar. Light after cooking: the woods settle the room, a whisper of frosted lavender keeps it fresh, never sweet.",
  "Weigh: 200g soy wax; 16g fragrance (8% of wax weight): 7g rich mahogany, 5g black teakwood, 2.5g dark oak, 1.5g frosted lavender. Wick: one tabbed ECO-14 cotton wick, centred and held straight.",
  "1. Melt wax in a double boiler to 75°C; never over direct heat.",
  "2. Off the heat, cool to 65°C, add all fragrance and stir slowly for 2 minutes — long enough to bind the oils without cooking off the lavender.",
  "3. At 60°C, pour slowly into the pre-warmed jar. Leave undisturbed 24 hours, then trim wick to 5mm.",
  "Cure 10–14 days before lighting.",
  "Safety: burn on a heatproof surface away from drafts and flammables, never unattended, max 3 hours at a time, and stop when 10mm of wax remains.",
];

const entry = lines.join("\n") + "\n";
if (entry.length > 1000) throw new Error(`entry too long: ${entry.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
