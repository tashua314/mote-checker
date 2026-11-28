import { randomBytes } from 'node:crypto'
import { CodeChallengeMethod } from 'google-auth-library'

export default defineEventHandler(async (event) => {
  const { callback, client, cookie } = googleLogin(event)
  if (getRequestURL(event).host !== callback.host) {
    return sendRedirect(event, new URL('/api/google-login', callback).href)
  }
  const state = randomBytes(32).toString('base64url')
  const { codeVerifier, codeChallenge } =
    await client.generateCodeVerifierAsync()
  setCookie(event, googleStateCookie, state, cookie)
  setCookie(event, googleVerifierCookie, codeVerifier, cookie)
  setHeader(event, 'Cache-Control', 'no-store')
  return sendRedirect(
    event,
    client.generateAuthUrl({
      scope: ['openid', 'profile', 'email'],
      state,
      code_challenge: codeChallenge,
      code_challenge_method: CodeChallengeMethod.S256,
    })
  )
})
