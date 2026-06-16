const DELINDA_AUTH_URL = "https://auth.delinda.site";
const SERVICE_ID = "fba6a96c-175e-4e7c-ba34-4ef5a6be38e2";

export async function POST() {
  const res = await fetch(`${DELINDA_AUTH_URL}/v1/auth-links`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: SERVICE_ID,
      redirect_url: typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "https://michel-bomber-leaderboard.delinda.site/auth/callback",
      scopes: ["profile", "email"],
    }),
  });

  const data = await res.json();

  if (!res.ok || !data.auth_url) {
    return Response.json({ error: data.error || "Failed to create auth link" }, { status: 500 });
  }

  return Response.json({ auth_url: data.auth_url });
}
