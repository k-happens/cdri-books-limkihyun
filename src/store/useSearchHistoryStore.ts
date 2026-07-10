import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** 검색 기록 최대 저장 개수. 초과 시 오래된 항목부터 삭제. */
const MAX_HISTORY = 8

interface SearchHistoryState {
  /** 최신순으로 정렬된 검색어 목록 */
  history: string[]
  addHistory: (keyword: string) => void
  removeHistory: (keyword: string) => void
}

/** 검색 기록 스토어. localStorage에 영속화되어 브라우저 재시작 후에도 유지된다. */
export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      history: [],
      addHistory: (keyword) =>
        set((state) => {
          const trimmed = keyword.trim()
          if (!trimmed) return state
          // 중복 제거 후 맨 앞에 추가, 최대 개수만큼만 유지(오래된 것 삭제)
          const deduped = state.history.filter((item) => item !== trimmed)
          return { history: [trimmed, ...deduped].slice(0, MAX_HISTORY) }
        }),
      removeHistory: (keyword) =>
        set((state) => ({
          history: state.history.filter((item) => item !== keyword),
        })),
    }),
    { name: 'cdri-search-history', version: 1 },
  ),
)
