import { QueryClient } from '@tanstack/react-query'

/** 전역 React Query 클라이언트. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60, // 1분
    },
  },
})
