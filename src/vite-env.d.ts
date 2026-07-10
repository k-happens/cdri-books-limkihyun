/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 카카오 REST API 키 (도서 검색 API 인증용) */
  readonly VITE_KAKAO_REST_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
