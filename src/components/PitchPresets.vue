<template>
  <div class="presets-container">
    <div
      aria-label="Stadium pitch presets"
      class="presets-grid"
      role="group"
    >
      <button
        v-for="preset in PITCH_PRESETS"
        :key="preset.id"
        :aria-pressed="activePresetId === preset.id"
        class="preset-card"
        :class="{ 'preset-card--active': activePresetId === preset.id }"
        type="button"
        @click="emit('preset-selected', preset)"
      >
        <span aria-hidden="true" class="preset-media">
          <img
            v-if="preset.logo"
            alt=""
            class="preset-logo"
            height="28"
            :src="resolveAsset(preset.logo)"
            width="28"
          >

          <v-icon
            v-else
            color="primary"
            :icon="preset.icon || 'mdi-soccer-field'"
            size="24"
          />
        </span>

        <span class="preset-info">
          <span class="preset-name">{{ preset.name }}</span>
          <span class="preset-dims tabular-nums">{{ preset.length }} × {{ preset.width }} m</span>
        </span>

        <v-icon
          v-if="activePresetId === preset.id"
          aria-hidden="true"
          class="preset-check"
          color="primary"
          icon="mdi-check-circle"
          size="18"
        />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { PITCH_PRESETS, type PitchPreset } from '@/data/pitchPresets'

  defineProps<{
    activePresetId: string | null
  }>()

  const emit = defineEmits<{
    'preset-selected': [preset: PitchPreset]
  }>()

  function resolveAsset (file: string): string {
    return `${import.meta.env.BASE_URL}${file}`
  }
</script>

<style scoped>
.presets-container {
  container: presets / inline-size;
}

.presets-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
}

@container presets (inline-size >= 310px) {
  .presets-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.preset-card {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-block-size: max(3rem, var(--target-size));
  padding: 0.5rem 0.625rem;
  border-radius: 10px;
  border: 1px solid var(--app-border-subtle);
  background-color: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-on-surface));
  text-align: start;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.1s ease;
}

.preset-card:hover {
  border-color: rgb(var(--v-theme-primary));
  background-color: rgba(var(--v-theme-primary), 0.05);
}

.preset-card:active {
  transform: scale(0.99);
}

.preset-card--active {
  border-color: rgb(var(--v-theme-primary));
  background-color: rgba(var(--v-theme-primary), 0.1);
  box-shadow: inset 0 0 0 1px rgb(var(--v-theme-primary));
}

.preset-media {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  inline-size: 32px;
  block-size: 32px;
  border-radius: 8px;
  background-color: rgb(var(--v-theme-surface-light));
}

.preset-logo {
  display: block;
  inline-size: 24px;
  block-size: 24px;
  object-fit: contain;
}

.preset-info {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  flex: 1 1 auto;
}

.preset-name {
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.25;
  overflow-wrap: break-word;
}

.preset-dims {
  font-size: 0.75rem;
  color: rgb(var(--v-theme-on-surface-variant));
  line-height: 1.25;
}

.preset-check {
  flex-shrink: 0;
}

@media (forced-colors: active) {
  .preset-card--active {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}
</style>
