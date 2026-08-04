import { useCart } from '../store/CartContext'

function money(v) {
  return `R$ ${v.toFixed(2).replace('.', ',')}`
}

export default function CartDrawer() {
  const { items, removeItem, updateQuantidade, total, isCartOpen, setIsCartOpen, setIsCheckoutOpen } = useCart()

  if (!isCartOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}>
      <div className="relative bg-white w-full sm:max-w-md h-full overflow-y-auto shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white z-10 border-b border-cinza px-6 py-4 flex items-center justify-between">
          <h2 className="font-display font-bold uppercase text-lg text-preto">Seu Carrinho</h2>
          <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-preto p-1" aria-label="Fechar carrinho">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 px-6 py-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-sans text-gray-400">Seu carrinho está vazio.</p>
              <button onClick={() => setIsCartOpen(false)} className="btn-outline mt-4 text-sm">
                Ver catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.cartId} className="flex gap-3 border-b border-cinza pb-4">
                  <div className="flex-1">
                    <p className="font-sans font-semibold text-sm text-preto">{item.nome}</p>
                    <p className="font-sans text-xs text-gray-500">Tamanho: {item.tamanho}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantidade(item.cartId, item.quantidade - 1)}
                        className="w-7 h-7 rounded border border-gray-200 font-bold text-preto hover:border-preto"
                      >
                        −
                      </button>
                      <span className="font-sans text-sm w-5 text-center">{item.quantidade}</span>
                      <button
                        onClick={() => updateQuantidade(item.cartId, item.quantidade + 1)}
                        className="w-7 h-7 rounded border border-gray-200 font-bold text-preto hover:border-preto"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end justify-between">
                    <p className="font-display font-bold text-sm text-preto">{money(item.subtotal)}</p>
                    <button
                      onClick={() => removeItem(item.cartId)}
                      className="text-xs font-sans text-gray-400 hover:text-red-600"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="sticky bottom-0 bg-white border-t border-cinza px-6 py-4 space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="font-sans font-bold text-gray-700">Total</span>
              <span className="font-display font-bold text-preto text-xl">{money(total)}</span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false)
                setIsCheckoutOpen(true)
              }}
              className="btn-gold w-full"
            >
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
