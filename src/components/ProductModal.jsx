import { useState } from 'react'
import { useCart } from '../store/CartContext'

function money(v) {
  return `R$ ${v.toFixed(2).replace('.', ',')}`
}

export default function ProductModal({ produto, onClose }) {
  const { addItem } = useCart()
  const [tamanho, setTamanho] = useState(produto.tamanhos.length === 1 ? produto.tamanhos[0] : '')
  const [quantidade, setQuantidade] = useState(1)
  const [adicionado, setAdicionado] = useState(false)

  const precoFinal = produto.precoPromocional ?? produto.preco

  const handleAdd = () => {
    if (!tamanho) return
    addItem(produto, tamanho, quantidade)
    setAdicionado(true)
    setTimeout(() => {
      setAdicionado(false)
      onClose()
    }, 700)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4" onClick={onClose}>
      <div
        className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-white/90 rounded-full p-1.5 text-preto hover:bg-white"
          aria-label="Fechar"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="aspect-square bg-preto">
          <img src={produto.imagemLocal} alt={produto.nome} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 space-y-4">
          <div>
            {produto.placeholder && (
              <span className="inline-block bg-gray-100 text-gray-500 text-[11px] font-bold px-2 py-1 rounded mb-2">
                PRODUTO DE EXEMPLO — confirmar com a loja
              </span>
            )}
            <h2 className="font-display font-bold uppercase text-xl text-preto">{produto.nome}</h2>
            <p className="font-sans text-sm text-gray-500 mt-1">{produto.descricao}</p>
          </div>

          <div className="flex items-baseline gap-2">
            {produto.precoPromocional && (
              <span className="font-sans text-sm text-gray-400 line-through">{money(produto.preco)}</span>
            )}
            <span className="font-display font-bold text-2xl text-preto">{money(precoFinal)}</span>
          </div>

          <div>
            <p className="font-sans text-sm font-bold text-gray-700 mb-2">
              {produto.tamanhos.length > 1 ? 'Selecione o tamanho *' : 'Tamanho'}
            </p>
            <div className="flex flex-wrap gap-2">
              {produto.tamanhos.map(t => (
                <button
                  key={t}
                  onClick={() => setTamanho(t)}
                  className={`px-4 py-2 rounded-lg border-2 text-sm font-sans font-semibold transition-colors ${
                    tamanho === t ? 'border-preto bg-preto text-white' : 'border-gray-200 text-gray-600 hover:border-preto/50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans text-sm font-bold text-gray-700 mb-2">Quantidade</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantidade(q => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-lg border-2 border-gray-200 font-bold text-preto hover:border-preto"
              >
                −
              </button>
              <span className="font-sans font-semibold w-6 text-center">{quantidade}</span>
              <button
                onClick={() => setQuantidade(q => q + 1)}
                className="w-9 h-9 rounded-lg border-2 border-gray-200 font-bold text-preto hover:border-preto"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={!tamanho}
            className="btn-gold w-full text-center flex items-center justify-center gap-2"
          >
            {adicionado ? 'Adicionado ✓' : `Adicionar — ${money(precoFinal * quantidade)}`}
          </button>
        </div>
      </div>
    </div>
  )
}
