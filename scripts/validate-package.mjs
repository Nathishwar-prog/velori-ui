import { execFileSync } from "node:child_process";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  cpSync,
  readdirSync,
  statSync,
} from "node:fs";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { build } from "esbuild";
const reactVersion = process.env.VELORI_REACT ?? "19.3.1";
const packed = JSON.parse(
  execFileSync("npm", ["pack", "--json"], { encoding: "utf8" }),
)[0];
assert(packed.files.some((f) => f.path === "styles.css"));
assert(packed.files.some((f) => f.path === "themes.css"));
assert(
  !packed.files.some((f) => f.path.startsWith("dist/hooks/")),
  "Removed hooks must not ship",
);
assert(!JSON.parse(readFileSync("package.json")).exports["./hooks"]);
assert(
  !packed.files.some(
    (f) => f.path.includes("node_modules") || f.path.startsWith("src/"),
  ),
);
mkdirSync(".consumer", { recursive: true });
writeFileSync(
  ".consumer/package.json",
  JSON.stringify({ private: true, type: "module" }),
);
execFileSync(
  "npm",
  [
    "install",
    "--prefix",
    ".consumer",
    "--ignore-scripts",
    resolve(packed.filename),
    `react@${reactVersion}`,
    `react-dom@${reactVersion}`,
  ],
  { stdio: "inherit" },
);
const consumer = resolve(".consumer");
for (const peer of ["react", "react-dom"]) {
  assert.equal(
    JSON.parse(
      readFileSync(resolve(consumer, "node_modules", peer, "package.json")),
    ).version,
    reactVersion,
  );
}
assert.equal(
  readFileSync(".consumer/node_modules/@velori/ui/styles.css", "utf8"),
  readFileSync("styles.css", "utf8"),
);
assert.equal(
  readFileSync(".consumer/node_modules/@velori/ui/themes.css", "utf8"),
  readFileSync("themes.css", "utf8"),
);
const entryPoints = Object.keys(
  JSON.parse(readFileSync("package.json")).exports,
)
  .filter((k) => !k.endsWith(".css"))
  .map((k) => "@velori/ui" + (k === "." ? "" : k.slice(1)));
writeFileSync(
  ".consumer/imports.mjs",
  `import assert from 'node:assert/strict';\nimport {renderToString} from 'react-dom/server';\nimport {createElement} from 'react';\n${entryPoints.map((path, i) => `import * as entry${i} from '${path}'; assert(Object.keys(entry${i}).length>0);`).join("\n")}\nassert(renderToString(createElement(entry0.Button,null,'Packed button')).includes('Packed button'));\nawait assert.rejects(import('@velori/ui/hooks'), {code:'ERR_PACKAGE_PATH_NOT_EXPORTED'}); await assert.rejects(import('@velori/ui/internal/useControllableState'), {code:'ERR_PACKAGE_PATH_NOT_EXPORTED'}); console.log('Packed ESM imports, private boundaries and server render passed');\n`,
);
execFileSync("node", ["imports.mjs"], { cwd: consumer, stdio: "inherit" });
writeFileSync(
  ".consumer/types.ts",
  `import {Button, Field, Input} from '@velori/ui';\nimport {Icon, Check} from '@velori/ui/icons';\nimport {Combobox} from '@velori/ui/combobox';\nimport {DataTable} from '@velori/ui/data-table';\nimport {CommandPalette} from '@velori/ui/command-palette';\nvoid [Button, Field, Input, Icon, Check, Combobox, DataTable, CommandPalette];\n`,
);
for (const moduleResolution of ["NodeNext", "Bundler"])
  execFileSync(
    "node",
    [
      resolve("node_modules/typescript/bin/tsc"),
      ".consumer/types.ts",
      "--noEmit",
      "--strict",
      "--skipLibCheck",
      "--module",
      moduleResolution === "NodeNext" ? "NodeNext" : "ESNext",
      "--moduleResolution",
      moduleResolution,
      "--target",
      "ES2020",
    ],
    { stdio: "inherit" },
  );
const measurements = [];
for (const [name, source] of [
  ["button", `import {Button} from '@velori/ui'; console.log(Button);`],
  [
    "button-subpath",
    `import {Button} from '@velori/ui/components/button'; console.log(Button);`,
  ],
  [
    "combobox",
    `import {Combobox} from '@velori/ui/combobox'; console.log(Combobox);`,
  ],
  [
    "theme-surface",
    `import {ThemeSurface} from '@velori/ui'; console.log(ThemeSurface);`,
  ],
  ["icon", `import {Check} from '@velori/ui/icons'; console.log(Check);`],
]) {
  const result = await build({
    stdin: { contents: source, resolveDir: consumer },
    bundle: true,
    minify: true,
    write: false,
    format: "esm",
    platform: "browser",
    external: ["react", "react-dom", "react/*", "react-dom/*"],
    metafile: true,
  });
  const bytes = result.outputFiles[0].contents;
  const contributing = Object.entries(result.metafile.outputs).flatMap(
    ([, v]) =>
      Object.entries(v.inputs)
        .filter(([, x]) => x.bytesInOutput > 0)
        .map(([k]) => k),
  );
  assert(
    !contributing.some((path) =>
      /node_modules\/(react|react-dom)\//.test(path),
    ),
    "React must remain external",
  );
  if (name.startsWith("button"))
    assert(
      !contributing.some((path) => /radix|react-aria|lucide/.test(path)),
      "Button bundle retained unrelated code",
    );
  measurements.push({
    name,
    bytes: bytes.length,
    gzipBytes: gzipSync(bytes).length,
    contributingModules: contributing.length,
  });
}
cpSync("examples", ".consumer/browser", { recursive: true });
mkdirSync(".consumer/site", { recursive: true });
await build({
  absWorkingDir: consumer,
  entryPoints: ["browser/client.tsx"],
  outfile: "site/client.js",
  bundle: true,
  format: "esm",
  platform: "browser",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
});
writeFileSync(
  ".consumer/browser/ssr.tsx",
  `import {renderToString} from 'react-dom/server'; import {App} from './App.js'; import {writeFileSync} from 'node:fs'; const markup=renderToString(<App/>); writeFileSync('site/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Velori Precision Studio</title><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/themes.css"><link rel="stylesheet" href="/demo.css"></head><body><div id="root">'+markup+'</div><script type="module" src="/client.js"></script></body></html>');`,
);
await build({
  absWorkingDir: consumer,
  entryPoints: ["browser/ssr.tsx"],
  outfile: "ssr.mjs",
  bundle: true,
  platform: "node",
  format: "esm",
  packages: "external",
  jsx: "automatic",
});
execFileSync("node", ["ssr.mjs"], { cwd: consumer, stdio: "inherit" });
cpSync(
  ".consumer/node_modules/@velori/ui/styles.css",
  ".consumer/site/styles.css",
);
cpSync(
  ".consumer/node_modules/@velori/ui/themes.css",
  ".consumer/site/themes.css",
);
cpSync("examples/demo.css", ".consumer/site/demo.css");
const pkgdir = resolve(".consumer/node_modules/@velori/ui/dist");
function inspect(dir) {
  for (const name of readdirSync(dir)) {
    const path = resolve(dir, name);
    if (statSync(path).isDirectory()) inspect(path);
    else if (name.endsWith(".js")) {
      const code = readFileSync(path, "utf8");
      assert(
        !code.includes("react.production") &&
          !code.includes("react.development"),
      );
    }
  }
}
inspect(pkgdir);
const report = {
  node: process.version,
  react: reactVersion,
  method:
    "esbuild ESM browser bundle, minified, React/ReactDOM external, Node gzip defaults; imports resolved from installed npm tarball",
  package: {
    filename: packed.filename,
    compressedBytes: packed.size,
    unpackedBytes: packed.unpackedSize,
    fileCount: packed.files.length,
  },
  stylesheets: ["styles.css", "themes.css"].map((name) => {
    const bytes = readFileSync(
      resolve(consumer, "node_modules/@velori/ui", name),
    );
    return { name, bytes: bytes.length, gzipBytes: gzipSync(bytes).length };
  }),
  measurements,
};
writeFileSync(
  "docs/package-validation.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(JSON.stringify(report, null, 2));
