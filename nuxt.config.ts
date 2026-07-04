// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@element-plus/nuxt'],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-06-30',
  ui:{
    fonts:false
  },
  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },
  runtimeConfig:{
    public:{
      qiniuDomain: process.env.QINIU_DOMAIN || ''
    }
  },
  vite: {
    optimizeDeps: {
      include: [
        'dayjs/plugin/*.js',
      ]
    }
  }
})