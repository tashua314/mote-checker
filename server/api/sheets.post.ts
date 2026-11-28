import { JWT } from 'google-auth-library'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ values?: unknown[] } | null>(event)
  const values = body?.values
  if (
    !Array.isArray(values) ||
    ![4, 9].includes(values.length) ||
    !values.every(
      (value) => typeof value === 'string' || typeof value === 'number'
    )
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid spreadsheet values',
    })
  }
  const { CLIENT_EMAIL, PRIVATE_KEY, YOUR_SPREADSHEET_ID } = process.env
  if (!CLIENT_EMAIL || !PRIVATE_KEY || !YOUR_SPREADSHEET_ID) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Spreadsheet is not configured',
    })
  }
  const client = new JWT({
    email: CLIENT_EMAIL,
    key: PRIVATE_KEY.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
  const sheet = encodeURIComponent(YOUR_SPREADSHEET_ID)
  const range = encodeURIComponent('シート1!A:D')
  try {
    await client.request({
      method: 'POST',
      url: `https://sheets.googleapis.com/v4/spreadsheets/${sheet}/values/${range}:append`,
      params: { valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS' },
      data: { values: [values] },
    })
    return 'Success!'
  } catch (cause) {
    console.error(
      'Failed to write to sheet',
      cause instanceof Error ? cause.name : 'Unknown error'
    )
    throw createError({
      statusCode: 502,
      statusMessage: 'Failed to write to sheet',
    })
  }
})
