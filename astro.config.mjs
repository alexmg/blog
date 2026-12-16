// @ts-check
import {
  defineConfig,
  fontProviders,
  passthroughImageService,
} from "astro/config";
import fs from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import expressiveCode, { ExpressiveCodeTheme } from "astro-expressive-code";
import Icons from "unplugin-icons/vite";

import mdx from "@astrojs/mdx";

const neonFieldDark = ExpressiveCodeTheme.fromJSONString(
  fs.readFileSync(
    new URL("./src/themes/neon-field-dark.json", import.meta.url),
    "utf-8",
  ),
);

const neonFieldLight = ExpressiveCodeTheme.fromJSONString(
  fs.readFileSync(
    new URL("./src/themes/neon-field-light.json", import.meta.url),
    "utf-8",
  ),
);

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
      themes: [neonFieldLight, neonFieldDark],
      useDarkModeMediaQuery: false,
      themeCssRoot: ":root",
      frames: {
        showCopyToClipboardButton: true,
      },
      themeCssSelector: (theme) =>
        theme.name === "neon-field-dark" ? ".dark" : false,
      styleOverrides: {
        borderRadius: "0.75rem",
        borderColor: ({ theme }) =>
          theme.type === "dark" ? "#253d47" : "#c5d4d9",
        codeFontFamily: "Inconsolata, monospace",
        codeFontSize: "0.92rem",
        codeLineHeight: "1.6",
        frames: {
          frameBoxShadowCssValue: "none",
          editorTabBarBorderBottomColor: ({ theme }) =>
            theme.type === "dark" ? "#253d47" : "#c5d4d9",
          editorActiveTabBorderColor: ({ theme }) =>
            theme.type === "dark" ? "#253d47" : "#c5d4d9",
          terminalTitlebarBorderBottomColor: ({ theme }) =>
            theme.type === "dark" ? "#253d47" : "#c5d4d9",
          terminalTitlebarDotsForeground: ({ theme }) =>
            theme.type === "dark" ? "#46c4be" : "#d99c43",
          terminalTitlebarDotsOpacity: "0.65",
          tooltipSuccessBackground: ({ theme }) =>
            theme.type === "dark" ? "#132c33" : "#f5ede0",
          tooltipSuccessForeground: ({ theme }) =>
            theme.type === "dark" ? "#88d6d2" : "#865513",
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
