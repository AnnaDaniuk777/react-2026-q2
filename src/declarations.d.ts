/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CACHE_TTL_SECONDS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.scss' {
  const content: { readonly [key: string]: string };
  export default content;
}

declare module '*.css' {
  const content: { readonly [key: string]: string };
  export default content;
}
