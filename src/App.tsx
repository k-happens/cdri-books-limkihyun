import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'

// 라우트 단위 코드 스플리팅
const SearchPage = lazy(() => import('./pages/SearchPage'))
const LikedPage = lazy(() => import('./pages/LikedPage'))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<SearchPage />} />
          <Route path="liked" element={<LikedPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
