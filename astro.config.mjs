import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import delivery from "./deployment/public-assets.json" with {type: "json"};
import localizedPages from './scripts/localized-pages.mjs';

const useOssAssets = process.env.MAIXON_USE_OSS_ASSETS === "1";

export default defineConfig({
  site: "https://guojindigital.com",
  output: "static",
  devToolbar: {enabled:false},
  trailingSlash: "always",
  ...(useOssAssets ? { build: { assetsPrefix: delivery.baseUrl } } : {}),
  vite: {
    build: {
      target: ["chrome79", "edge79", "firefox78", "safari14"],
      cssTarget: ["chrome79", "edge79", "firefox78", "safari14"]
    }
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "zh-CN",
        locales: {
          "zh-CN": "zh-CN",
          en: "en"
        }
      }
    }),
    localizedPages()
  ]
});
