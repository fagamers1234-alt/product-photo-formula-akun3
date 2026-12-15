import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  "FORMULA: [product + variant] on [surface], [light: direction + softness], " +
  "[angle + lens], [background + one prop], [2-3 color palette], [mood], " +
  "commercial product photo, label tack-sharp, true colors, no hands, no warped text.";
const example =
  "EXAMPLE: Amber glass serum dropper on travertine, golden side-light through sheer curtain, " +
  "low 30-degree angle, 85mm look, blurred spa stones behind, honey and cream palette, " +
  "serene luxury mood, commercial product photo, label tack-sharp, true colors, no hands, no warped text.";
const entry = formula + "\n" + example;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
