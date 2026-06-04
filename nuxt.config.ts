// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    // Nuxt auto-reads this from NUXT_OPENAI_API_KEY in your .env file
    openaiApiKey: ''
  }
})

