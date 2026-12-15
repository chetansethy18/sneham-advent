// Vercel Routing Middleware: after Jan 1 the whole site is closed (server-side, so
// pages, photos and text can no longer be fetched). Santa's mailbox keeps working.
//
// Closes at 2 Jan 2027, 00:00 IST (= 1 Jan 2027, 18:30 UTC).
const CLOSE_AT = Date.parse("2027-01-01T18:30:00Z");

// Still allowed after closing: Santa's mailbox + its API
const ALWAYS_OPEN = ["/santa", "/santa.html", "/api/answers", "/api/delete"];

const CLOSED_PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Closed</title>
<style>
  html,body{height:100%;margin:0}
  body{display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;
       background:#fff8f0;color:#4a2f38;text-align:center;padding:20px;box-sizing:border-box}
  p{margin:6px 0} .s{color:#8c6e77;font-size:.95rem}
</style></head>
<body><div><p style="font-size:2rem">🌙</p><p>This page is closed now.</p><p class="s">Thank you for visiting.</p></div></body></html>`;

export default function middleware(request) {
  const url = new URL(request.url);
  if (ALWAYS_OPEN.includes(url.pathname)) return;

  const forceClosed = url.searchParams.get("closed") === "1"; // for testing the closed view
  if (Date.now() < CLOSE_AT && !forceClosed) return;

  return new Response(CLOSED_PAGE, {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
