export type WaitlistSource = "citizens-waitlist" | "footer-newsletter";

export type SubscribeResult =
  | { ok: true }
  | { ok: false; error: string };

export async function subscribeEmail(
  email: string,
  source: WaitlistSource,
): Promise<SubscribeResult> {
  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
    };

    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || "Something went wrong. Please try again.",
      };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}
