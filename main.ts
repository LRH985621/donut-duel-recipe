// Donut Duel: The 1 kg High-Protein Recipe
// Writes the recipe text to /output/entry.txt.
// No dependencies, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe: string = `1 KG HIGH-PROTEIN DONUTS — SOFT, FLUFFY, NEVER GREASY

INGREDIENTS
1000 g high-protein (bread) flour
11 g instant yeast
110 g sugar
4 large eggs (about 200 g)
420 ml warm milk
90 g softened butter
16 g fine salt

METHOD
1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 10-12 min until smooth and stretchy (windowpane test).
2. Knead in butter until glossy. Cover; proof 60-90 min at 28°C until doubled.
3. Roll 1.5 cm thick, cut 8 cm rings. Proof again 30-45 min until puffy.
4. Fry at 170-175°C, 60-90 seconds per side, until deep golden. Drain on a wire rack.

TOPPINGS
- Vanilla glaze: whisk 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm.
- Cinnamon sugar: toss hot donuts in 100 g sugar + 2 tsp cinnamon.

TIPS
- Not greasy: keep oil at 170-175°C, fry 3-4 at a time; cold, crowded oil soaks in.
- Rise fully: use fresh yeast, proof somewhere warm; under-proofed dough stays dense.
- Stay soft: don't over-fry; glaze while warm, store airtight. Never refrigerate.`;

function main(): void {
  const outDir: string = "/output";
  const outFile: string = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, recipe + "\n", { encoding: "utf8" });
  console.log(`Wrote ${outFile} (${recipe.length} characters)`);
}

main();
