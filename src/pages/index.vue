<template>
  <section class="workspace">
    <div class="workspace-grid">
      <div class="workspace-preview">
        <PitchCustomization
          :preset-name="activePresetName"
          :vars="variables"
        />
      </div>

      <aside aria-label="Pitch customization controls" class="workspace-controls">
        <PitchControls
          :active-preset-id="activePresetId"
          :length="length"
          :percentage-shown="percentageShown"
          :width="width"
          @preset-selected="onPresetSelected"
          @reset="onReset"
          @update:length="onLengthUpdate"
          @update:percentage-shown="percentageShown = $event"
          @update:width="onWidthUpdate"
        />
      </aside>
    </div>
  </section>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue'

  import PitchControls from '@/components/PitchControls.vue'
  import PitchCustomization from '@/components/PitchCustomization.vue'
  import { DEFAULT_PITCH, PITCH_PRESETS, type PitchPreset } from '@/data/pitchPresets'
  import { FootballPitchVariables } from '@/models/football.pitch.variables.model'

  const length = ref<number>(DEFAULT_PITCH.length)
  const width = ref<number>(DEFAULT_PITCH.width)
  const percentageShown = ref<number>(DEFAULT_PITCH.percentageShown)
  const activePresetId = ref<string | null>('fifa-standard')

  const variables = computed(() => {
    return new FootballPitchVariables(
      length.value,
      width.value,
      percentageShown.value,
    )
  })

  const activePresetName = computed(() => {
    return PITCH_PRESETS.find(preset => preset.id === activePresetId.value)?.name ?? null
  })

  function syncPresetMatch (nextLength: number, nextWidth: number): void {
    const current = PITCH_PRESETS.find(preset => preset.id === activePresetId.value)
    if (current && current.length === nextLength && current.width === nextWidth) {
      return
    }
    const matching = PITCH_PRESETS.find(
      preset => preset.length === nextLength && preset.width === nextWidth,
    )
    activePresetId.value = matching?.id ?? null
  }

  function onLengthUpdate (value: number): void {
    length.value = value
    syncPresetMatch(value, width.value)
  }

  function onWidthUpdate (value: number): void {
    width.value = value
    syncPresetMatch(length.value, value)
  }

  function onPresetSelected (preset: PitchPreset): void {
    length.value = preset.length
    width.value = preset.width
    activePresetId.value = preset.id
  }

  function onReset (): void {
    length.value = DEFAULT_PITCH.length
    width.value = DEFAULT_PITCH.width
    percentageShown.value = DEFAULT_PITCH.percentageShown
    activePresetId.value = 'fifa-standard'
  }
</script>

<style scoped>
.workspace {
  max-inline-size: 1360px;
  margin-inline: auto;
  padding: 0.875rem max(0.75rem, env(safe-area-inset-left, 0px)) 1.5rem max(0.75rem, env(safe-area-inset-right, 0px));
}

.workspace-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
}

.workspace-preview,
.workspace-controls {
  min-inline-size: 0;
}

@media (min-width: 960px) {
  .workspace {
    padding: 1.5rem;
  }

  .workspace-grid {
    grid-template-columns: minmax(0, 1fr) minmax(330px, 390px);
    gap: 1.25rem;
    align-items: stretch;
  }

  .workspace-preview {
    display: flex;
    flex-direction: column;
  }

  .workspace-preview :deep(.preview-card) {
    flex: 1 1 auto;
  }
}
</style>
