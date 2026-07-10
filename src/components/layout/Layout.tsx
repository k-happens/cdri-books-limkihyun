import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'

/** 공통 레이아웃: 헤더 + 라우트별 페이지(Outlet). */
function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-[960px] px-6">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default Layout
