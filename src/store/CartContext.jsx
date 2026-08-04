import { createContext, useContext, useState, useMemo } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // { cartId, id, nome, tamanho, quantidade, precoUnitario, subtotal }
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const addItem = (produto, tamanho, quantidade = 1) => {
    const precoUnitario = produto.precoPromocional ?? produto.preco
    const cartId = `${produto.id}-${tamanho}`
    setItems(prev => {
      const existing = prev.find(i => i.cartId === cartId)
      if (existing) {
        return prev.map(i =>
          i.cartId === cartId
            ? { ...i, quantidade: i.quantidade + quantidade, subtotal: (i.quantidade + quantidade) * precoUnitario }
            : i
        )
      }
      return [
        ...prev,
        {
          cartId,
          id: produto.id,
          nome: produto.nome,
          tamanho,
          quantidade,
          precoUnitario,
          subtotal: precoUnitario * quantidade,
        },
      ]
    })
    setIsCartOpen(true)
  }

  const removeItem = (cartId) => setItems(prev => prev.filter(i => i.cartId !== cartId))

  const updateQuantidade = (cartId, quantidade) => {
    if (quantidade <= 0) return removeItem(cartId)
    setItems(prev =>
      prev.map(i => (i.cartId === cartId ? { ...i, quantidade, subtotal: quantidade * i.precoUnitario } : i))
    )
  }

  const clearCart = () => setItems([])

  const total = useMemo(() => items.reduce((sum, i) => sum + i.subtotal, 0), [items])
  const totalItens = useMemo(() => items.reduce((sum, i) => sum + i.quantidade, 0), [items])

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantidade,
        clearCart,
        total,
        totalItens,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart precisa estar dentro de um CartProvider')
  return ctx
}
