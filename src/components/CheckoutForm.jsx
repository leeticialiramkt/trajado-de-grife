import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../store/CartContext'
import { WHATSAPP_NUMBER, PICKUP_ADDRESS, DELIVERY_CITY, DELIVERY_NOTE, STORE_NAME } from '../data/catalog'

const PAYMENT_OPTIONS = [
  { id: 'pix', label: 'PIX', icon: '⚡' },
  { id: 'dinheiro', label: 'Dinheiro', icon: '💵' },
  { id: 'credito', label: 'Cartão de Crédito', icon: '💳' },
  { id: 'debito', label: 'Cartão de Débito', icon: '🏦' },
]

function money(v) {
  return `R$ ${v.toFixed(2).replace('.', ',')}`
}

export default function CheckoutForm() {
  const navigate = useNavigate()
  const { items, total, isCheckoutOpen, setIsCheckoutOpen, setIsCartOpen, clearCart } = useCart()

  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    nome: '',
    whatsapp: '',
    logistica: 'retirada',
    cidade: '',
    rua: '',
    numero: '',
    bairro: '',
    complemento: '',
    pagamento: '',
    ciente: false,
  })

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const dadosValidos = form.nome.trim().length >= 2 && form.whatsapp.replace(/\D/g, '').length >= 10
  const entregaValida =
    form.logistica === 'retirada' ||
    (form.logistica === 'entrega' && form.cidade.trim() && form.rua.trim() && form.numero.trim() && form.bairro.trim())
  const canSubmit = dadosValidos && entregaValida && Boolean(form.pagamento) && form.ciente && items.length > 0

  const buildEnderecoCompleto = () => {
    if (form.logistica === 'retirada') return `${PICKUP_ADDRESS} (Retirada na loja)`
    const partes = [
      `${form.rua.trim()}, ${form.numero.trim()}`,
      form.complemento.trim() || null,
      form.bairro.trim(),
      form.cidade.trim(),
    ].filter(Boolean)
    return partes.join(' - ')
  }

  const buildCartSummary = () =>
    items.map(i => `• ${i.nome} (Tam. ${i.tamanho}) x${i.quantidade} — ${money(i.subtotal)}`).join('\n')

  const buildWhatsAppMessage = (enderecoCompleto) => {
    return `*NOVO PEDIDO — ${STORE_NAME.toUpperCase()}*

*DADOS DO CLIENTE*
• Nome: ${form.nome}
• WhatsApp: ${form.whatsapp}

*ENTREGA*
• Modo: ${form.logistica === 'retirada' ? 'Retirada na loja' : 'Entrega'}
• Endereço: ${enderecoCompleto}

*ITENS DO PEDIDO*
${buildCartSummary()}

*TOTAL: ${money(total)}*
• Forma de pagamento: ${form.pagamento}

Oi! Gostaria de confirmar esse pedido feito pelo site.`
  }

  const handleSubmit = () => {
    if (!canSubmit || submitting) return
    setSubmitting(true)

    const enderecoCompleto = buildEnderecoCompleto()
    const pedidoRef = `TG-${Date.now()}`
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(enderecoCompleto))}`

    const obrigadoState = {
      whatsappUrl,
      total,
      pedidoRef,
      items,
    }

    try { sessionStorage.setItem('tg_obrigado', JSON.stringify(obrigadoState)) } catch (e) { /* noop */ }

    clearCart()
    setIsCheckoutOpen(false)
    setSubmitting(false)
    navigate('/obrigado', { state: obrigadoState })
  }

  if (!isCheckoutOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full sm:max-w-xl max-h-[95vh] overflow-y-auto shadow-2xl">
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        <div className="sticky top-0 bg-white z-10 border-b border-cinza px-6 py-4 flex items-center justify-between">
          <h2 className="font-display font-bold uppercase text-lg text-preto">Finalizar Pedido</h2>
          <button
            onClick={() => { setIsCheckoutOpen(false); setIsCartOpen(true) }}
            className="text-gray-400 hover:text-preto p-1"
            aria-label="Voltar ao carrinho"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Dados do cliente */}
          <div className="space-y-3">
            <div>
              <label className="block font-sans text-sm font-bold text-gray-700 mb-1.5">Seu nome *</label>
              <input type="text" value={form.nome} onChange={e => setField('nome', e.target.value)} placeholder="Seu nome completo" className="input-field" autoComplete="name" />
            </div>
            <div>
              <label className="block font-sans text-sm font-bold text-gray-700 mb-1.5">WhatsApp *</label>
              <input type="tel" value={form.whatsapp} onChange={e => setField('whatsapp', e.target.value)} placeholder="(11) 99999-9999" className="input-field" autoComplete="tel" />
            </div>
          </div>

          {/* Entrega */}
          <div>
            <p className="font-sans text-sm font-bold text-gray-700 mb-2">Como você quer receber? *</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setField('logistica', 'retirada')}
                className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-all font-sans text-sm font-medium ${
                  form.logistica === 'retirada' ? 'border-preto bg-preto/5 text-preto' : 'border-gray-200 text-gray-600 hover:border-preto/30'
                }`}
              >
                <span className="text-2xl">🏬</span>
                Retirar na loja
              </button>
              <button
                onClick={() => setField('logistica', 'entrega')}
                className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-all font-sans text-sm font-medium ${
                  form.logistica === 'entrega' ? 'border-preto bg-preto/5 text-preto' : 'border-gray-200 text-gray-600 hover:border-preto/30'
                }`}
              >
                <span className="text-2xl">🛵</span>
                Entrega
              </button>
            </div>

            {form.logistica === 'retirada' && (
              <div className="bg-cinza/60 rounded-xl p-4 mt-3">
                <p className="font-sans text-xs text-dourado-dark font-bold uppercase tracking-wide mb-1">Endereço para retirada</p>
                <p className="font-sans text-sm text-preto font-medium">{PICKUP_ADDRESS}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(PICKUP_ADDRESS)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="font-sans text-xs text-gray-500 hover:underline mt-1.5 inline-block"
                >
                  Ver no Google Maps →
                </a>
              </div>
            )}

            {form.logistica === 'entrega' && (
              <div className="space-y-3 mt-3">
                <div className="bg-cinza/60 rounded-xl p-3">
                  <p className="font-sans text-xs text-gray-600">{DELIVERY_NOTE} Entrega própria facilitada em <strong>{DELIVERY_CITY}</strong>.</p>
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-gray-600 mb-1">Cidade *</label>
                  <input type="text" value={form.cidade} onChange={e => setField('cidade', e.target.value)} placeholder="Ex: Mauá" className="input-field text-sm" />
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-gray-600 mb-1">Rua *</label>
                  <input type="text" value={form.rua} onChange={e => setField('rua', e.target.value)} placeholder="Rua das Flores" className="input-field text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-sans text-xs font-bold text-gray-600 mb-1">Número *</label>
                    <input type="text" value={form.numero} onChange={e => setField('numero', e.target.value)} placeholder="123" className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-bold text-gray-600 mb-1">Bairro *</label>
                    <input type="text" value={form.bairro} onChange={e => setField('bairro', e.target.value)} className="input-field text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-gray-600 mb-1">Complemento <span className="font-normal text-gray-400">(opcional)</span></label>
                  <input type="text" value={form.complemento} onChange={e => setField('complemento', e.target.value)} placeholder="Apto, bloco..." className="input-field text-sm" />
                </div>
              </div>
            )}
          </div>

          {/* Pagamento */}
          <div>
            <p className="font-sans text-sm font-bold text-gray-700 mb-2">Forma de pagamento *</p>
            <div className="space-y-2">
              {PAYMENT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setField('pagamento', opt.label)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all ${
                    form.pagamento === opt.label ? 'border-preto bg-preto/5' : 'border-gray-200 hover:border-preto/30'
                  }`}
                >
                  <span className="text-xl">{opt.icon}</span>
                  <span className={`font-sans font-medium text-sm ${form.pagamento === opt.label ? 'text-preto' : 'text-gray-700'}`}>{opt.label}</span>
                  {form.pagamento === opt.label && (
                    <svg className="w-5 h-5 text-preto ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  )}
                </button>
              ))}
            </div>
            {form.pagamento === 'PIX' && (
              <p className="font-sans text-xs text-gray-500 mt-2">A chave PIX será enviada pelo WhatsApp para confirmar o pagamento.</p>
            )}
          </div>

          {/* Resumo */}
          <div className="bg-cinza/60 rounded-xl p-4 space-y-1">
            <p className="font-sans text-xs text-gray-500 uppercase tracking-wide font-bold mb-2">Resumo do pedido</p>
            {items.map(i => (
              <div key={i.cartId} className="flex justify-between text-sm mb-1">
                <span className="font-sans text-gray-600 truncate flex-1 pr-2">{i.nome} (Tam. {i.tamanho}) x{i.quantidade}</span>
                <span className="font-sans font-bold text-preto flex-shrink-0">{money(i.subtotal)}</span>
              </div>
            ))}
            <div className="border-t border-dourado/30 mt-2 pt-2 flex justify-between">
              <span className="font-sans font-bold text-gray-700">Total</span>
              <span className="font-display font-bold text-preto text-lg">{money(total)}</span>
            </div>
          </div>

          <label className="flex items-start gap-3 p-4 bg-white rounded-xl border-2 border-preto/15 cursor-pointer">
            <input type="checkbox" checked={form.ciente} onChange={e => setField('ciente', e.target.checked)} className="sr-only" />
            <span className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${form.ciente ? 'bg-preto border-preto' : 'border-gray-300'}`}>
              {form.ciente && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              )}
            </span>
            <span className="font-sans text-sm text-gray-600 leading-relaxed">
              Estou ciente que meu pedido será confirmado após contato pelo WhatsApp (disponibilidade de tamanho/cor).
            </span>
          </label>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-cinza px-6 py-4">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className="btn-gold w-full text-sm py-3 flex items-center justify-center gap-2"
          >
            {submitting ? 'Enviando...' : 'Enviar Pedido pelo WhatsApp'}
          </button>
        </div>
      </div>
    </div>
  )
}
