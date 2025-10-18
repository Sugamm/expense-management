import jwt from 'jsonwebtoken'
import { getEnv } from '../config/env.js'

export type AccessTokenPayload = { userId: string }
export type RefreshTokenPayload = { userId: string, tokenId: string }

export function signAccessToken(payload: AccessTokenPayload) {
  const env = getEnv()
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: `${env.ACCESS_TOKEN_TTL_MIN}m` })
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const env = getEnv()
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload
}

export function signRefreshToken(payload: RefreshTokenPayload) {
  const env = getEnv()
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: `${env.REFRESH_TOKEN_TTL_DAYS}d` })
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  const env = getEnv()
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshTokenPayload
}

export function getRefreshCookieOptions() {
  const env = getEnv()
  return {
    httpOnly: true as const,
    secure: env.isProd,
    sameSite: 'lax' as const,
    maxAge: env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
    path: '/'
  }
}
