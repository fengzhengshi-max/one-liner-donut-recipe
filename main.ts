// make.fun entry program: donut-recipe
// Writes the competition entry text to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// Revised: entry text is written byte-for-byte with no trailing newline,
// so the output file length equals the entry length exactly (994 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = "High-Protein Donuts (1 kg flour, makes about 24)\nMix: 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 12 g salt, 2 eggs (100 g), 400 ml warm milk (38°C), 80 g softened butter.\n1. Mix flour, yeast, sugar and salt; add eggs and milk; knead 8 min. Rest 20 min so the strong flour relaxes, then knead in the butter, 5 min more, until smooth and stretchy.\n2. Cover and rise 60-75 min until doubled. Roll 1.5 cm thick, cut rings, and rest on a floured tray.\n3. Proof 30-40 min until puffy but still springy to the touch.\n4. Fry in oil at 175°C, 60-90 seconds a side, until golden. Drain on a wire rack.\nToppings: (a) Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (b) Cinnamon sugar: 100 g sugar, 2 tsp cinnamon; toss while warm.\nTips: 1. Keep the oil at 175°C; cooler oil soaks in and makes greasy donuts, so use a thermometer. 2. Do not over-proof: rings that collapse when lifted have gone too far. 3. Fry in small batches so the oil stays hot and the centres stay soft.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
