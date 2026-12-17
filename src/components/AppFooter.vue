<template>
  <v-footer
    border="t"
    class="app-footer"
    color="surface"
  >
    <div class="footer-inner">
      <span class="footer-note">
        Football Pitch SVG Generator
      </span>

      <nav aria-label="Footer links" class="footer-links">
        <a
          v-for="item in items"
          :key="item.title"
          class="social-link"
          :href="item.href"
          rel="noopener noreferrer"
          target="_blank"
        >
          <v-icon
            aria-hidden="true"
            :icon="item.icon"
            size="16"
          />

          <span>{{ item.label }}</span>
        </a>
      </nav>
    </div>
  </v-footer>
</template>

<script setup lang="ts">
  const items = [
    {
      title: 'manuelarte',
      label: 'Created by manuelarte',
      icon: 'mdi-github',
      href: 'https://github.com/manuelarte',
    },
    {
      title: 'football-logos',
      label: 'Club logos: football-logos',
      icon: 'mdi-github',
      href: 'https://github.com/luukhopman/football-logos',
    },
  ]
</script>

<style scoped>
.app-footer {
  flex: 0 0 auto;
  padding-block: 0.75rem max(0.75rem, env(safe-area-inset-bottom, 0px));
  padding-inline: max(0.75rem, env(safe-area-inset-left, 0px)) max(0.75rem, env(safe-area-inset-right, 0px));
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  inline-size: 100%;
  max-inline-size: 1360px;
  margin-inline: auto;
  padding-inline: 0.25rem;
}

@media (min-width: 960px) {
  .footer-inner {
    padding-inline: 0.75rem;
  }
}

.footer-note {
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgb(var(--v-theme-on-surface-variant));
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-block-size: var(--target-size);
  padding-inline: 0.25rem;
  border-radius: 6px;
  font-size: 0.8125rem;
  color: rgb(var(--v-theme-on-surface-variant));
  text-decoration: none;
  transition: color 0.15s ease;
}

.social-link:hover {
  color: rgb(var(--v-theme-primary));
  text-decoration: underline;
}
</style>
