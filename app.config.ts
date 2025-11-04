import { defineConfig } from "@solidjs/start/config";

export default defineConfig({
  server: {
    output: {
      dir: "dist",
      publicDir: "dist/public",
    },
    publicAssets: [
      {
        dir: "dist/public/__wf/placeholder/tanstack-start-shard",
        baseURL: "/__wf/placeholder/tanstack-start-shard/",
      },
    ],
  },
  vite: {
    build: {
      minify: false,
      assetsDir: "/__wf/placeholder/solid-shard/",
    },
  },
});
