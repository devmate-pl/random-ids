/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import {createVuetify} from 'vuetify'
// Styles
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { pl } from 'vuetify/locale'
// core = styles without color pack and utility classes (precompiled, no Sass needed)
import 'vuetify/styles/core'

export default createVuetify({
  theme: {
    // motyw zapamiętany przy przełączaniu (App.vue), ustawiony już w index.html
    defaultTheme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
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
