import { defineConfig } from "@solidjs/start/config";

// export default defineConfig({});

// TODO: SolidStart's routing is not working with web-fragments
// You're running into SolidStart's limitations with baseURL configuration.
// The `baseURL` setting in SolidStart primarily affects asset serving, but doesn't fully integrate with the router as expected
export default defineConfig({
  // vite(options) {
  //   base:
  // },
  server: {
    baseURL: "/__wf/placeholder/solid-shard/"
  },

});
