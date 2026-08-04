import Header from '../components/Header'
import Hero from '../components/Hero'
import Catalogo from '../components/Catalogo'
import Footer from '../components/Footer'
import CartDrawer from '../components/CartDrawer'
import CheckoutForm from '../components/CheckoutForm'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Home() {
  return (
    <div className="min-h-screen bg-branco flex flex-col">
      <Header />
      <Hero />
      <main className="flex-1">
        <Catalogo />
      </main>
      <Footer />
      <CartDrawer />
      <CheckoutForm />
      <WhatsAppButton />
    </div>
  )
}
