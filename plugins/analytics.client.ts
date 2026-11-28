export default defineNuxtPlugin(() => {
  if (import.meta.dev) return
  const id = 'G-Y2FV2RC5MK'
  const dataLayer = ((
    window as Window & { dataLayer?: unknown[] }
  ).dataLayer ??= [])
  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments)
  }
  gtag('js', new Date())
  gtag('config', id)
  useHead({
    script: [
      { src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true },
    ],
  })
})
