/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_CONTACT_EMAIL_ENABLED?: string;
  readonly PUBLIC_CONTACT_EMAIL?: string;
  readonly PUBLIC_LOCATION_LABEL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
