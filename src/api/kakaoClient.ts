import axios from 'axios'

const REST_API_KEY = import.meta.env.VITE_KAKAO_REST_API_KEY

if (!REST_API_KEY) {
  // 키가 없으면 모든 요청이 401이 되므로 개발 중 빠르게 인지하도록 경고한다.
  console.warn(
    '[kakaoClient] VITE_KAKAO_REST_API_KEY가 비어 있습니다. .env 설정을 확인하세요.',
  )
}

/** 카카오 REST API 공용 axios 인스턴스. 인증 헤더를 자동 주입한다. */
export const kakaoClient = axios.create({
  baseURL: 'https://dapi.kakao.com',
  headers: {
    Authorization: `KakaoAK ${REST_API_KEY}`,
  },
})
