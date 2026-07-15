import { google } from "googleapis";
import type { Context } from "hono";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SOURCES = new Set(["citizens-waitlist", "footer-newsletter"]);

/** Simple in-memory rate limit: max 5 requests / IP / minute */
const rateWindowMs = 60_000;
const rateLimit = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < rateWindowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > rateLimit;
}

function getClientIp(c: Context): string {
  return (
    c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ||
    c.req.header("x-real-ip") ||
    "unknown"
  );
}

function getSheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!email || !privateKey || !sheetId) {
    throw new Error("Missing Google Sheets configuration");
  }

  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return {
    sheets: google.sheets({ version: "v4", auth }),
    sheetId,
    range: process.env.GOOGLE_SHEET_RANGE || "Sheet1!A:C",
  };
}

export async function waitlistHandler(c: Context) {
  const ip = getClientIp(c);
  if (isRateLimited(ip)) {
    return c.json({ error: "Too many requests. Please try again later." }, 429);
  }

  let body: { email?: unknown; source?: unknown };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid JSON body." }, 400);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const source = typeof body.source === "string" ? body.source.trim() : "";

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return c.json({ error: "Please enter a valid email address." }, 400);
  }

  if (!ALLOWED_SOURCES.has(source)) {
    return c.json({ error: "Invalid source." }, 400);
  }

  try {
    const { sheets, sheetId, range } = getSheetsClient();
    const timestamp = new Date().toISOString();

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[timestamp, email, source]],
      },
    });

    return c.json({ ok: true });
  } catch (err) {
    console.error("[waitlist]", err);
    const message =
      err instanceof Error && err.message === "Missing Google Sheets configuration"
        ? "Waitlist is not configured yet."
        : "Could not save your email. Please try again.";
    return c.json({ error: message }, 500);
  }
}
