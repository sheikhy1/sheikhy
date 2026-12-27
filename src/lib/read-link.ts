import { createServerFn } from "@tanstack/react-start";

export type PublicRead =
  | {
      ok: true;
      title: string;
      author: string;
      authorUrl: string;
      thumb: string;
    }
  | { ok: false; reason: "not-tiktok" | "unavailable" };

const TIKTOK_HOSTS = new Set(["tiktok.com", "www.tiktok.com", "m.tiktok.com", "vm.tiktok.com", "vt.tiktok.com"]);

function allowThumb(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("https://")) return "";
  try {
    const host = new URL(value).hostname.toLowerCase();
    if (host === "tiktok.com" || host.endsWith(".tiktok.com") || host.endsWith(".tiktokcdn.com")) {
      return value;
    }
  } catch {
    return "";
  }
  return "";
}

export const readPublicLink = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (!input || typeof input !== "object" || !("url" in input)) {
      throw new Error("Missing url");
    }
    const url = (input as { url: unknown }).url;
    if (typeof url !== "string" || url.length < 12 || url.length > 600) {
      throw new Error("Bad url");
    }
    return { url };
  })
  .handler(async ({ data }): Promise<PublicRead> => {
    let parsed: URL;
    try {
      parsed = new URL(data.url);
    } catch {
      return { ok: false, reason: "not-tiktok" };
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { ok: false, reason: "not-tiktok" };
    }
    if (!TIKTOK_HOSTS.has(parsed.hostname.toLowerCase())) {
      return { ok: false, reason: "not-tiktok" };
    }

    const endpoint = `https://www.tiktok.com/oembed?url=${encodeURIComponent(parsed.toString())}`;
    try {
      const response = await fetch(endpoint, {
        headers: {
          Accept: "application/json",
          "User-Agent": "SHEIKHY/1.0",
        },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return { ok: false, reason: "unavailable" };
      const json = (await response.json()) as {
        title?: unknown;
        author_name?: unknown;
        author_url?: unknown;
        thumbnail_url?: unknown;
      };
      const title = typeof json.title === "string" ? json.title.slice(0, 280) : "";
      const author = typeof json.author_name === "string" ? json.author_name.slice(0, 80) : "";
      const authorUrl = typeof json.author_url === "string" ? json.author_url.slice(0, 300) : "";
      return { ok: true, title, author, authorUrl, thumb: allowThumb(json.thumbnail_url) };
    } catch {
      return { ok: false, reason: "unavailable" };
    }
  });
