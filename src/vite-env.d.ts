/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OSMOW_SITE_ID: string;
  readonly VITE_OSMOW_SITE_URL: string;
  readonly VITE_OSMOW_SIGNATURE: string;
  readonly VITE_OSMOW_SCRIPT_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

