import { NavLink, Outlet } from 'react-router-dom'

/**
 * 공통 레이아웃. 헤더(로고 + 탭 네비)는 4단계에서 디자인에 맞춰 구현한다.
 * 현재는 라우팅 동작 확인용 최소 마크업이다.
 */
function Layout() {
  return (
    <div>
      <header>
        <span>CERTICOS BOOKS</span>
        <nav>
          <NavLink to="/">도서 검색</NavLink>
          <NavLink to="/liked">내가 찜한 책</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
