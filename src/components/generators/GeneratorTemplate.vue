<template>
  <div>
    <v-card class="generator-card">
      <v-container fluid>
        <v-row density="compact" text-center wrap>
          <v-col cols="12" sm="7">
            <v-row class="generator-header" density="compact">
              <v-col cols="12">
                <slot name="generatorName" />
              </v-col>
            </v-row>

            <v-row density="compact">
              <!-- ustawienia generatora (przycisk lub wybór wariantu) tuż obok przycisku Generuj -->
              <v-col class="generator-actions" cols="12">
                <v-btn color="primary" large @click="generateAndCopyToClip">
                  Generuj
                </v-btn>

                <div class="generator-settings">
                  <slot name="currentSettings" />
                </div>
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" @click="clipboardCopy(generatedValue)">
                <v-alert class="mb-0 generated-value" type="success">
                  {{ generatedValue }}
                </v-alert>
              </v-col>
            </v-row>
          </v-col>

          <v-col class="d-none d-sm-flex ml-auto" sm="5">
            <PreviousValues :previous-values="previousValues" />
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </div>
</template>

<script>
  import PreviousValues from '@/components/common/PreviousValues.vue'
  import { EventBus } from '@/services/event-bus.js'

  export default {
    components: {
      PreviousValues
    },

    props: {
      generateNextValue: {
        type: Function,
        required: true
      },

    },

    data: () => ({
      previousValues: [],
      generatedValue: null
    }),

    mounted () {
      this.nextValue()
    },

    methods: {
      generateAndCopyToClip () {
        this.generate()
        this.clipboardCopy(this.generatedValue)
      },
      // also called from dashboard when calling all generators
      generate () {
        this.previousValues.unshift(this.generatedValue)
        this.nextValue()
      },
      nextValue () {
        this.generatedValue = this.generateNextValue()
      },
      currentValue () {
        return this.generatedValue
      },
      clipboardCopy (text) {
        EventBus.emit('clicked', text)
      }
    }

  }
</script>

<style>
.generated-value {
  font-family: var(--app-font-mono);
}
.generator-card {
  min-height: 230px;
}
.generator-header {
  min-height: 58px;
}
.generator-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
/* min-width: 0 pozwala skrócić długą nazwę banku wielokropkiem zamiast rozpychać kartę */
.generator-settings {
  min-width: 0;
}
</style>
