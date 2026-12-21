<template>
  <!-- aktualne ustawienia generatora jako przycisk otwierający okno ustawień -->
  <v-btn
    :aria-label="'Ustawienia: ' + label"
    class="settings-button"
    :prepend-icon="mdiTune"
    style="text-transform: none;"
    title="Zmień ustawienia"
    variant="tonal"
    @click.stop="$emit('click')"
  >
    <span class="settings-button__label">{{ label }}</span>
  </v-btn>
</template>

<script setup>
  defineProps({
    label: {
      type: String,
      required: true,
    },
  })
  defineEmits(['click'])

  // ikona "tune" z Material Design Icons (Pictogrammers), licencja Apache 2.0
  // https://pictogrammers.com/library/mdi/icon/tune/
  const mdiTune = 'M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z'
</script>

<style scoped>
.settings-button {
  max-width: 100%;
}
/* długie nazwy banków są skracane wielokropkiem: treść przycisku Vuetify (flex)
   domyślnie nie zwęża się poniżej szerokości tekstu, tylko jest ucinana */
.settings-button :deep(.v-btn__content) {
  min-width: 0;
}
.settings-button__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
