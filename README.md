# CERTICOS BOOKS

카카오(다음) 도서 검색 API를 활용한 **도서 검색 · 찜 관리** 웹 애플리케이션입니다.
React + TypeScript + React Query 기반으로 재사용 가능한 컴포넌트와 상태 관리, 성능 최적화에 중점을 두었습니다.

## 프로젝트 개요

- **도서 검색**: 검색어 입력(Enter) → 결과 리스트, 무한 스크롤(10개 단위), 검색 기록, 상세 검색(제목/저자명/출판사)
- **상세보기**: 리스트 행을 아코디언으로 펼쳐 책 소개·가격(원가/할인가)·구매 링크 제공
- **찜하기**: 찜한 시점의 데이터를 스냅샷으로 저장, 브라우저 재시작 후에도 유지, 별도 페이지에서 관리

## 실행 방법 및 환경 설정

### 요구 환경

- Node.js 20+ (개발은 Node 24 기준)

### 1) 의존성 설치

```bash
npm install
```

### 2) 환경 변수 설정

프로젝트 루트에 `.env` 파일을 만들고 카카오 REST API 키를 입력합니다. (`.env.example` 참고)

```bash
VITE_KAKAO_REST_API_KEY=발급받은_카카오_REST_API_키
```

> 키 발급: [카카오 developers](https://developers.kakao.com) → 내 애플리케이션 → 앱 키 → **REST API 키**
> `.env`는 `.gitignore`에 등록되어 커밋되지 않습니다.

### 3) 개발 서버 실행

```bash
npm run dev
```

### 기타 스크립트

```bash
npm run build    # 타입체크(tsc) + 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
npm run lint     # oxlint
npm run format   # Prettier 포맷팅
```

## 폴더 구조

```
src/
├── api/                 # 카카오 API 연동
│   ├── kakaoClient.ts   # axios 인스턴스 (KakaoAK 인증 헤더 주입)
│   └── book.ts          # 도서 검색 fetch 함수
├── components/
│   ├── common/          # 재사용 UI (Button, EmptyState)
│   ├── layout/          # Header, Layout
│   ├── search/          # SearchBar, DetailSearchPopover
│   └── book/            # BookList, BookRow(아코디언), LikeButton
├── hooks/
│   ├── useBookSearch.ts          # useInfiniteQuery 기반 검색
│   └── useIntersectionObserver.ts# 무한 스크롤 감지
├── store/               # Zustand (persist)
│   ├── useSearchHistoryStore.ts  # 검색 기록
│   └── useLikedBooksStore.ts     # 찜 목록
├── pages/               # SearchPage, LikedPage
├── lib/                 # cn(클래스 병합), format(가격), queryClient
├── types/               # 카카오 응답 타입
└── index.css            # Tailwind + 디자인 토큰(@theme)
```

### 주요 코드 설명

- **`hooks/useBookSearch.ts`**: `useInfiniteQuery`로 페이지 단위 결과를 누적하고 `meta.is_end`로 마지막 페이지를 판별합니다. 전체/상세 검색을 `target` 파라미터 하나로 통합 처리합니다.
- **`hooks/useIntersectionObserver.ts`**: sentinel 요소가 뷰포트에 들어오면 콜백을 실행하는 범용 훅으로, 검색 결과와 찜 목록 무한 스크롤에 재사용됩니다.
- **`store/*`**: Zustand `persist` 미들웨어로 검색 기록(최대 8개)과 찜 목록을 localStorage에 영속화합니다. 찜은 찜한 순간의 데이터를 스냅샷으로 저장합니다.
- **`components/book/BookRow.tsx`**: 접힘/펼침(아코디언) 상태를 가지며, 할인가가 있을 때만 원가(취소선)+할인가를 노출합니다. `React.memo`로 불필요한 리렌더를 방지합니다.
- **`lib/cn.ts`**: `clsx` + `tailwind-merge`를 확장(`extendTailwindMerge`)해, 커스텀 디자인 토큰(폰트 크기·색상)이 클래스 병합 시 충돌하지 않도록 처리합니다.

## 라이브러리 선택 이유

| 라이브러리 | 선택 이유 |
|---|---|
| **React Query** (`@tanstack/react-query`) | 필수 요구사항. 서버 상태 캐싱·`useInfiniteQuery`로 무한 스크롤을 간결하게 구현 |
| **Zustand** (+persist) | 검색 기록·찜 목록처럼 전역이며 localStorage 영속화가 필요한 상태에 최소 보일러플레이트로 대응 |
| **Tailwind CSS v4** | `@theme`로 디자인 토큰(색상·타이포)을 한 곳에서 관리하고, 재사용 컴포넌트를 빠르게 구성 |
| **axios** | 인터셉터로 인증 헤더를 일괄 주입, 응답 타입 지정이 편리 |
| **react-router-dom** | 도서 검색 / 내가 찜한 책 2개 라우트 구성 |
| **Vite** | 빠른 개발 서버와 빌드, 라우트 코드 스플리팅 지원 |

## 강조하고 싶은 기능

1. **전체/상세 검색 통합 처리 & 상호배타 초기화** — 하나의 `target` 파라미터로 통합/상세 검색을 처리하고, 디자인 요구대로 두 검색이 동시에 진행되지 않도록 입력을 상호 초기화합니다.
2. **무한 스크롤 재사용** — `IntersectionObserver` 훅을 서버 검색(React Query)과 찜 목록(클라이언트 슬라이스) 양쪽에 재사용했습니다.
3. **localStorage 영속화** — 검색 기록(최대 8개·오래된 순 삭제)과 찜 목록(스냅샷)이 브라우저 재시작 후에도 유지됩니다.
4. **디자인 토큰 시스템** — 색상·타이포를 `@theme` 토큰으로 정의하고, `tailwind-merge`를 커스텀 토큰까지 인식하도록 확장했습니다.
5. **성능 최적화** — `React.memo`(행 리렌더 방지), 라우트 코드 스플리팅(`React.lazy`), 이미지 `loading="lazy"`를 적용했습니다.
