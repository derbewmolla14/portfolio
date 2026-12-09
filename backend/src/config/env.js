import "dotenv/config";

export const port = Number.parseInt(process.env.PORT || "5000", 10);
export const frontendOrigins = (
  process.env.FRONTEND_ORIGIN ||
  "http://localhost:5173,http://127.0.0.1:5173,https://portfolio-ivory-two-32.vercel.app"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export function isAllowedFrontendOrigin(origin) {
  if (frontendOrigins.includes(origin)) return true;

  try {
    const url = new URL(origin);
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      url.hostname.endsWith(".vercel.app")
    );
  } catch {
    return false;
  }
}

