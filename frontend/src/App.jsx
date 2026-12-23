
import HomePage from './pages/HomePage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import ProductCard from './products/ProductCard'
import products from './data/Products'
import { Routes , Route} from 'react-router-dom'



function App() {
  return(
    <div>
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path="/products" element={<products />} />
        <Route path="/products/:id" element={<ProductDetailsPage />}/>
        <Route path='/product' element={<ProductCard />} />
      </Routes>
    </div>
  )
}
export default App
