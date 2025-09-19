export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@primevue/nuxt-module",
    '@pinia/nuxt',
  ],
  primevue: {
    usePrimeVue: true,
    autoImport: true,
    importTheme: { from: '@/themes/indigoTheme.js' },
    options: {
      ripple: true,
    },
  },
  css: ['@/styles/index.css'],
  pinia: {
    storesDirs: ['/stores/**'],
  },
});