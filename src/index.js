import html from "./seite.html";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/kostenerstattung-berechnen") {
      return Response.redirect(url.origin + "/kostenerstattung-berechnen/" + url.search, 301);
    }
    if (url.pathname === "/kostenerstattung-berechnen/" || url.pathname === "/kostenerstattung-berechnen/index.html") {
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
          "x-content-type-options": "nosniff",
          "referrer-policy": "strict-origin-when-cross-origin",
        },
      });
    }
    return new Response("Nicht gefunden", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  },
};
