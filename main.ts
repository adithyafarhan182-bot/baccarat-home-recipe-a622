// Baccarat Rouge 540 inspired-by home recipe entry.
// Writes one short DIY recipe text to /output/entry.txt (1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `BR540-inspired home blend (original, from public notes - not the commercial formula)

Buy (e.g. Perfumer's Apprentice): ambroxan/Cetalox, Hedione (jasmine), safranal, Iso E Super (amberwood), ambergris accord, fir balsam abs., cedarwood, ethyl maltol (sugar cane), low-atranol oakmoss, perfumer's alcohol.

Concentrate 10ml, ~200 drops: ambroxan 60, Hedione 45, Iso E Super 40, ambergris accord 20, ethyl maltol 12 (10% in alcohol), safranal 8, cedarwood 7, fir balsam 5, oakmoss 3.
Mix base first, swirl, rest 24h; add amber heart, rest 24h; saffron+jasmine last. Macerate sealed, dark, 2-3 weeks; shake daily week 1.
Dilute: 2ml concentrate + 8ml alcohol = 10ml at 20% (extrait). Rest 1 more week.
Wear 1-2 sprays, pulse points, don't rub. Store cool/dark/upright.
Settled when alcohol sharpness fades, saffron melts into warm amber-cedar drydown, same smell two days running.
Patch-test inner elbow 24h first; stop if irritated. Keep oakmoss/fir low: sensitizers.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${[...entry].length} chars`);
