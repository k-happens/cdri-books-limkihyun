import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import SearchPage from './pages/SearchPage'
import LikedPage from './pages/LikedPage'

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
