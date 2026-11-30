import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signatur für den Admin-Freigabelink. Die uuid allein reicht nicht, weil Inserierende sie
 * aus ihrem Bestätigungslink kennen. Schlüssel ist der Service-Role-Key, der nur auf dem Server liegt.
 */
function sign(uuid: string) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY fehlt");
  return createHmac("sha256", key).update(`release:${uuid}`).digest("base64url");
}

export function releaseToken(uuid: string) {
  return sign(uuid);
}

export function isValidReleaseToken(uuid: string, token: string | undefined) {
  if (!token) return false;
  const expected = Buffer.from(sign(uuid));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
