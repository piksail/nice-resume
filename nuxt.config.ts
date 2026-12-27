import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { APP_DESCRIPTION, APP_NAME, APP_URL } from "./globals";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ["@/assets/styles/index.css"],
  devtools: { enabled: true },

  modules: [
    "@nuxt/eslint",
    "@nuxt/test-utils/module",
    "@nuxt/ui",
    "@nuxtjs/i18n",
    "@nuxtjs/seo",
    "@nuxtjs/turnstile",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
    "@sentry/nuxt/module",
    "@vueuse/nuxt",
    "nuxt-svgo",
  ],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "@heroicons/vue/16/solid",
        "@intlify/core",
        "@intlify/core-base",
        "@intlify/message-compiler",
        "@intlify/shared",
        "@intlify/utils/h3",
        "html2canvas",
        "ufo",
        "vue-i18n",
        "vue3-simple-icons",
      ],
    },
  },

  runtimeConfig: {
    turnstile: {
      secretKey: process.env.NUXT_TURNSTILE_SECRET_KEY,
    },

    public: {
      sentry: {
        dsn: process.env.SENTRY_DSN,
      },
      appwriteEndpoint: process.env.APPWRITE_ENDPOINT || "https://localhost/v1",
      appwriteProjectId: process.env.APPWRITE_PROJECT_ID || "",
      appwriteDatabaseId: process.env.APPWRITE_DATABASE_ID || "",
      appwriteCollectionId: process.env.APPWRITE_COLLECTION_ID || "",
      appwriteBucketId: process.env.APPWRITE_BUCKET_ID || "",
    },
  },

  alias: {
    "~/*": "../*",
    "@/*": "../*",
  },

  ssr: false,

  routeRules: {
    "/": { ssr: true },
    // Let all other pages behave like SPA
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en-US",
      },
      titleTemplate: `%s | ${APP_NAME}`,
    },
    baseURL: "/",
  },

  typescript: {
    typeCheck: true,
  },

  piniaPersistedstate: {
    storage: "localStorage",
  },

  i18n: {
    // locales: ["br", "de", "en", "es", "fr"], // Available locales are also computed from the keys off the i18n.config.ts "messages" object
    locales: [
      { code: "en", language: "en-US", file: "en.ts" },
      { code: "fr", language: "fr-FR", file: "fr.ts" },
    ],
    defaultLocale: "en",
    strategy: "prefix_and_default",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
    vueI18n: "./i18n/i18n.config.ts",
  },

  site: {
    url: APP_URL,
    name: APP_NAME,
    description: APP_DESCRIPTION,
    indexable: false,
  },

  seo: {
    redirectToCanonicalSiteUrl: true,
  },

  ogImage: { enabled: false },

  compatibilityDate: "2024-07-23",

  turnstile: {
    siteKey: process.env.NUXT_TURNSTILE_SITE_KEY,
  },

  sentry: {
    sourceMapsUploadOptions: {
      org: "piksail",
      project: "nice-resume",
      url: "https://bug.piksail.com/",
    },
  },

  sourcemap: {
    client: "hidden",
  },

  nitro: {
    rollupConfig: {
      plugins: [vue()],
    },
  },
});
