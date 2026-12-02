export function getVideoId(url: string): string | null {
    try {
      const u = new URL(url);
      if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
      if (u.pathname === "/watch") return u.searchParams.get("v");
      return u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] ?? null;
    } catch {
      return null;
    }
  }
  
  export type YouTubeMeta = { title: string; channel: string };
  
  const cache = new Map<string, Promise<YouTubeMeta>>();
  
  export function fetchYouTubeMeta(url: string): Promise<YouTubeMeta> {
    let p = cache.get(url);
    if (!p) {
      p = fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`)
        .then((r) => {
          if (!r.ok) throw new Error(`oEmbed ${r.status}`);
          return r.json();
        })
        .then((d) => ({ title: String(d.title), channel: String(d.author_name) }));
      // don't cache failures, so a later render can retry
      p.catch(() => cache.delete(url));
      cache.set(url, p);
    }
    return p;
  }
  