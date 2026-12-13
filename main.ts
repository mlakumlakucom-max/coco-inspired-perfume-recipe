// Sunlit Patchouli: an original inspired-by perfume recipe.
// Writes the entry text (1-800 characters) to /output/entry.txt,
// falling back to ./out/entry.txt when /output is not writable locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Sunlit Patchouli — inspired-by, not the original (30 ml spray)
Need: 24 ml perfumer's alcohol (or 190-proof vodka), 3 ml distilled water, dark glass spray bottle, funnel.
Oils, in drops: Sicilian orange 18, bergamot 12, May rose 14, jasmine 12, lychee 8, patchouli 10, vetiver 4, vanilla 8, white musk 14 (100 drops ≈5 ml).
1. Add patchouli, vetiver, vanilla, musk; swirl.
2. Add rose, jasmine, lychee, then orange and bergamot. Rest 10 min.
3. Pour in alcohol slowly, cap, shake gently 30 sec. Add water; shake again.
4. Macerate cool and dark 14 days, shaking daily; scent rounds, patchouli softens.
Use 1–2 sprays. Patch-test inside elbow 24h; stop if irritated. Keep from eyes, flame, children — alcohol is flammable. Citrus can sun-sensitise: don't spray before sun.`;

const length = [...recipe].length;
if (!recipe.trim() || length < 1 || length > 800) {
  throw new Error(`entry must be 1-800 characters, got ${length}`);
}

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, recipe, "utf8");
  console.log(`wrote ${length} characters to ${target}`);
} catch {
  const fallback = "out/entry.txt";
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, recipe, "utf8");
  console.log(`wrote ${length} characters to ${fallback}`);
}
