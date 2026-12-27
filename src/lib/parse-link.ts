export type Platform = "instagram" | "tiktok" | "unknown";

export type Kind =
  | "reel"
  | "story"
  | "highlight"
  | "post"
  | "profile"
  | "tv"
  | "video"
  | "sound"
  | "photo"
  | "unknown";

export type ParsedLink = {
  input: string;
  href: string;
  platform: Platform;
  kind: Kind;
  handle: string;
  code: string;
};

const IG_RESERVED = new Set([
  "reel",
  "reels",
  "p",
  "tv",
  "stories",
  "explore",
  "accounts",
  "direct",
  "about",
  "legal",
  "privacy",
  "developer",
  "directory",
  "emails",
  "challenge",
  "share",
  "ar",
  "en",
]);

export function normalizeInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("@")) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function cleanHandle(value: string | undefined): string {
  if (!value) return "";
  const handle = value.replace(/^@/, "").split("?")[0]?.trim() ?? "";
  if (!/^[A-Za-z0-9._]{1,40}$/.test(handle)) return "";
  return handle;
}

function hostOf(url: URL): string {
  return url.hostname.replace(/^www\./, "").toLowerCase();
}

function parseInstagram(url: URL): ParsedLink {
  const parts = url.pathname.split("/").filter(Boolean);
  const base = {
    input: url.toString(),
    href: url.toString(),
    platform: "instagram" as const,
    kind: "unknown" as Kind,
    handle: "",
    code: "",
  };

  const head = parts[0] ?? "";
  if (head === "reel" || head === "reels") {
    return { ...base, kind: "reel", code: parts[1] ?? "" };
  }
  if (head === "p") return { ...base, kind: "post", code: parts[1] ?? "" };
  if (head === "tv") return { ...base, kind: "tv", code: parts[1] ?? "" };
  if (head === "stories" && parts[1] === "highlights") {
    return { ...base, kind: "highlight", code: parts[2] ?? "" };
  }
  if (head === "stories") {
    return {
      ...base,
      kind: "story",
      handle: cleanHandle(parts[1]),
      code: parts[2] ?? "",
    };
  }
  if (head === "share") {
    const slot = parts[1] === "reel" ? "reel" : "post";
    return { ...base, kind: slot, code: parts[2] ?? parts[1] ?? "" };
  }
  if (head && !IG_RESERVED.has(head)) {
    return { ...base, kind: "profile", handle: cleanHandle(head) };
  }
  return base;
}

function parseTikTok(url: URL): ParsedLink {
  const parts = url.pathname.split("/").filter(Boolean);
  const base = {
    input: url.toString(),
    href: url.toString(),
    platform: "tiktok" as const,
    kind: "video" as Kind,
    handle: "",
    code: "",
  };
  const host = hostOf(url);
  if (host === "vm.tiktok.com" || host === "vt.tiktok.com") {
    return { ...base, code: parts[0] ?? "" };
  }
  if (parts[0] === "t" || parts[0] === "v") {
    return { ...base, code: parts[1] ?? "" };
  }
  if (parts[0] === "music") {
    return { ...base, kind: "sound", code: parts[1] ?? "" };
  }
  if (parts[0]?.startsWith("@")) {
    const handle = cleanHandle(parts[0]);
    if (parts[1] === "video") {
      return { ...base, kind: "video", handle, code: parts[2] ?? "" };
    }
    if (parts[1] === "photo") {
      return { ...base, kind: "photo", handle, code: parts[2] ?? "" };
    }
    return { ...base, kind: "profile", handle };
  }
  return { ...base, code: parts[0] ?? "" };
}

export function parseLink(raw: string): ParsedLink | null {
  const normalized = normalizeInput(raw);
  if (!normalized) return null;

  if (normalized.startsWith("@")) {
    const handle = cleanHandle(normalized);
    if (!handle) return null;
    return {
      input: raw.trim(),
      href: `https://www.instagram.com/${handle}/`,
      platform: "instagram",
      kind: "profile",
      handle,
      code: "",
    };
  }

  let url: URL;
  try {
    url = new URL(normalized);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const host = hostOf(url);
  if (host === "instagram.com" || host === "m.instagram.com" || host === "l.instagram.com") {
    return parseInstagram(url);
  }
  if (
    host === "tiktok.com" ||
    host === "m.tiktok.com" ||
    host === "vm.tiktok.com" ||
    host === "vt.tiktok.com"
  ) {
    return parseTikTok(url);
  }

  return {
    input: raw.trim(),
    href: url.toString(),
    platform: "unknown",
    kind: "unknown",
    handle: "",
    code: "",
  };
}

export function fileNameFor(
  parsed: ParsedLink,
  format: "mp4" | "mp3",
  quality: "hd" | "fhd" | "uhd",
): string {
  const who = (parsed.handle || "piece").toLowerCase();
  const code = (parsed.code || "link").slice(0, 24).toLowerCase();
  const photo = parsed.kind === "photo" || parsed.kind === "profile";
  const ext = parsed.platform === "tiktok" && format === "mp3" ? "mp3" : photo ? "jpg" : "mp4";
  const q = ext === "mp4" && parsed.platform === "tiktok" ? `_${quality}` : "";
  const raw = `sheikhy_${parsed.platform}_${parsed.kind}_${who}_${code}${q}.${ext}`;
  return raw.replace(/[^a-z0-9._-]/g, "");
}
