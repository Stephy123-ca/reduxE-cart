
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import View from './pages/View'
import Pnf2 from './pages/Pnf2'
import Footer from './components/Footer'
import Header from './components/Header'

function App() {


  return (
    <>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/wishlist" element={<Wishlist/>} />
    <Route path="/cart" element={<Cart/>} />
 <Route path="/:id/view" element={<View/>} />
        <Route path="/*" element={<Pnf2/>}/>
     </Routes>
<Footer/>
    </>
  )
}

export default App
