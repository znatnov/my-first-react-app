import DiscountCalculator from './components/DiscountCalculator/DiscountCalculator.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import MovieSearchLab from './pages/MovieSearchLab.jsx'
import './labs.css'

export default function App() {
  return (
    <>
      <CatalogPage />
      <MovieSearchLab />
      <DiscountCalculator />
    </>
  )
}
