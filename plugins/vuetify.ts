import { createVuetify } from 'vuetify'
import {
  VApp,
  VAppBar,
  VBtn,
  VCard,
  VCardActions,
  VCardSubtitle,
  VCardText,
  VCardTitle,
  VCol,
  VContainer,
  VFooter,
  VForm,
  VIcon,
  VImg,
  VMain,
  VRow,
  VSlider,
  VSnackbar,
  VSpacer,
  VTextField,
  VToolbarTitle,
} from 'vuetify/components'
import colors from 'vuetify/util/colors'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(
    createVuetify({
      components: {
        VApp,
        VAppBar,
        VBtn,
        VCard,
        VCardActions,
        VCardSubtitle,
        VCardText,
        VCardTitle,
        VCol,
        VContainer,
        VFooter,
        VForm,
        VIcon,
        VImg,
        VMain,
        VRow,
        VSlider,
        VSnackbar,
        VSpacer,
        VTextField,
        VToolbarTitle,
      },
      theme: {
        themes: {
          light: {
            colors: {
              primary: colors.indigo.lighten1,
              accent: colors.pink.lighten1,
              secondary: colors.amber.lighten1,
              info: colors.teal.lighten1,
              warning: colors.orange.lighten1,
              error: colors.red.lighten1,
              success: colors.green.lighten1,
              background: 'transparent',
            },
          },
        },
      },
    })
  )
})
