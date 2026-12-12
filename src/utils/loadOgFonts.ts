import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import fs from "node:fs/promises";
import path from "node:path";

export const OG_FONT_NAME = "Google Sans Code";

export type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

const LOCAL_CANDIDATES: Record<400 | 700, string[]> = {
  400: [
    path.resolve("src/assets/fonts/GoogleSansCode-Regular.ttf"),
    "C:/Windows/Fonts/consola.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
  ],
  700: [
    path.resolve("src/assets/fonts/GoogleSansCode-Bold.ttf"),
    "C:/Windows/Fonts/consolab.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
  ],
};

async function readFirst(paths: string[]): Promise<ArrayBuffer | null> {
  for (const p of paths) {
    try {
      const buf = await fs.readFile(p);
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
    } catch {
      /* try next */
    }
  }
  return null;
}

async function fetchBuffer(url: string | URL): Promise<ArrayBuffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Font fetch failed: ${res.status}`);
  return res.arrayBuffer();
}

const make = (data: ArrayBuffer, weight: 400 | 700): OgFont => ({
  name: OG_FONT_NAME,
  data,
  weight,
  style: "normal",
});

/** Provider -> local file -> system font. Returns null if nothing usable. */
export async function loadOgFonts(url: URL): Promise<OgFont[] | null> {
  try {
    const fonts = (fontData as Record<string, any>)["--font-google-sans-code"];
    const regular = fonts && getFontPathByWeight(fonts, 400);
    const bold = fonts && getFontPathByWeight(fonts, 700);
    if (regular && bold) {
      const [r, b] = await Promise.all([
        fetchBuffer(experimental_getFontFileURL(regular, url)),
        fetchBuffer(experimental_getFontFileURL(bold, url)),
      ]);
      return [make(r, 400), make(b, 700)];
    }
  } catch (err) {
    console.warn("[og] font provider unavailable, falling back:", (err as Error).message);
  }

  const r = await readFirst(LOCAL_CANDIDATES[400]);
  if (!r) {
    console.warn("[og] no local font found, OG image will be skipped.");
    return null;
  }
  const b = (await readFirst(LOCAL_CANDIDATES[700])) ?? r;
  return [make(r, 400), make(b, 700)];
}