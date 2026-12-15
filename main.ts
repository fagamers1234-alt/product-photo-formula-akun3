import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA: [Product] centered on [surface], lit by [lighting], photographed from [camera angle], with [background/props], in a [color palette] palette, [mood] mood, [quality: lens, focus, texture, resolution]
EXAMPLE: Amber glass perfume bottle centered on rippled travertine, lit by golden-hour side light casting long shadows, photographed from a low 30-degree angle, with soft palm shadows and scattered citrus slices, in a warm amber-and-cream palette, serene luxurious mood, macro detail, crisp label, shallow depth of field, 8K commercial photography`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
