/**
 * White-label branding. Every user-visible brand string and color is read
 * from here so a deployment can rebrand by setting env vars, no code edits.
 *
 *   NEXT_PUBLIC_BRAND_NAME       Product name shown in sidebar, <title>, etc.  (default: "wacrm")
 *   NEXT_PUBLIC_BRAND_SHORT      1–2 letter mark used in the favicon.           (default: first letter of name)
 *   NEXT_PUBLIC_BRAND_DESCRIPTION Meta description.                             (default: generic)
 *   NEXT_PUBLIC_BRAND_COLOR      Hex color for favicon / theme-color.          (default: #7c3aed)
 *   NEXT_PUBLIC_BRAND_FALLBACK_URL Invite-link fallback origin when the request host can't be derived.
 *
 * NEXT_PUBLIC_* values are inlined at build time, so rebuild after changing.
 */
const env = (v: string | undefined, fallback: string) => {
  const trimmed = v?.trim();
  return trimmed ? trimmed : fallback;
};

const name = env(process.env.NEXT_PUBLIC_BRAND_NAME, "wacrm");

export const BRAND = {
  name,
  short: env(process.env.NEXT_PUBLIC_BRAND_SHORT, name.charAt(0).toUpperCase()),
  description: env(
    process.env.NEXT_PUBLIC_BRAND_DESCRIPTION,
    "Self-hostable CRM for WhatsApp.",
  ),
  color: env(process.env.NEXT_PUBLIC_BRAND_COLOR, "#7c3aed"),
  fallbackUrl: env(
    process.env.NEXT_PUBLIC_BRAND_FALLBACK_URL,
    "https://wacrm.tech",
  ),
} as const;
