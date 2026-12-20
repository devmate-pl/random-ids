/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
// core = styles without color pack and utility classes (precompiled, no Sass needed)
import 'vuetify/styles/core'

// Composables
import {createVuetify} from 'vuetify'
import { pl } from 'vuetify/locale'

const randomIdsDark = {
  dark: true,
  colors: {
    primary: '#018786',
    accent: '#03DAC6',
    secondary: '#03DAC6',
    background: '#121212',
    success: '#03DAC6',
    info: '#2196F3',
    warning: '#CF6679',
    error: '#CF6679'
  }
}

export default createVuetify({
  theme: {
    // motyw zapamiętany przy przełączaniu (App.vue), ustawiony już w index.html
    defaultTheme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
    // themes: {
    //   randomIdsDark,
    // },
  },
  locale: {
    locale: 'pl',
    messages: { pl }
  },
  defaults: {
    // Vuetify 4 dropped the uppercase default for buttons; keep the previous look
    VBtn: {
      style: 'text-transform: uppercase;',
    },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
})
