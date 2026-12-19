import { rmSync, writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { relative } from "node:path";
import ts from "typescript";
rmSync("dist", { recursive: true, force: true });
execFileSync("node", ["node_modules/typescript/bin/tsc"], { stdio: "inherit" });
const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, ".");
const program = ts.createProgram(parsed.fileNames, parsed.options);
const checker = program.getTypeChecker();
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const manifest = [];
for (const [entry, value] of Object.entries(pkg.exports)) {
  if (typeof value === "string") continue;
  const source = value.types.replace("./dist/", "src/").replace(".d.ts", ".ts");
  const file =
    program.getSourceFile(source) ??
    program.getSourceFile(source.replace(/\.ts$/, ".tsx"));
  if (!file) continue;
  for (const item of checker.getExportsOfModule(
    checker.getSymbolAtLocation(file),
  )) {
    const symbol =
      item.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(item) : item;
    const declaration = symbol.declarations?.[0];
    const sourcePath = declaration?.getSourceFile().fileName;
    const normalizedSource = sourcePath?.includes("node_modules/")
      ? "dependency:" + sourcePath.split("node_modules/").pop()
      : sourcePath
        ? relative(process.cwd(), sourcePath).replaceAll("\\", "/")
        : undefined;
    manifest.push({
      name: item.name,
      kind: symbol.flags & ts.SymbolFlags.Value ? "value" : "type",
      import: "@velori/ui" + (entry === "." ? "" : entry.slice(1)),
      source: normalizedSource,
      category:
        entry === "./icons"
          ? "icons"
          : entry === "./hooks"
            ? "hooks"
            : normalizedSource
                ?.split("/")
                .pop()
                ?.replace(/\.tsx?$/, ""),
      documentation:
        entry === "./hooks"
          ? "docs/hooks.md"
          : entry === "./icons"
            ? "docs/integration.md"
            : "docs/components.md",
      examples: entry === "./hooks" ? ["docs/hooks.md"] : ["examples/App.tsx"],
    });
  }
}
writeFileSync("public-api.json", JSON.stringify(manifest, null, 2) + "\n");
