import { NextResponse, type NextRequest } from "next/server";

export const dynamic = "force-dynamic";

// Pas 2 din autentificare: GitHub ne trimite înapoi cu un cod, îl schimbăm pe un
// token și îl transmitem panoului de administrare (Sveltia CMS) prin postMessage.
export async function GET(req: NextRequest) {
  const params = new URL(req.url).searchParams;
  const code = params.get("code");
  const state = params.get("state");
  const expectedState = req.cookies.get("cms_oauth_state")?.value;
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;

  let message: string;

  if (!state || !expectedState || state !== expectedState) {
    message = `error:${JSON.stringify({ error: "Sesiune de autentificare invalidă sau expirată. Încearcă din nou." })}`;
  } else if (!code || !clientId || !clientSecret) {
    message = `error:${JSON.stringify({ error: "Configurare incompletă sau cod lipsă." })}`;
  } else {
    try {
      const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
      });
      const data = (await res.json()) as { access_token?: string; error?: string };

      message = data.access_token
        ? `success:${JSON.stringify({ token: data.access_token, provider: "github" })}`
        : `error:${JSON.stringify({ error: data.error || "Nu am putut obține token-ul." })}`;
    } catch {
      message = `error:${JSON.stringify({ error: "Eroare de rețea la autentificare." })}`;
    }
  }

  const payload = `authorization:github:${message}`;
  // Token-ul pleacă doar către o fereastră de pe același domeniu (panoul /admin).
  const html = `<!doctype html><html><body><script>
    (function () {
      if (!window.opener) return;
      var origin = window.location.origin;
      function receiveMessage(e) {
        if (e.source !== window.opener || e.origin !== origin) return;
        window.opener.postMessage(${JSON.stringify(payload).replace(/</g, "\\u003c")}, origin);
        window.removeEventListener("message", receiveMessage, false);
      }
      window.addEventListener("message", receiveMessage, false);
      window.opener.postMessage("authorizing:github", origin);
    })();
  </script></body></html>`;

  const response = new NextResponse(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
  response.cookies.set("cms_oauth_state", "", { path: "/api/callback", maxAge: 0 });
  return response;
}
