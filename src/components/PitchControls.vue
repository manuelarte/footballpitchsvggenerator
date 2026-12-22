<template>
  <v-card
    border
    class="controls-card"
    flat
    rounded="xl"
  >
    <div class="controls-section">
      <div class="section-header">
        <h2 class="section-title">
          Stadium presets
        </h2>

        <span class="section-hint">
          {{ activePresetName ?? 'Custom size' }}
        </span>
      </div>

      <PitchPresets
        :active-preset-id="activePresetId"
        @preset-selected="emit('preset-selected', $event)"
      />
    </div>

    <v-divider />

    <div class="controls-section">
      <div class="section-header">
        <h2 class="section-title">
          Pitch dimensions
        </h2>

        <span class="section-hint">FIFA range</span>
      </div>

      <div class="control-block">
        <div class="control-top">
          <label
            class="control-label"
            :for="lengthInputId"
          >
            Length
          </label>

          <div class="stepper-group">
            <button
              aria-label="Decrease length by 0.5 meters"
              class="stepper-btn"
              :disabled="length <= 90"
              type="button"
              @click="nudgeLength(-0.5)"
            >
              <v-icon aria-hidden="true" icon="mdi-minus" size="16" />
            </button>

            <div class="numeric-field">
              <input
                :id="lengthInputId"
                class="numeric-input tabular-nums"
                :max="MAX_PITCH_LENGTH"
                min="90"
                step="0.5"
                type="number"
                :value="length"
                @change="onLengthInput"
              >

              <span aria-hidden="true" class="numeric-unit">m</span>
            </div>

            <button
              aria-label="Increase length by 0.5 meters"
              class="stepper-btn"
              :disabled="length >= MAX_PITCH_LENGTH"
              type="button"
              @click="nudgeLength(0.5)"
            >
              <v-icon aria-hidden="true" icon="mdi-plus" size="16" />
            </button>
          </div>
        </div>

        <v-slider
          :aria-label="`Pitch length in meters`"
          color="primary"
          hide-details
          :max="MAX_PITCH_LENGTH"
          :min="90"
          :model-value="length"
          :step="0.5"
          thumb-label
          @update:model-value="emit('update:length', $event)"
        >
          <template #thumb-label="{ modelValue }">
            {{ modelValue }}m
          </template>
        </v-slider>

        <div aria-hidden="true" class="range-bounds tabular-nums">
          <span>90 m</span>
          <span>{{ MAX_PITCH_LENGTH }} m</span>
        </div>
      </div>

      <div class="control-block">
        <div class="control-top">
          <label
            class="control-label"
            :for="widthInputId"
          >
            Width
          </label>

          <div class="stepper-group">
            <button
              aria-label="Decrease width by 0.5 meters"
              class="stepper-btn"
              :disabled="width <= 45"
              type="button"
              @click="nudgeWidth(-0.5)"
            >
              <v-icon aria-hidden="true" icon="mdi-minus" size="16" />
            </button>

            <div class="numeric-field">
              <input
                :id="widthInputId"
                class="numeric-input tabular-nums"
                :max="MAX_PITCH_WIDTH"
                min="45"
                step="0.5"
                type="number"
                :value="width"
                @change="onWidthInput"
              >

              <span aria-hidden="true" class="numeric-unit">m</span>
            </div>

            <button
              aria-label="Increase width by 0.5 meters"
              class="stepper-btn"
              :disabled="width >= MAX_PITCH_WIDTH"
              type="button"
              @click="nudgeWidth(0.5)"
            >
              <v-icon aria-hidden="true" icon="mdi-plus" size="16" />
            </button>
          </div>
        </div>

        <v-slider
          :aria-label="`Pitch width in meters`"
          color="primary"
          hide-details
          :max="MAX_PITCH_WIDTH"
          :min="45"
          :model-value="width"
          :step="0.5"
          thumb-label
          @update:model-value="emit('update:width', $event)"
        >
          <template #thumb-label="{ modelValue }">
            {{ modelValue }}m
          </template>
        </v-slider>

        <div aria-hidden="true" class="range-bounds tabular-nums">
          <span>45 m</span>
          <span>{{ MAX_PITCH_WIDTH }} m</span>
        </div>
      </div>
    </div>

    <v-divider />

    <div class="controls-footer">
      <v-btn
        block
        :disabled="isDefault"
        prepend-icon="mdi-restore"
        rounded="lg"
        variant="tonal"
        @click="emit('reset')"
      >
        Reset
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
  import { computed, useId } from 'vue'

  import PitchPresets from '@/components/PitchPresets.vue'
  import { DEFAULT_PITCH, PITCH_PRESETS, type PitchPreset } from '@/data/pitchPresets'
  import { MAX_PITCH_LENGTH, MAX_PITCH_WIDTH } from '@/models/football.pitch.variables.model'

  const props = defineProps<{
    length: number
    width: number
    activePresetId: string | null
  }>()

  const emit = defineEmits<{
    'update:length': [value: number]
    'update:width': [value: number]
    'preset-selected': [preset: PitchPreset]
    'reset': []
  }>()

  const lengthInputId = useId()
  const widthInputId = useId()

  const activePresetName = computed(() => {
    return PITCH_PRESETS.find(preset => preset.id === props.activePresetId)?.name ?? null
  })

  const isDefault = computed(() => {
    return (
      props.length === DEFAULT_PITCH.length
      && props.width === DEFAULT_PITCH.width
    )
  })

  function clampStep (value: number, min: number, max: number, step: number): number {
    if (Number.isNaN(value)) {
      return min
    }
    const clamped = Math.min(max, Math.max(min, value))
    const snapped = Math.round(clamped / step) * step
    return Number(snapped.toFixed(2))
  }

  function nudgeLength (delta: number): void {
    emit('update:length', clampStep(props.length + delta, 90, MAX_PITCH_LENGTH, 0.5))
  }

  function nudgeWidth (delta: number): void {
    emit('update:width', clampStep(props.width + delta, 45, MAX_PITCH_WIDTH, 0.5))
  }

  function onLengthInput (event: Event): void {
    const target = event.target as HTMLInputElement
    const next = clampStep(Number.parseFloat(target.value), 90, MAX_PITCH_LENGTH, 0.5)
    target.value = String(next)
    emit('update:length', next)
  }

  function onWidthInput (event: Event): void {
    const target = event.target as HTMLInputElement
    const next = clampStep(Number.parseFloat(target.value), 45, MAX_PITCH_WIDTH, 0.5)
    target.value = String(next)
    emit('update:width', next)
  }
</script>

<style scoped>
.controls-card {
  overflow: visible;
}

.controls-section {
  padding: 1rem 1.125rem;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.controls-footer {
  padding: 0.875rem 1.125rem;
}

.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.section-title {
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: rgb(var(--v-theme-on-surface));
}

.section-hint {
  font-size: 0.75rem;
  font-weight: 500;
  color: rgb(var(--v-theme-on-surface-variant));
}

.control-block {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.control-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.control-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface));
}

.stepper-group {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.stepper-btn {
  display: inline-grid;
  place-items: center;
  min-inline-size: max(2rem, var(--target-size));
  min-block-size: max(2rem, var(--target-size));
  border-radius: 8px;
  border: 1px solid var(--app-border-subtle);
  background-color: rgb(var(--v-theme-surface-light));
  color: rgb(var(--v-theme-on-surface));
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.stepper-btn:hover:not(:disabled) {
  border-color: rgb(var(--v-theme-primary));
  background-color: rgba(var(--v-theme-primary), 0.1);
}

.stepper-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.numeric-field {
  display: inline-flex;
  align-items: center;
  gap: 0.125rem;
  min-block-size: max(2rem, var(--target-size));
  padding-inline: 0.5rem;
  border-radius: 8px;
  border: 1px solid var(--app-border-subtle);
  background-color: rgb(var(--v-theme-surface));
}

.numeric-field:focus-within {
  border-color: rgb(var(--v-theme-primary));
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
}

.numeric-input {
  inline-size: 3.25rem;
  border: 0;
  outline: none;
  background: transparent;
  color: rgb(var(--v-theme-on-surface));
  font-size: 0.875rem;
  font-weight: 600;
  text-align: end;
}

/* Hide spinner buttons inside the numeric input since explicit +/- steppers exist */
.numeric-input::-webkit-outer-spin-button,
.numeric-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.numeric-input[type="number"] {
  -moz-appearance: textfield;
}

.numeric-unit {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface-variant));
}

.range-bounds {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: rgb(var(--v-theme-on-surface-variant));
  margin-top: -0.25rem;
}
</style>
