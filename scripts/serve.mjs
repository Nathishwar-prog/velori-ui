import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
const root = resolve(".consumer/site");
createServer(async (req, res) => {
  try {
    if (req.url === "/favicon.ico") {
      res.statusCode = 204;
      res.end();
      return;
    }
    const path = resolve(
      root,
      "." +
        (req.url === "/"
          ? "/index.html"
          : new URL(req.url, "http://localhost").pathname),
    );
    if (!path.startsWith(root + "/")) throw new Error("Invalid path");
    const data = await readFile(path);
    res.setHeader(
      "Content-Type",
      { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" }[
        extname(path)
      ] ?? "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}).listen(4173, "0.0.0.0", () =>
  console.log("Packed playground: http://localhost:4173"),
);
