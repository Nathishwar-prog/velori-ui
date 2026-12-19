import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
const luminance = (hex) => {
  const rgb = hex
    .match(/[a-f\d]{2}/gi)
    .map((n) => parseInt(n, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
};
const pairs = [
  ["light text", "#18191b", "#ffffff", 4.5],
  ["light muted", "#626168", "#ffffff", 4.5],
  ["light canvas text", "#18191b", "#f7f6f2", 4.5],
  ["dark text", "#f5f4f7", "#1b1c20", 4.5],
  ["dark muted", "#b6b2c2", "#1b1c20", 4.5],
  ["primary button", "#ffffff", "#7057e8", 4.5],
  ["primary hover", "#ffffff", "#6044d1", 4.5],
  ["success button", "#ffffff", "#15803d", 4.5],
  ["danger button", "#ffffff", "#dc2626", 4.5],
  ["light error", "#b91c1c", "#ffffff", 4.5],
  ["dark error", "#ffa7ab", "#1b1c20", 4.5],
  ["light link", "#7057e8", "#ffffff", 4.5],
  ["dark link", "#b4a5ff", "#1b1c20", 4.5],
  ["light control boundary", "#827e8e", "#ffffff", 3],
  ["dark control boundary", "#908b9c", "#1b1c20", 3],
];
const result = pairs.map(([name, foreground, background, minimum]) => {
  const a = luminance(foreground),
    b = luminance(background);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  assert(ratio >= minimum, `${name}: ${ratio}`);
  return {
    name,
    foreground,
    background,
    ratio: Number(ratio.toFixed(2)),
    minimum,
  };
});
writeFileSync("docs/contrast.json", JSON.stringify(result, null, 2) + "\n");
console.log(`${result.length} foreground/background contrast checks passed.`);
