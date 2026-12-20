import { reactive } from 'vue'

import defaultConfiguration from './default-config.js'
import storageService from './storage-service.js'

/**
 * Prosty, reaktywny magazyn ustawień (zamiast Vuex).
 * Konfiguracja jest wczytywana z localStorage przy pierwszym imporcie
 * i zapisywana po każdej zmianie.
 */
const state = reactive({
  configuration: loadConfiguration(),
})

function loadConfiguration () {
  const loadedConfig = storageService.loadConfig()
  if (loadedConfig) {
    loadedConfig.generators ??= {}
    return loadedConfig
  }
  const config = defaultConfiguration.get()
  storageService.saveConfig(config)
  return config
}

export function getGeneratorSettings (name) {
  return state.configuration.generators[name]
}

export function updateGeneratorConfiguration (name, config) {
  state.configuration.generators[name] = config
  storageService.saveConfig(state.configuration)
}
