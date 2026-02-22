const API_BASE_URL = process.env.OKATLAS_API_BASE_URL ?? "http://localhost:8000";
const USER_ID = process.env.OKATLAS_USER_ID;

export function getApiBaseUrl(): string {
  return API_BASE_URL.endsWith("/") ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
}

export function getConfiguredUserId(): string {
  if (!USER_ID) {
    throw new Error("Missing OKATLAS_USER_ID environment variable.");
  }
  return USER_ID;
}
