import { OAuth2Client } from 'google-auth-library'
import type { H3Event } from 'h3'

export const googleStateCookie = 'mote-google-state'
export const googleVerifierCookie = 'mote-google-pkce'

export function googleLogin(event: H3Event) {
  const config = useRuntimeConfig(event)
  const clientId = process.env.GOOGLE_CLIENT_ID || config.googleClientId
  const clientSecret =
    process.env.GOOGLE_CLIENT_SECRET || config.googleClientSecret
  if (!clientId || !clientSecret) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Google login is not configured',
    })
  }
  const callback = new URL(
    process.env.GOOGLE_REDIRECT_URI ||
      'https://mote-checker.techguide.jp/callback'
  )
  return {
    callback,
    clientId,
    client: new OAuth2Client({
      clientId,
      clientSecret,
      redirectUri: callback.href,
    }),
    cookie: {
      path: '/callback',
      httpOnly: true,
      sameSite: 'lax' as const,
      secure: callback.protocol === 'https:',
      maxAge: 600,
    },
  }
}
