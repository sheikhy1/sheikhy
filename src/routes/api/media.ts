import { createFileRoute } from "@tanstack/react-router";

function hostAllowed(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host.includes("@") || host === "localhost") return false;
  return (
    host === "cdninstagram.com" ||
    host.endsWith(".cdninstagram.com") ||
    host === "fbcdn.net" ||
    host.endsWith(".fbcdn.net") ||
    host.endsWith(".tiktokcdn.com") ||
    host.endsWith(".tiktokcdn-us.com") ||
    host.endsWith(".tiktokcdn-eu.com")
  );
}

function safeName(value: string | null): string {
  const cleaned = (value ?? "sheikhy").replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80);
  return cleaned || "sheikhy";
}

async function fetchAllowed(start: string, referer: string): Promise<Response | null> {
  let current = start;
  for (let hop = 0; hop < 3; hop += 1) {
    let url: URL;
    try {
      url = new URL(current);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" || !hostAllowed(url.hostname)) return null;
    const response = await fetch(url, {
      redirect: "manual",
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "*/*",
        Referer: referer,
      },
      signal: AbortSignal.timeout(20000),
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) return null;
      current = new URL(location, url).toString();
      continue;
    }
    return response;
  }
  return null;
}

export const Route = createFileRoute("/api/media")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const query = new URL(request.url).searchParams;
        const src = query.get("src") ?? "";
        const inline = query.get("inline") === "1";
        let target: URL;
        try {
          target = new URL(src);
        } catch {
          return new Response("Bad link", { status: 400 });
        }
        if (!hostAllowed(target.hostname)) return new Response("Blocked", { status: 400 });

        const referer = target.hostname.includes("instagram") || target.hostname.includes("fbcdn")
          ? "https://www.instagram.com/"
          : "https://www.tiktok.com/";

        const upstream = await fetchAllowed(target.toString(), referer);
        if (!upstream || !upstream.ok || !upstream.body) {
          return new Response("Unavailable", { status: 502 });
        }

        const length = Number(upstream.headers.get("content-length") ?? "0");
        if (length > 80_000_000) return new Response("Too large", { status: 413 });

        const type = upstream.headers.get("content-type") ?? "application/octet-stream";
        const name = safeName(query.get("name"));
        return new Response(upstream.body, {
          headers: {
            "Content-Type": type.split(";")[0] || "application/octet-stream",
            "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${name}"`,
            "Cache-Control": "private, max-age=300",
          },
        });
      },
    },
  },
});
