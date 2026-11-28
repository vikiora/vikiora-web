import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "vikiora-web",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-27",
    workersDev: true,
    domains: ["vikiora.com", "www.vikiora.com"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      CONTACT_EMAIL: bindings.text("vikiora.ai@gmail.com"),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://vikiora.com"),
    },
  }),
});
