import { expect, test } from '@playwright/test'

test('60問の回答、採点、チャート、共有リンクを維持する', async ({
  page,
  context,
}) => {
  const sheetsRequests: unknown[] = []
  await page.route('**/api/sheets', async (route) => {
    sheetsRequests.push(route.request().postDataJSON())
    await route.fulfill({ status: 200, body: 'Success!' })
  })
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByLabel('お名前').fill('確認 & テスト')
  await page.getByRole('button', { name: 'モテチェッカーを始める' }).click()
  await expect(page).toHaveURL(/\/survey\?/)
  const sliders = page.getByRole('slider')
  await expect(sliders).toHaveCount(60)
  for (const slider of await sliders.all()) await slider.press('End')
  await page.getByRole('button', { name: '回答する' }).click()
  await expect(page).toHaveURL(/\/results$/)
  await expect(page.getByText('総合：100点')).toBeVisible()
  await expect(page.locator('canvas')).toBeVisible()
  await expect.poll(() => sheetsRequests.length).toBe(1)
  expect(sheetsRequests[0]).toEqual({
    values: [expect.any(String), '', '確認 & テスト', 5, 5, 5, 5, 5, 5],
  })
  await page.getByRole('button', { name: '結果をシェアする' }).click()
  await expect(page.getByText(/リンクをコピーしました/)).toBeVisible()
  const text = await page.evaluate(() => navigator.clipboard.readText())
  const sharedURL = new URL(text.split('\n')[1])
  expect(sharedURL.searchParams.get('checkee')).toBe('確認 & テスト')
  await page.goto(sharedURL.href)
  await expect(page.getByText('総合：100点')).toBeVisible()
  await expect(page.locator('canvas')).toBeVisible()
})

test('Googleの認証開始はPKCEを使用し、未開始のコールバックは拒否する', async ({
  request,
  baseURL,
}) => {
  const callback = await request.get('/callback', { maxRedirects: 0 })
  expect(callback.headers().location).toBe('/login?error=google')
  const response = await request.get('/api/google-login', { maxRedirects: 0 })
  const google = new URL(response.headers().location)
  expect(google.origin).toBe('https://accounts.google.com')
  expect(google.searchParams.get('redirect_uri')).toBe(`${baseURL}/callback`)
  expect(google.searchParams.get('code_challenge_method')).toBe('S256')
  expect(google.searchParams.get('state')).toBeTruthy()
})

test('形式が違うSheetsリクエストをGoogleに送信せず拒否する', async ({
  request,
}) => {
  const result = await request.post('/api/sheets', {
    data: { values: ['test'] },
  })
  expect(result.status()).toBe(400)
})
