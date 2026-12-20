<template>
  <v-app>

    <v-app-bar>

      <template v-slot:prepend>
        <v-img
          alt="Logo"
          title="Generator PESEL, dowód osobisty"
          class="logo"
          src="@/assets/logo.png"
          transition="scale-transition"
          width="40"
        />
      </template>

      <v-app-bar-title class="ml-10"><h1>{{ page.h1 }}</h1></v-app-bar-title>

      <v-icon class="mr-2 switch-icon" :icon="mdiThemeLightDark"/>
      <v-switch
        class="switch"
        :model-value="!theme.global.current.value.dark"
        @click="toggleTheme"
        hide-details
        title="Przełącz motyw jasny/ciemny"
      />

      <template v-slot:extension>
        <nav aria-label="Generatory" class="nav">
          <v-tabs :model-value="page.id" show-arrows density="compact">
            <v-tab v-for="p in pages" :key="p.id" :value="p.id" :href="p.path">{{ p.label }}</v-tab>
          </v-tabs>
        </nav>
      </template>
    </v-app-bar>
    <v-main>
      <Dashboard ref="dashboardRef"/>
    </v-main>

  </v-app>
</template>

<script setup>

import {useTheme} from 'vuetify'
import Dashboard from './components/Dashboard.vue'
import {ref} from "vue";
import { mdiThemeLightDark } from '@mdi/js'
import { currentPage, pages } from '@/pages.js'

const page = currentPage()

const theme = useTheme()
const dashboardRef = ref();


function toggleTheme() {
 theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
 // statyczny opis strony (index.html, poza aplikacją) dopasowuje kolory do motywu
 document.documentElement.dataset.theme = theme.global.name.value
 // zapamiętanie motywu, żeby nie wracał do domyślnego po przejściu na inną podstronę
 try { localStorage.setItem('random-ids-theme', theme.global.name.value) } catch (e) {}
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
h1 {
  margin: 0;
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
