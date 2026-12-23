// Returns the visitor's country from the hosting platform's geo header.
// On Vercel this is `x-vercel-ip-country`; Cloudflare sends `cf-ipcountry`.
// Locally neither exists and the client falls back to its time zone.
export async function GET(request: Request) {
  const country =
    request.headers.get("x-vercel-ip-country") ?? request.headers.get("cf-ipcountry") ?? null;
  return Response.json(
    { country: country && country !== "XX" ? country : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
