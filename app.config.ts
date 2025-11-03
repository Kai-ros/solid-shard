import { defineConfig } from "@solidjs/start/config";

// TODO: SolidStart's routing is not working with web-fragments
export default defineConfig({
  server: {
    baseURL: "/__wf/placeholder/solid-shard/"
  },
});
