import { defineConfig } from "cf/config";

// data/out の静的ファイルをそのまま配信する（アセットのみの Worker）。配信元フォルダは wrangler.config.ts で指定する
export default defineConfig({
  worker: {
    name: "yonago-koaza",
    compatibilityDate: "2026-10-13",
    observability: {
      enabled: true,
    },
  },
});
