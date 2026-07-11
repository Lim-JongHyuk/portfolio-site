import { NextRequest, NextResponse } from "next/server";

function renderMessage(status: "success" | "error", payload: unknown) {
  return `
<!doctype html>
<html>
  <body>
    <script>
      (function() {
        function receiveMessage(e) {
          window.opener.postMessage(
            'authorization:github:${status}:${JSON.stringify(payload).replace(/'/g, "\\'")}',
            e.origin
          );
          window.removeEventListener("message", receiveMessage, false);
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script>
  </body>
</html>`;
}

export async function GET(request: NextRequest) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  const code = request.nextUrl.searchParams.get("code");

  if (!clientId || !clientSecret) {
    return new NextResponse(
      renderMessage("error", { message: "OAuth client is not configured" }),
      { headers: { "content-type": "text/html" } }
    );
  }

  if (!code) {
    return new NextResponse(
      renderMessage("error", { message: "Missing OAuth code" }),
      { headers: { "content-type": "text/html" } }
    );
  }

  const tokenResponse = await fetch(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    }
  );

  const tokenData = await tokenResponse.json();

  if (!tokenResponse.ok || tokenData.error) {
    return new NextResponse(
      renderMessage("error", {
        message: tokenData.error_description ?? "Failed to exchange OAuth code",
      }),
      { headers: { "content-type": "text/html" } }
    );
  }

  return new NextResponse(
    renderMessage("success", {
      token: tokenData.access_token,
      provider: "github",
    }),
    { headers: { "content-type": "text/html" } }
  );
}
