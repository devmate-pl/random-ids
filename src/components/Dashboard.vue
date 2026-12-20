<template>
  <v-container>
    <v-row>
      <v-col
        v-for="generator in activeGenerators()"
        :key="generator.type.__name"
        cols="12"
        :lg="isSinglePage ? 8 : generator.size"
        :offset-lg="isSinglePage ? 2 : 0"
      >
        <component :is="generator.type" ref="generatorRefs" />
      </v-col>
    </v-row>

    <v-snackbar v-model="snackbar" :timeout="snackbarTimeout" top>
      Skopiowano do schowka...
    </v-snackbar>


  </v-container>
</template>

<script setup>
  import {ref} from "vue";
  import {useStore} from 'vuex'
  import { currentPage } from '@/pages.js'
  import clipboard from '@/services/clipboard.js'
  import { EventBus } from '@/services/event-bus.js'
  import utils from '@/services/utils.js'
  import GeneratorDO from './generators/GeneratorDO.vue'
  import GeneratorNip from './generators/GeneratorNip.vue'
  import GeneratorNrb from './generators/GeneratorNrb'
  import GeneratorPassport from './generators/GeneratorPassport.vue'
  import GeneratorPesel from './generators/GeneratorPesel.vue'
  import GeneratorRegon from './generators/GeneratorRegon.vue'
  import GeneratorUUID from './generators/GeneratorUUID.vue'

  defineExpose({
    refreshAll
  })

  let allGenerators = [
    { id: 'pesel', type: GeneratorPesel, size: 6 },
    { id: 'dowod', type: GeneratorDO, size: 6 },
    { id: 'nip', type: GeneratorNip, size: 6 },
    { id: 'regon', type: GeneratorRegon, size: 6 },
    { id: 'paszport', type: GeneratorPassport, size: 6 },
    { id: 'nrb', type: GeneratorNrb, size: 6 },
    { id: 'uuid', type: GeneratorUUID, size: 6 }
  ]
  // podstrona pojedynczego generatora pokazuje tylko jego, strona główna wszystkie
  const page = currentPage()
  const isSinglePage = page.id !== 'all'
  const store = useStore()
  store.dispatch("loadConfiguration")

  let snackbar = ref(false);
  let snackbarTimeout = 800;

  let templateText = '';
  let templateTextResult = '';

  // ref do wszystkich generatorów
  const generatorRefs = ref([]);

  // register events
  EventBus.on('clicked', someData => clipboardCopy(someData))
  EventBus.on('generated', () => {
  // calculateTemplateResult()
  })


  function refreshAll() {
    // call generate from template generator in every generator component
    if (generatorRefs.value) {
      for (const g of generatorRefs.value) g.$refs.commonTemplate.generate()
    }
  }

  function validGenerators() {
    return allGenerators.filter(g => g.type)
  }

  function activeGenerators () {
    return validGenerators().filter(g => !isSinglePage || g.id === page.id)
  }

  // function calculateTemplateResult () {
  //   let textTemplate = templateText
  //   if (this.$refs.generator) {
  //     this.$refs.generator.forEach(g => {
  //       if (utils.funcExists(g.substituteValue)) {
  //         // generator ma specyficzną funkcję podmieniającą, trzeba ją wywołać
  //         textTemplate = g.substituteValue(textTemplate)
  //       } else if (utils.stringPropertyExists(g.$options.placeholder)) {
  //         // jeśli jest podany placeholder, to podmiana wartości wg wzorca
  //         textTemplate = utils.replaceAll(textTemplate, g.$options.placeholder, g.$refs.commonTemplate.currentValue())
  //       }
  //     })
  //   }
  //   this.templateTextResult = textTemplate
  // }

  function clipboardCopy (text) {
    clipboard.copyToClipboard(text)
    reportCopied()
  }

  function reportCopied () {
    snackbar.value = true
  }

</script>
