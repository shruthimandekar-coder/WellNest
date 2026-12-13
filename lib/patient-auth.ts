import "server-only";

export function getPatientEmailRedirectUrl(request: Request) {
  const configuredUrl = process.env.APP_URL;
  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const baseUrl = configuredUrl
    || (vercelProductionUrl ? `https://${vercelProductionUrl}` : request.url);

  return new URL("/portal/auth/callback", baseUrl).toString();
}
