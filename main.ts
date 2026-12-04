import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Fridge-Raid Egg-Drop Oats with a Crispy Egg Hat

Serves 1. About 9 minutes, one pan.

Ingredients
- 50g rolled oats
- 300ml water
- 80g frozen peas or spinach
- 3 eggs
- 1 tsp oil
- 1 tsp hot sauce (or soy sauce)
- Salt and black pepper

Steps
1. Put oats, water, frozen veg and a pinch of salt in a pan. Simmer 4 minutes, stirring now and then, until thick like porridge.
2. Whisk 2 eggs in a mug. Turn heat low, pour eggs in a thin stream while stirring - they set in silky ribbons. Cook 1 minute, then spoon into a bowl.
3. Wipe the pan, add oil, fry the last egg 2 minutes until edges crisp and yolk still runny. Slide onto the oats.
4. Add pepper and hot sauce. Break the yolk over the top and eat.

Protein: about 25g per serving (3 eggs, oats and peas).`;

// Gate guards (competition.yaml): UTF-8 text, 1-1000 chars, not only whitespace.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside gate 1-1000`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (!entry.includes("Protein:")) {
  throw new Error("entry missing protein figure");
}
if (!/^1\./m.test(entry)) {
  throw new Error("entry missing numbered steps");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
const bytes = Buffer.byteLength(entry, "utf8");
console.log(`wrote entry.txt: ${entry.length} chars, ${bytes} bytes, gate 1-1000 OK`);
