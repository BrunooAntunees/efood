import { BrowserRouter, Routes, Route } from 'react-router-dom'

import GlobalStyle from './styles/GlobalStyles.js'
import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Restaurante from './pages/Restaurante'
import Carrinho from './pages/Carrinho'
import Checkout from './pages/Checkout'

import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <GlobalStyle />

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante/:id" element={<Restaurante />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>

        <Footer />

        <Carrinho />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App