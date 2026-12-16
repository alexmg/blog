// @ts-check
import {
  defineConfig,
  fontProviders,
  passthroughImageService,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import expressiveCode from "astro-expressive-code";
import Icons from "unplugin-icons/vite";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://alexmg.dev",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Cabin",
      cssVariable: "--font-cabin",
      weights: [400, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Nunito",
      cssVariable: "--font-nunito",
      weights: [400, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Inconsolata",
      cssVariable: "--font-inconsolata",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],
  integrations: [
    sitemap(),
    expressiveCode({
      themes: ["night-owl", "catppuccin-latte"],
      useDarkModeMediaQuery: false,
      themeCssRoot: ":root",
      frames: {
        showCopyToClipboardButton: true,
      },
      themeCssSelector: (theme) =>
        theme.name == "night-owl" ? ":root.dark" : ":root:not(.dark)",
      styleOverrides: {
        codeFontFamily: "Inconsolata, monospace",
        frames: {
          frameBoxShadowCssValue: "none",
        },
      },
    }),
    mdx(),
  ],
  vite: {
    plugins: [
      tailwindcss(),
      Icons({
        compiler: "astro",
        scale: 1,
      }),
    ],
  },
  image: {
    service: passthroughImageService(),
  },
});
