import { profile } from "../../data/portfolio";

/**
 * Serves the resume PDF from Google Drive on this site's own origin, so the browser can read it and
 * draw it ourselves (Drive's embedded viewer can't be restyled or have its toolbar removed).
 */
export async function GET() {
  const res = await fetch(`https://drive.google.com/uc?export=download&id=${profile.resumeId}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok || !res.body) return new Response("Resume unavailable", { status: 502 });

  return new Response(res.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
