import { useCart } from '../store/CartContext'
import { STORE_NAME } from '../data/catalog'

export default function Header() {
  const { totalItens, setIsCartOpen } = useCart()

  return (
    <header className="sticky top-0 z-30 bg-preto text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#topo" className="flex items-center gap-3">
          <img src="/icone.svg" alt={STORE_NAME} className="w-10 h-10 rounded-md" />
          <div className="leading-tight">
            <p className="font-display font-bold text-lg tracking-wide uppercase">{STORE_NAME}</p>
            <p className="font-sans text-[11px] text-dourado uppercase tracking-widest">Moda Masculina</p>
          </div>
        </a>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 border border-white/20 rounded-lg px-3 py-2 hover:border-dourado transition-colors"
          aria-label="Abrir carrinho"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="hidden sm:inline font-sans text-sm font-semibold">Carrinho</span>
          {totalItens > 0 && (
            <span className="absolute -top-2 -right-2 bg-dourado text-preto text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalItens}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
