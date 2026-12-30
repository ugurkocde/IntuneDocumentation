import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    poolOptions: {
      // Let jsdom provide storage when Node 26 exposes undefined storage globals.
      forks: { execArgv: ["--no-experimental-webstorage"] },
    },
  },
  esbuild: {
    jsx: "automatic",
  },
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
