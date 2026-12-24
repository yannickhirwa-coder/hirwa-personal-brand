
const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const SITE_URL = configuredUrl.replace(/\/+$/, "");

export const SITE_NAME = "Hirwa Mpore Michel Yannick";
