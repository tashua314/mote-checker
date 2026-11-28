export default defineNuxtConfig({
  ssr: false,
  srcDir: '.',
  compatibilityDate: '2026-11-28',
  app: {
    head: {
      titleTemplate: '%s - mote-checker',
      title: 'mote-checker',
      htmlAttrs: { lang: 'ja' },
      meta: [{ name: 'format-detection', content: 'telephone=no' }],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
  css: ['vuetify/styles', '@mdi/font/css/materialdesignicons.min.css'],
  build: { transpile: ['vuetify'] },
  runtimeConfig: {
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
  },
})
