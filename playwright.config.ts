import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './test',
  use: { baseURL: 'http://127.0.0.1:4182' },
  webServer: {
    command: 'yarn build && node .output/server/index.mjs',
    url: 'http://127.0.0.1:4182',
    env: {
      HOST: '127.0.0.1',
      PORT: '4182',
      GOOGLE_CLIENT_ID: 'mote-test-client.apps.googleusercontent.com',
      GOOGLE_CLIENT_SECRET: 'mote-test-secret',
      GOOGLE_REDIRECT_URI: 'http://127.0.0.1:4182/callback',
    },
  },
})
