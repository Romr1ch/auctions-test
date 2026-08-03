/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** `false` отключает MSW (например, при подключении реального API). По умолчанию моки включены. */
  readonly VITE_ENABLE_MSW?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
