export default defineEventHandler(async (event) => {
  const { code, state } = getQuery(event)
  const expectedState = getCookie(event, googleStateCookie)
  const codeVerifier = getCookie(event, googleVerifierCookie)
  deleteCookie(event, googleStateCookie, { path: '/callback' })
  deleteCookie(event, googleVerifierCookie, { path: '/callback' })
  setHeader(event, 'Cache-Control', 'no-store')
  if (
    typeof code !== 'string' ||
    !expectedState ||
    state !== expectedState ||
    !codeVerifier
  ) {
    return sendRedirect(event, '/login?error=google')
  }
  try {
    const { client, clientId } = googleLogin(event)
    const { tokens } = await client.getToken({ code, codeVerifier })
    if (!tokens.id_token) return sendRedirect(event, '/login?error=google')
    await client.verifyIdToken({ idToken: tokens.id_token, audience: clientId })
    return sendRedirect(event, '/')
  } catch {
    return sendRedirect(event, '/login?error=google')
  }
})
