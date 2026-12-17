<template>
  <header class="app-header">
    <div class="header-inner">
      <div class="brand">
        <img
          alt=""
          class="brand-icon"
          height="28"
          :src="logoSrc"
          width="28"
        >

        <h1 class="brand-title">
          Football Pitch SVG Generator
        </h1>
      </div>

      <div class="header-actions">
        <v-btn
          :aria-label="themeToggleLabel"
          class="header-icon-btn"
          :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
          :title="themeToggleLabel"
          variant="text"
          @click="toggleTheme"
        />

        <v-btn
          aria-label="View source on GitHub"
          class="header-icon-btn"
          href="https://github.com/manuelarte/footballpitchsvggenerator"
          icon="mdi-github"
          rel="noopener noreferrer"
          target="_blank"
          title="View source on GitHub"
          variant="text"
        />
      </div>
    </div>
  </header>

  <v-main class="app-main">
    <router-view />
  </v-main>

  <AppFooter />
</template>

<script lang="ts" setup>
  import { computed } from 'vue'
  import { useTheme } from 'vuetify'

  const theme = useTheme()

  const logoSrc = `${import.meta.env.BASE_URL}105x68.svg`

  const isDark = computed(() => theme.global.current.value.dark)

  const themeToggleLabel = computed(() => {
    return isDark.value ? 'Switch to light theme' : 'Switch to dark theme'
  })

  function toggleTheme (): void {
    theme.change(isDark.value ? 'light' : 'dark')
  }
</script>

<style scoped>
.app-header {
  flex: 0 0 auto;
  background-color: rgb(var(--v-theme-surface));
  border-bottom: 1px solid var(--app-border-subtle);
  padding-top: env(safe-area-inset-top, 0px);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-block-size: 3.75rem;
  inline-size: 100%;
  max-inline-size: 1360px;
  margin-inline: auto;
  padding-block: 0.5rem;
  padding-inline: max(0.75rem, env(safe-area-inset-left, 0px)) max(0.75rem, env(safe-area-inset-right, 0px));
}

@media (min-width: 960px) {
  .header-inner {
    padding-inline: 1.5rem;
  }
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-inline-size: 0;
}

.brand-icon {
  flex-shrink: 0;
  border-radius: 4px;
  object-fit: contain;
}

.brand-title {
  font-size: clamp(1rem, 0.875rem + 0.6vw, 1.25rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: rgb(var(--v-theme-on-surface));
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
}

.header-icon-btn {
  min-inline-size: var(--target-size);
  min-block-size: var(--target-size);
}

.app-main {
  flex: 1 0 auto;
}
</style>
