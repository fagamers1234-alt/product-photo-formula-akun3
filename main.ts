// The Product Photo Prompt Formula — make.fun entry Akun 3
// Writes ONE fill-in formula + filled example (<120 words, <=780 chars)
// to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "FORMULA: Studio e-commerce photo of [product: material, color, size], centered on [background: seamless matte color / surface], [angle: 45° three-quarter / front / top-down], [lens: 85mm, f/8], [lighting: large softbox left, white fill right, soft rim], [style: clean premium, true colors]; label text sharp, soft natural shadow, square crop; negative: hands, props, watermark, distorted logo. EXAMPLE: Studio e-commerce photo of a matte-black 750ml steel bottle, centered on seamless warm-grey, 45° three-quarter, 85mm f/8, large softbox left, white fill right, soft rim, clean premium, true colors; label sharp, soft shadow, square crop; no hands, props, watermark, distorted logo.";

if (ENTRY.length < 1 || ENTRY.length > 780) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-780`);
}
if (ENTRY.split(/\s+/).length >= 120) {
  throw new Error("entry must be under 120 words");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
