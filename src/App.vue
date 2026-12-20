<template>
  <v-app>

    <v-app-bar>

      <template #prepend>
        <v-img
          alt="Logo"
          class="logo"
          src="@/assets/logo.png"
          title="Generator PESEL, dowód osobisty"
          transition="scale-transition"
          width="40"
        />
      </template>

      <!-- jedyny nagłówek h1 jest w statycznym opisie (index.html), widocznym też bez JavaScriptu -->
      <v-app-bar-title class="ml-10"><span class="app-title">{{ page.h1 }}</span></v-app-bar-title>

      <v-icon class="mr-2 switch-icon" :icon="mdiThemeLightDark" />

      <v-switch
        class="switch"
        hide-details
        :model-value="!theme.global.current.value.dark"
        title="Przełącz motyw jasny/ciemny"
        @click="toggleTheme"
      />

      <template #extension>
        <nav aria-label="Generatory" class="nav">
          <v-tabs density="compact" :model-value="page.id" show-arrows>
            <v-tab v-for="p in pages" :key="p.id" :href="p.path" :value="p.id">{{ p.label }}</v-tab>
          </v-tabs>
        </nav>
      </template>
    </v-app-bar>

    <v-main>
      <Dashboard ref="dashboardRef" />
    </v-main>

  </v-app>
</template>

<script setup>

  import {ref} from "vue";
  import {useTheme} from 'vuetify'
  import { installNavigation, activePage as page } from '@/navigation.js'
  import { pages } from '@/pages.js'
  import Dashboard from './components/Dashboard.vue'

  installNavigation()

  // ikona "theme-light-dark" z Material Design Icons (Pictogrammers), licencja Apache 2.0
  // https://pictogrammers.com/library/mdi/icon/theme-light-dark/
  const mdiThemeLightDark = 'M7.5,2C5.71,3.15 4.5,5.18 4.5,7.5C4.5,9.82 5.71,11.85 7.53,13C4.46,13 2,10.54 2,7.5A5.5,5.5 0 0,1 7.5,2M19.07,3.5L20.5,4.93L4.93,20.5L3.5,19.07L19.07,3.5M12.89,5.93L11.41,5L9.97,6L10.39,4.3L9,3.24L10.75,3.12L11.33,1.47L12,3.1L13.73,3.13L12.38,4.26L12.89,5.93M9.59,9.54L8.43,8.81L7.31,9.59L7.65,8.27L6.56,7.44L7.92,7.35L8.37,6.06L8.88,7.33L10.24,7.36L9.19,8.23L9.59,9.54M19,13.5A5.5,5.5 0 0,1 13.5,19C12.28,19 11.15,18.6 10.24,17.93L17.93,10.24C18.6,11.15 19,12.28 19,13.5M14.6,20.08L17.37,18.93L17.13,22.28L14.6,20.08M18.93,17.38L20.08,14.61L22.28,17.15L18.93,17.38M20.08,12.42L18.94,9.64L22.28,9.88L20.08,12.42M9.63,18.93L12.4,20.08L9.87,22.27L9.63,18.93Z'

  const theme = useTheme()
  const dashboardRef = ref();


  function toggleTheme() {
    theme.change(theme.global.current.value.dark ? 'light' : 'dark')
    // statyczny opis strony (index.html, poza aplikacją) dopasowuje kolory do motywu
    document.documentElement.dataset.theme = theme.global.name.value
    // zapamiętanie motywu, żeby nie wracał do domyślnego po przejściu na inną podstronę
    try { localStorage.setItem('random-ids-theme', theme.global.name.value) } catch {}
  }

  function refreshAll() {
    dashboardRef.value.refreshAll()
  }

</script>

<style scoped>
.nav {
  width: 100%;
  overflow: hidden;
}
.logo {
  margin-left: 10px;
}
/* logo jest białe na przezroczystym tle - w jasnym motywie przyciemnione do koloru tekstu (#212121) */
.v-theme--light .logo {
  filter: invert(0.87);
}
.switch-icon {
  margin-left: 12px;
}
.switch {
  margin-right: 10px;
}
.app-title {
  display: block;
  font-weight: 700;
  font-size: 1.2rem;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* zmiana domyślnych ustawień, żeby wykorzystywać więcej szerokości ekranu
   (szerokości jak w Vuetify 3 - Vuetify 4 ma węższe kontenery i inne breakpointy) */
@media (min-width: 840px) {
  .v-container {
    max-width: 100%;
  }
}
@media (min-width: 960px) {
  .v-container {
    max-width: 900px;
  }
}
@media (min-width: 1280px) {
  .v-container {
    max-width: 1800px;
  }
}
</style>
