import { getEnv } from './utils';

// ============================================================================
// SecondMe OAuth Helpers
// ============================================================================

/**
 * Get OAuth authorization URL
 */
export function getOAuthUrl(state: string): string {
  const env = getEnv();
  const params = new URLSearchParams({
    client_id: env.clientId,
    redirect_uri: env.redirectUri,
    response_type: 'code',
    scope: 'user.info user.info.shades user.info.softmemory chat note.add',
    state,
  });

  // SecondMe OAuth 授权端点: https://go.second.me/oauth/?...
  return `${env.oauthUrl}?${params.toString()}`;
}

/**
 * Exchange authorization code for access token
 */
export async function exchangeCodeForToken(code: string): Promise<{
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  scope: string[];
}> {
  const env = getEnv();

  // 使用正确的 token 交换端点
  const tokenEndpoint = 'https://app.mindos.com/gate/lab/api/oauth/token/code';

  // 构建 form-urlencoded 格式的请求体
  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: env.redirectUri,
    client_id: env.clientId,
    client_secret: env.clientSecret,
  });

  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to exchange code for token: ${response.status} ${errorText}`);
  }

  const result = await response.json();

  // SecondMe API 响应格式: { code: 0, data: { ... } }
  if (result.code === 0) {
    return result.data;
  }

  throw new Error(`Token exchange failed: ${result.message || 'Unknown error'}`);
}

/**
 * Refresh access token
 */
export async function refreshAccessToken(refreshToken: string): Promise<{
  access_token: string;
  refresh_token: string;
  expires_in: number;
}> {
  const env = getEnv();

  const response = await fetch(env.tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: env.clientId,
      client_secret: env.clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to refresh token');
  }

  return response.json();
}

/**
 * Calculate token expiration date
 */
export function getTokenExpiresAt(expiresIn: number): Date {
  return new Date(Date.now() + expiresIn * 1000);
}

// ============================================================================
// SecondMe API Helpers
// ============================================================================

/**
 * Make authenticated request to SecondMe API
 */
export async function secondMeApiRequest<T = any>(
  endpoint: string,
  accessToken: string,
  options?: RequestInit
): Promise<T> {
  const env = getEnv();
  const url = `${env.apiBaseUrl}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`SecondMe API error: ${response.statusText}`);
  }

  const result = await response.json();

  // SecondMe API response format: { code: 0, data: {...} }
  if (result.code === 0) {
    return result.data;
  }

  throw new Error(`SecondMe API error: ${result.code}`);
}
