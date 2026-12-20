<template>
  <div>
    <GeneratorTemplate ref="commonTemplate" :generate-next-value="nextValue">
      <template #generatorName>
        <p class="headline">
          {{ regonTypeString }}
        </p>
      </template>

      <template #settingsButton>
        <v-switch v-model="currentSettings.regon9" class="ma-0 pa-0" :label="regonTypeString" @change="saveOptions" />
      </template>
    </GeneratorTemplate>
  </div>
</template>

<script>
  import GeneratorTemplate from '@/components/generators/GeneratorTemplate.vue'
  import regonService from '@/services/generators/regon.js'
  import { getGeneratorSettings, updateGeneratorConfiguration } from '@/store/store.js'

  export default {
    name: 'REGON',
    placeholder: 'regon',

    components: {
      GeneratorTemplate
    },

    data: () => ({
      currentSettings: {
        regon9: true
      }
    }),

    computed: {
      regonTypeString () {
        return this.currentSettings.regon9 ? 'Regon 9' : 'Regon 14'
      }
    },

    created () {
      const loadedConfig = getGeneratorSettings(this.$options.name)
      if (loadedConfig) {
        this.currentSettings = loadedConfig
      }
    },

    methods: {
      nextValue () {
        return this.currentSettings.regon9 ? regonService.regon9() : regonService.regon14()
      },
      saveOptions () {
        updateGeneratorConfiguration(this.$options.name, this.currentSettings)
      }
    }

  }
</script>

<style>
</style>
