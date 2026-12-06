// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "http://127.0.0.1:4321/",

  // 同时监听 IPv4(127.0.0.1) 与 IPv6(::1)，避免 localhost 解析到 ::1 后被拒
  server: {
    host: true
  },

  integrations: [preact()]
});