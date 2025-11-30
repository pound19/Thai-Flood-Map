export default defineNuxtConfig({
  ssr: false,
  css: ["vuetify/styles","@mdi/font/css/materialdesignicons.css"],
  build:{transpile:["vuetify"]},
  modules: ['@nuxt/content'],
  runtimeConfig:{
    public:{
      googleMapsApiKey:process.env.NUXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      apiBase:process.env.NUXT_PUBLIC_API_BASE || "http://localhost:8000"
    }
  }
})