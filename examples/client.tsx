import { hydrateRoot } from "react-dom/client";
import { App } from "./App.js";
hydrateRoot(document.getElementById("root")!, <App />, {
  onRecoverableError: (error) => console.error("Hydration failed:", error),
});
