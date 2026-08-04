import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { STORE_NAME } from '../data/catalog'

function money(v) {
  return `R$ ${v.toFixed(2).replace('.', ',')}`
}

export default function Obrigado() {
  const location = useLocation()
  const [state, setState] = useState(location.state || null)

  useEffect(() => {
    if (state) return
    try {
      const saved = sessionStorage.getItem('tg_obrigado')
      if (saved) setState(JSON.parse(saved))
    } catch (e) { /* noop */ }
  }, [state])

  useEffect(() => {
    if (!state?.whatsappUrl) return
    const timer = setTimeout(() => {
      window.location.href = state.whatsappUrl
    }, 2500)
    return () => clearTimeout(timer)
  }, [state])

  if (!state) {
    return (
      <div className="min-h-screen bg-branco flex items-center justify-center px-6 text-center">
        <div>
          <p className="font-display font-bold text-xl text-preto mb-3">Nenhum pedido encontrado</p>
          <Link to="/" className="btn-outline inline-block">Voltar ao catálogo</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-preto text-white flex items-center justify-center px-6 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="text-5xl">✅</div>
        <div>
          <p className="font-sans text-dourado uppercase tracking-widest text-xs font-bold mb-2">Pedido enviado</p>
          <h1 className="font-display font-bold uppercase text-2xl sm:text-3xl">Obrigado por comprar na {STORE_NAME}!</h1>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left space-y-2">
          <p className="font-sans text-sm text-gray-400">Pedido: <span className="text-white font-semibold">{state.pedidoRef}</span></p>
          <p className="font-sans text-sm text-gray-400">Total: <span className="text-white font-semibold">{money(state.total)}</span></p>
        </div>

        <p className="font-sans text-sm text-gray-300">
          Você vai ser redirecionado para o WhatsApp automaticamente. Se não abrir, use o botão abaixo.
        </p>

        <a href={state.whatsappUrl} className="btn-gold w-full inline-block text-center">
          💬 Fale agora no WhatsApp
        </a>

        <Link to="/" className="block font-sans text-sm text-gray-400 hover:text-dourado">
          ← Voltar ao catálogo
        </Link>
      </div>
    </div>
  )
}
