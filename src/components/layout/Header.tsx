import { Link, NavLink } from 'react-router-dom'

// 글자색은 항상 검정 유지, 활성 탭만 primary 밑줄. 비활성은 투명 밑줄로 높이 고정.
const linkBase = 'text-caption pb-1 border-b-2 text-ink'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `${linkBase} ${isActive ? 'border-primary' : 'border-transparent'}`

/** 공통 헤더: 로고(좌) + 탭 네비(중앙). 활성 탭은 밑줄로만 구분. */
function Header() {
  return (
    <header className="w-full bg-white">
      <div className="relative mx-auto flex h-[60px] max-w-[960px] items-center px-6">
        <Link
          to="/"
          className="text-[20px] font-bold tracking-tight text-black"
        >
          CERTICOS BOOKS
        </Link>
        <nav className="absolute left-1/2 flex -translate-x-1/2 gap-9">
          <NavLink to="/" end className={navLinkClass}>
            도서 검색
          </NavLink>
          <NavLink to="/liked" className={navLinkClass}>
            내가 찜한 책
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
