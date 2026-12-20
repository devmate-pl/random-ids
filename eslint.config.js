import vuetify from 'eslint-config-vuetify'

export default vuetify({}, {
  // komponenty używają Options API, gdzie `this` poza klasą jest poprawne
  files: ['**/*.vue'],
  rules: {
    'unicorn/no-this-outside-of-class': 'off',
  },
})
