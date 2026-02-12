import { watch } from "node:fs";

import app from "@server/app";

import * as esbuild from "esbuild";

const PORT = Bun.env.PORT || 8080;
const isDevMode = Bun.env.NODE_ENV !== "production";

/** @type {Set<import("bun").ServerWebSocket<unknown>>} */
const reloadSockets = new Set();

function broadcastReload() {
  for (const ws of reloadSockets) {
    try {
      ws.send("reload");
    } catch (_) {}
  }
}

console.log(isDevMode ? "DEV MODE" : "Production Mode");

/**
 * @type {esbuild.BuildOptions}
 */
const buildConfig = {
  entryPoints: ["./src/index.js"],
  bundle: true,
  treeShaking: true,
  outdir: "./public/js",
  sourcemap: isDevMode ? "linked" : false,
  minify: !isDevMode,
};

await esbuild.build(buildConfig);

if (isDevMode && Bun.env.WATCH === "true") {
  console.log("Watching for changes...");
  const srcWatcher = watch(
    `${import.meta.dir}/src`,
    { recursive: true },
    (event, filename) => {
      esbuild.build(buildConfig);
      broadcastReload();
      console.log(`Detected ${event} in ${filename} (src)`);
    }
  );
  const sharedWatcher = watch(
    `${import.meta.dir}/shared`,
    { recursive: true },
    (event, filename) => {
      esbuild.build(buildConfig);
      broadcastReload();
      console.log(`Detected ${event} in ${filename} (shared)`);
    }
  );

  process.on("SIGINT", () => {
    srcWatcher.close();
    sharedWatcher.close();
    process.exit(0);
  });
}

Bun.serve({
  port: PORT,
  fetch(req, server) {
    if (
      isDevMode &&
      new URL(req.url).pathname === "/__reload" &&
      server.upgrade(req)
    ) {
      return undefined;
    }
    return app.fetch(req);
  },
  websocket: {
    open(ws) {
      reloadSockets.add(ws);
    },
    message() {},
    close(ws) {
      reloadSockets.delete(ws);
    },
  },
});
