import { createServerFn } from "@tanstack/react-start";
import { parseLink, type ParsedLink } from "@/lib/parse-link";

export type MediaFile = {
  label: string;
  ext: "mp4" | "mp3" | "jpg";
  url: string;
};

export type ResolvedMedia =
  | {
      ok: true;
      title: string;
      author: string;
      thumb: string;
      items: MediaFile[];
    }
  | { ok: false; reason: "invalid" | "unavailable" };

const TIKTOK_HOSTS = new Set([
  "tiktok.com",
  "www.tiktok.com",
  "m.tiktok.com",
  "vm.tiktok.com",
  "vt.tiktok.com",
]);

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function unescapeMedia(raw: string): string {
  return raw.replace(/\\+\//g, "/").replace(/\\u0026/g, "&");
}

function pullText(html: string, key: string): string {
  const needle = `${key}\\":\\"`;
  const at = html.indexOf(needle);
  if (at < 0) return "";
  const start = at + needle.length;
  const end = html.indexOf('\\"', start);
  if (end < 0) return "";
  return html.slice(start, end);
}

function pullQuoted(html: string, key: string): string[] {
  const needle = `${key}\\":\\"`;
  const found: string[] = [];
  let from = 0;
  while (from < html.length) {
    const at = html.indexOf(needle, from);
    if (at < 0) break;
    const start = at + needle.length;
    const end = html.indexOf('\\"', start);
    if (end < 0) break;
    const url = unescapeMedia(html.slice(start, end));
    if (url.startsWith("https://") && url.includes("cdninstagram.com") && !url.includes("/rsrc.php")) {
      found.push(url);
    }
    from = end + 2;
  }
  return found;
}

function extOf(url: string): MediaFile["ext"] | null {
  const path = url.split("?")[0]?.toLowerCase() ?? "";
  if (path.endsWith(".mp4")) return "mp4";
  if (path.endsWith(".jpg") || path.endsWith(".jpeg") || path.endsWith(".webp") || path.endsWith(".png")) {
    return "jpg";
  }
  if (url.includes("/o1/v/") || url.includes(".mp4")) return "mp4";
  if (url.includes("scontent") || url.includes("/v/t51.")) return "jpg";
  return null;
}

function uniqueFiles(urls: string[]): MediaFile[] {
  const seen = new Set<string>();
  const items: MediaFile[] = [];
  for (const url of urls) {
    const ext = extOf(url);
    if (!ext) continue;
    const bare = url.split("?")[0] ?? url;
    if (seen.has(bare)) continue;
    seen.add(bare);
    const label = ext === "mp4" ? "MP4" : "JPG";
    items.push({ label, ext, url });
    if (items.length >= 8) break;
  }
  return items;
}

async function fromInstagram(parsed: ParsedLink): Promise<ResolvedMedia> {
  const code = parsed.code.replace(/[^A-Za-z0-9_-]/g, "");
  const handle = parsed.handle.replace(/[^A-Za-z0-9._]/g, "");
  const paths: string[] = [];
  if (code && (parsed.kind === "reel" || parsed.kind === "post" || parsed.kind === "tv" || parsed.kind === "unknown")) {
    const slot = parsed.kind === "tv" ? "tv" : parsed.kind === "post" ? "p" : "reel";
    paths.push(`https://www.instagram.com/${slot}/${code}/embed/captioned/`);
    if (slot !== "p") paths.push(`https://www.instagram.com/p/${code}/embed/captioned/`);
  }
  if (parsed.kind === "highlight" && code) {
    paths.push(`https://www.instagram.com/stories/highlights/${code}/embed/captioned/`);
  }
  if (parsed.kind === "story" && handle) {
    paths.push(`https://www.instagram.com/stories/${handle}/embed/captioned/`);
    if (code) paths.push(`https://www.instagram.com/stories/${handle}/${code}/embed/captioned/`);
  }
  if (paths.length === 0 && code) {
    paths.push(`https://www.instagram.com/reel/${code}/embed/captioned/`);
  }
  if (paths.length === 0) return { ok: false, reason: "unavailable" };

  for (const page of paths) {
    try {
      const response = await fetch(page, {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "text/html",
          "Accept-Language": "en",
        },
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) continue;
      const html = await response.text();
      const videos = pullQuoted(html, "video_url");
      const images = pullQuoted(html, "display_url");
      const items = uniqueFiles([...videos, ...images]);
      if (items.length === 0) continue;
      const author = pullText(html, "username").replace(/[^A-Za-z0-9._]/g, "") || handle;
      const titleRaw = html.match(/text\\":\\"(.*?)\\"/)?.[1] ?? "";
      const title = unescapeMedia(titleRaw).replace(/\\n/g, " ").replace(/\\u[\da-fA-F]{4}/g, " ").slice(0, 180);
      const thumb = items.find((item) => item.ext === "jpg")?.url ?? "";
      return { ok: true, title, author: author.replace(/[^A-Za-z0-9._]/g, ""), thumb, items };
    } catch {
      continue;
    }
  }
  return { ok: false, reason: "unavailable" };
}

async function fromTikTok(href: string): Promise<ResolvedMedia> {
  let host = "";
  try {
    host = new URL(href).hostname.toLowerCase();
  } catch {
    return { ok: false, reason: "invalid" };
  }
  if (!TIKTOK_HOSTS.has(host)) return { ok: false, reason: "invalid" };

  try {
    const response = await fetch(`https://www.tikwm.com/api/?hd=1&url=${encodeURIComponent(href)}`, {
      headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return { ok: false, reason: "unavailable" };
    const json = (await response.json()) as {
      code?: number;
      data?: {
        title?: unknown;
        cover?: unknown;
        play?: unknown;
        hdplay?: unknown;
        music?: unknown;
        images?: unknown;
        author?: { unique_id?: unknown; nickname?: unknown };
      };
    };
    const data = json.data;
    if (!data || json.code !== 0) return { ok: false, reason: "unavailable" };
    const items: MediaFile[] = [];
    const push = (label: string, ext: MediaFile["ext"], value: unknown) => {
      if (typeof value !== "string" || !value.startsWith("https://")) return;
      if (items.some((item) => item.url === value)) return;
      items.push({ label, ext, url: value });
    };
    push("HD", "mp4", data.hdplay);
    push("MP4", "mp4", data.play);
    push("MP3", "mp3", data.music);
    if (Array.isArray(data.images)) {
      for (const image of data.images) {
        if (typeof image === "string") push("JPG", "jpg", image);
        else if (image && typeof image === "object" && "url" in image) push("JPG", "jpg", (image as { url: unknown }).url);
      }
    }
    if (items.length === 0) return { ok: false, reason: "unavailable" };
    const author =
      cleanText(data.author?.unique_id, 40) || cleanText(data.author?.nickname, 40);
    const thumb = typeof data.cover === "string" ? data.cover : "";
    return { ok: true, title: cleanText(data.title, 180), author, thumb, items };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}

export const resolveMedia = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (!input || typeof input !== "object" || !("url" in input)) throw new Error("Missing url");
    const url = (input as { url: unknown }).url;
    if (typeof url !== "string" || url.length < 8 || url.length > 600) throw new Error("Bad url");
    return { url };
  })
  .handler(async ({ data }): Promise<ResolvedMedia> => {
    const parsed = parseLink(data.url);
    if (!parsed || parsed.platform === "unknown") return { ok: false, reason: "invalid" };
    if (parsed.platform === "tiktok") return fromTikTok(parsed.href);
    return fromInstagram(parsed);
  });
