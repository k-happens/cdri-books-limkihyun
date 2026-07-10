import { Link, NavLink } from 'react-router-dom'

const linkBase = 'text-caption pb-1 transition-colors'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `${linkBase} ${
    isActive
      ? 'border-b-2 border-primary font-bold text-primary'
      : 'text-ink hover:text-primary'
  }`

/** 공통 헤더: 로고(좌) + 탭 네비(중앙). 활성 탭은 primary 색 + 밑줄. */
function Header() {
  return (
    <header className="border-gray w-full border-b bg-white">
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
