import { SITE } from "@/consts";
import type { APIContext } from "astro";
import { getAllPosts } from "@/utils/data-utils";
import { Resvg, type ResvgRenderOptions } from "@resvg/resvg-js";
import { encode } from "html-entities";
import path from "node:path";
import sharp from "sharp";

const dimensions = {
  width: 1200,
  height: 630,
};

const MAX_TITLE_WIDTH = 1060;
const FONT_PATH = path.join(process.cwd(), "fonts", "Nunito-Bold.ttf");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let embeddedImagesPromise: Promise<{
  logoBase64: string;
  bannerBase64: string;
}> | null = null;

function getEmbeddedImages() {
  if (!embeddedImagesPromise) {
    embeddedImagesPromise = Promise.all([
      sharp(path.join(PUBLIC_DIR, "logo.webp")).png().toBuffer(),
      sharp(path.join(PUBLIC_DIR, "banner.webp")).png().toBuffer(),
    ]).then(([logoPng, bannerPng]) => ({
      logoBase64: `data:image/png;base64,${logoPng.toString("base64")}`,
      bannerBase64: `data:image/png;base64,${bannerPng.toString("base64")}`,
    }));
  }
  return embeddedImagesPromise;
}

const measureFontOptions: ResvgRenderOptions = {
  font: {
    fontFiles: [FONT_PATH],
    loadSystemFonts: false,
    defaultFontFamily: "Nunito",
  },
  logLevel: "off",
};

function measureTextWidth(text: string, fontSize: number): number {
  const svg = `<svg width="3000" height="200" xmlns="http://www.w3.org/2000/svg"><text x="1500" y="100" font-family="Nunito" font-size="${fontSize}" font-weight="bold" text-anchor="middle">${encode(text)}</text></svg>`;
  return new Resvg(svg, measureFontOptions).getBBox()?.width ?? 0;
}

function fitTextWithEllipsis(
  text: string,
  fontSize: number,
  maxWidth: number,
): string {
  if (measureTextWidth(text, fontSize) <= maxWidth) return text;
  let end = text.length;
  while (
    end > 1 &&
    measureTextWidth(text.slice(0, end).trimEnd() + "...", fontSize) > maxWidth
  ) {
    end--;
  }
  return text.slice(0, end).trimEnd() + "...";
}

interface TitleLayout {
  lines: string[];
  fontSize: number;
  yPositions: number[];
}

function layoutTitle(title: string, baseSize: number): TitleLayout {
  const normalized = title.trim().replace(/\s+/g, " ");
  const words = normalized.split(" ");

  if (measureTextWidth(normalized, baseSize) <= MAX_TITLE_WIDTH) {
    return { lines: [normalized], fontSize: baseSize, yPositions: [420] };
  }

  if (words.length === 1) {
    for (let fontSize = baseSize - 2; fontSize >= 36; fontSize -= 2) {
      if (measureTextWidth(normalized, fontSize) <= MAX_TITLE_WIDTH) {
        return { lines: [normalized], fontSize, yPositions: [420] };
      }
    }
    return {
      lines: [fitTextWithEllipsis(normalized, 36, MAX_TITLE_WIDTH)],
      fontSize: 36,
      yPositions: [420],
    };
  }

  for (let fontSize = 60; fontSize >= 48; fontSize -= 2) {
    let bestSplit: {
      lines: [string, string];
      maxW: number;
      diff: number;
    } | null = null;

    for (let i = 1; i < words.length; i++) {
      const firstLine = words.slice(0, i).join(" ");
      const secondLine = words.slice(i).join(" ");
      const w1 = measureTextWidth(firstLine, fontSize);
      const w2 = measureTextWidth(secondLine, fontSize);
      const maxW = Math.max(w1, w2);
      const diff = Math.abs(w1 - w2);

      if (
        !bestSplit ||
        maxW < bestSplit.maxW - 1 ||
        (Math.abs(maxW - bestSplit.maxW) <= 1 && diff < bestSplit.diff)
      ) {
        bestSplit = { lines: [firstLine, secondLine], maxW, diff };
      }
    }

    if (bestSplit && bestSplit.maxW <= MAX_TITLE_WIDTH) {
      return { lines: bestSplit.lines, fontSize, yPositions: [380, 450] };
    }
  }

  // Fallback for exceptionally long titles: wrap into up to 3 lines at 46px
  const fallbackSize = 46;
  const lines: string[] = [];
  let idx = 0;
  while (idx < words.length && lines.length < 3) {
    if (lines.length === 2) {
      lines.push(
        fitTextWithEllipsis(
          words.slice(idx).join(" "),
          fallbackSize,
          MAX_TITLE_WIDTH,
        ),
      );
      idx = words.length;
      break;
    }
    let line = words[idx];
    idx++;
    while (idx < words.length) {
      const candidate = `${line} ${words[idx]}`;
      if (measureTextWidth(candidate, fallbackSize) > MAX_TITLE_WIDTH) break;
      line = candidate;
      idx++;
    }
    lines.push(line);
  }

  return {
    lines,
    fontSize: fallbackSize,
    yPositions: lines.length === 3 ? [356, 416, 476] : [380, 450],
  };
}

// Enable static pre-rendering for OG images
export const prerender = true;

// Define paths for static pre-rendering
export async function getStaticPaths() {
  const posts = await getAllPosts();
  return [
    // Default site path
    { params: { id: "og" } },
    // Path for each post
    ...posts.map((post) => ({
      params: { id: post.id },
    })),
  ];
}

// Get the post title from the URL parameter
export async function GET({ params, site }: APIContext) {
  // Get post info from the params
  const postId = params.id;

  let title = SITE.title;
  let titleSize = 72;

  // If a post ID is provided, find the post and use its title
  if (postId !== "og") {
    const posts = await getAllPosts();
    const post = posts.find((post) => post.id === postId);
    if (post) {
      title = post.data.title;
      titleSize = 64;
    }
  }

  const titleLayout = layoutTitle(title, titleSize);
  const { logoBase64, bannerBase64 } = await getEmbeddedImages();

  // Create the OG image
  const svg = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
    <svg width="${dimensions.width}" height="${dimensions.height}" viewBox="0 0 ${dimensions.width} ${dimensions.height}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <defs>
        <clipPath id="circleClip">
          <circle cx="0" cy="0" r="100" />
        </clipPath>
      </defs>
      
      <!-- Background image -->
      <image xlink:href="${bannerBase64}" width="${dimensions.width}" height="${dimensions.height}" preserveAspectRatio="xMidYMid slice" />
      
      <!-- Semi-transparent overlay -->
      <rect width="${dimensions.width}" height="${dimensions.height}" fill="#081115" opacity="0.52" />
      
      <!-- Logo with proper centering -->
      <g transform="translate(600, 180)">
        <!-- Circle background -->
        <circle cx="0" cy="0" r="100" fill="#0d171d" stroke="#358d91" stroke-width="10" />
        <!-- Logo image properly centered -->
        <image xlink:href="${logoBase64}" x="-100" y="-100" width="200" height="200" preserveAspectRatio="xMidYMid slice" clip-path="url(#circleClip)" />
      </g>
      <!-- Title fitted cleanly within horizontal margins -->
      ${titleLayout.lines
        .map(
          (line, index) => `<text 
            x="600" 
            y="${titleLayout.yPositions[index]}"
            font-family="Nunito" 
            font-size="${titleLayout.fontSize}" 
            font-weight="bold" 
            text-anchor="middle" 
            fill="#f7f0de"
          >
            ${encode(line)}
          </text>`,
        )
        .join("")}
      
      <!-- Site name at the bottom (only for post images) -->
      <text 
        x="600" 
        y="550" 
        font-family="Nunito" 
        font-size="38" 
        font-weight="bold" 
        text-anchor="middle" 
        fill="#46c4be"
      >
        ${new URL(site!.href).hostname}
      </text>
    </svg>
  `;

  // Configure resvg with font and size options
  const opts: ResvgRenderOptions = {
    font: {
      fontFiles: [FONT_PATH],
      loadSystemFonts: false, // Fall back to system fonts if needed
      defaultFontFamily: "Nunito",
    },
    background: "transparent",
    fitTo: {
      mode: "width" as const,
      value: dimensions.width,
    },
  };

  // Render SVG to PNG
  const resvg = new Resvg(svg, opts);
  const pngData = resvg.render().asPng();

  // Return PNG with proper headers
  return new Response(pngData, {
    headers: { "Content-Type": "image/png" },
  });
}
