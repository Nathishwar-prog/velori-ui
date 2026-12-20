import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import ts from "typescript";
import { expect, it } from "vitest";

it("keeps every UI public name and import path while removing the hooks entry", () => {
  const current = JSON.parse(readFileSync("public-api.json", "utf8")) as {
    name: string;
    kind: string;
    import: string;
  }[];
  const previous = JSON.parse(
    readFileSync("tests/fixtures/ui-exports.json", "utf8"),
  ) as typeof current;
  const keys = (entries: typeof current) =>
    entries.map((e) => `${e.import}:${e.kind}:${e.name}`).sort();
  expect(keys(current)).toEqual(expect.arrayContaining(keys(previous)));
  expect(new Set(keys(current)).size).toBe(current.length);
  expect(existsSync("src/hooks")).toBe(false);
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  expect(pkg.exports["./hooks"]).toBeUndefined();
  expect(current.some((e) => e.name.startsWith("use"))).toBe(false);
});
it("keeps each component implementation in its own category file", () => {
  const files = readdirSync("src/components", { recursive: true }).filter(
    (f): f is string => typeof f === "string" && f.endsWith(".tsx"),
  );
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    expect(file.split("/").length).toBe(2);
    const source = ts.createSourceFile(
      file,
      readFileSync(resolve("src/components", file), "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const values = source.statements.filter(
      (n) =>
        (ts.isVariableStatement(n) || ts.isFunctionDeclaration(n)) &&
        n.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword),
    );
    expect(values, file).toHaveLength(1);
  }
});
