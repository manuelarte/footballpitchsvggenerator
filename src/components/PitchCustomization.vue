<template>
  <v-card
    border
    class="preview-card"
    flat
    rounded="xl"
  >
    <div class="preview-toolbar">
      <div class="preview-meta">
        <div class="meta-primary tabular-nums">
          <span class="meta-size">{{ vars.length }} × {{ vars.width }} m</span>

          <span v-if="presetName" class="meta-badge">
            {{ presetName }}
          </span>
        </div>

        <div class="meta-secondary tabular-nums">
          <span>Area: {{ pitchArea }} m²</span>
          <span aria-hidden="true">·</span>
          <span>{{ viewBoxWidth }} × {{ viewBoxHeight }} viewBox</span>
        </div>
      </div>

      <div class="preview-actions">
        <v-btn
          class="action-btn"
          :color="copied ? 'success' : undefined"
          :prepend-icon="copied ? 'mdi-check' : 'mdi-content-copy'"
          rounded="lg"
          variant="tonal"
          @click="copySvg"
        >
          {{ copied ? 'Copied' : 'Copy SVG' }}
        </v-btn>

        <v-btn
          class="action-btn"
          color="primary"
          :download="`football-pitch-${vars.length}x${vars.width}.svg`"
          :href="`data:image/svg+xml;base64,${svgBase64}`"
          prepend-icon="mdi-download"
          rounded="lg"
          variant="flat"
        >
          Download SVG
        </v-btn>
      </div>
    </div>

    <span aria-live="polite" class="visually-hidden" role="status">
      {{ copyStatusMessage }}
    </span>

    <div class="stage-wrapper">
      <div class="football-pitch-stage">
        <div
          class="pitch-canvas"
          :style="{ aspectRatio: `${maxViewBoxWidth} / ${maxViewBoxHeight}` }"
        >
          <img
            :alt="pitchAltText"
            class="pitch-image"
            :src="`data:image/svg+xml;base64,${previewBase64}`"
          >
        </div>
      </div>
    </div>
  </v-card>
</template>

<script setup lang="ts">
  import type { FootballPitchVariables } from '@/models/football.pitch.variables.model'

  import { computed, onBeforeUnmount, ref } from 'vue'
  import { FootballPitchTemplate } from '@/models/football.pitch.template.model'
  import { MAX_PITCH_LENGTH, MAX_PITCH_WIDTH } from '@/models/football.pitch.variables.model'

  const props = defineProps<{
    vars: FootballPitchVariables
    presetName?: string | null
  }>()

  const copied = ref(false)
  const copyStatusMessage = ref('')
  let copyTimer: ReturnType<typeof setTimeout> | null = null

  const template = new FootballPitchTemplate()

  const svgMarkup = computed((): string => {
    return template.apply(props.vars)
  })

  const svgBase64 = computed((): string => {
    return btoa(svgMarkup.value)
  })

  const previewBase64 = computed((): string => {
    return btoa(template.applyPreview(props.vars))
  })

  const pitchArea = computed((): string => {
    return (props.vars.length * props.vars.width).toLocaleString()
  })

  const viewBoxWidth = computed((): number => {
    return Number((props.vars.width + 2 * props.vars.extraSpace).toFixed(1))
  })

  const viewBoxHeight = computed((): number => {
    return Number((props.vars.length + 2 * props.vars.extraSpace).toFixed(1))
  })

  const maxViewBoxWidth = computed((): number => MAX_PITCH_WIDTH + 2 * props.vars.extraSpace)
  const maxViewBoxHeight = computed((): number => MAX_PITCH_LENGTH + 2 * props.vars.extraSpace)

  const pitchAltText = computed((): string => {
    return `Generated football pitch SVG, ${props.vars.length} meters long by ${props.vars.width} meters wide`
  })

  async function copySvg (): Promise<void> {
    try {
      await navigator.clipboard.writeText(svgMarkup.value)
      copied.value = true
      copyStatusMessage.value = 'SVG markup copied to clipboard.'
      if (copyTimer) {
        clearTimeout(copyTimer)
      }
      copyTimer = setTimeout(() => {
        copied.value = false
        copyStatusMessage.value = ''
      }, 2000)
    } catch {
      copyStatusMessage.value = 'Unable to copy SVG to clipboard.'
    }
  }

  onBeforeUnmount(() => {
    if (copyTimer) {
      clearTimeout(copyTimer)
    }
  })
</script>

<style scoped>
.preview-card {
  container: preview / inline-size;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.preview-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding: 0.875rem 1.125rem;
  border-bottom: 1px solid var(--app-border-subtle);
}

.preview-meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-inline-size: 0;
}

.meta-primary {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.meta-size {
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: rgb(var(--v-theme-on-surface));
}

.meta-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: rgba(var(--v-theme-primary), 0.12);
  color: rgb(var(--v-theme-primary));
}

.meta-secondary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: rgb(var(--v-theme-on-surface-variant));
}

.preview-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.action-btn {
  min-block-size: max(2.25rem, var(--target-size));
}

@container preview (inline-size < 460px) {
  .preview-actions {
    inline-size: 100%;
  }

  .action-btn {
    flex: 1 1 0;
  }
}

.stage-wrapper {
  padding: 1rem;
  background-color: var(--app-stage-bg);
  background-image: radial-gradient(var(--app-stage-dot) 1.25px, transparent 1.25px);
  background-size: 18px 18px;
}

.football-pitch-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: 100%;
  block-size: clamp(230px, 40dvh, 420px);
}

@media (min-width: 960px) {
  .stage-wrapper {
    padding: 1.5rem;
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .football-pitch-stage {
    block-size: clamp(380px, calc(100dvh - 230px), 760px);
  }
}

.pitch-canvas {
  display: flex;
  align-items: center;
  justify-content: center;
  block-size: 100%;
  max-inline-size: 100%;
}

.pitch-image {
  display: block;
  inline-size: 100%;
  block-size: auto;
  border-radius: 6px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
}

.visually-hidden:where(:not(:focus-within, :active)) {
  position: absolute !important;
  clip-path: inset(50%) !important;
  overflow: hidden !important;
  width: 1px !important;
  height: 1px !important;
  margin: -1px !important;
  padding: 0 !important;
  border: 0 !important;
  white-space: nowrap !important;
}
</style>
