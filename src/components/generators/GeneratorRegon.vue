<template>
  <div>
    <GeneratorTemplate ref="commonTemplate" :generate-next-value="nextValue">
      <template #generatorName>
        <p class="headline">
          {{ regonTypeString }}
        </p>
      </template>

      <template #currentSettings>
        <!-- oba warianty widoczne naraz; wybrany ma to samo tło co przyciski ustawień PESEL i NRB -->
        <v-btn-toggle
          aria-label="Długość numeru REGON"
          border
          density="compact"
          divided
          mandatory
          :model-value="currentSettings.regon9"
          @update:model-value="setRegon9"
        >
          <v-btn style="text-transform: none;" :value="true" :variant="currentSettings.regon9 ? 'tonal' : 'text'">9 cyfr</v-btn>
          <v-btn style="text-transform: none;" :value="false" :variant="currentSettings.regon9 ? 'text' : 'tonal'">14 cyfr</v-btn>
        </v-btn-toggle>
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
      setRegon9 (regon9) {
        this.currentSettings.regon9 = regon9
        this.saveOptions()
      },
      saveOptions () {
        updateGeneratorConfiguration(this.$options.name, this.currentSettings)
      }
    }

  }
</script>

<style>
</style>
