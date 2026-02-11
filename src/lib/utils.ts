import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Read environment variables with type safety
export function getEnv() {
  return {
    clientId: process.env.SECONDME_CLIENT_ID!,
    clientSecret: process.env.SECONDME_CLIENT_SECRET!,
    redirectUri: process.env.SECONDME_REDIRECT_URI!,
    apiBaseUrl: process.env.SECONDME_API_BASE_URL!,
    oauthUrl: process.env.SECONDME_OAUTH_URL!,
    tokenEndpoint: process.env.SECONDME_TOKEN_ENDPOINT!,
    accessTokenTtl: parseInt(process.env.ACCESS_TOKEN_TTL || '7200'),
    refreshTokenTtl: parseInt(process.env.REFRESH_TOKEN_TTL || '2592000'),
  };
}

// Generate random state for OAuth
export function generateState(): string {
  return Math.random().toString(36).substring(2, 15) +
         Math.random().toString(36).substring(2, 15);
}
