import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './store/CartContext'
import Home from './pages/Home'
import Obrigado from './pages/Obrigado'

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/obrigado" element={<Obrigado />} />
      </Routes>
    </CartProvider>
  )
}
