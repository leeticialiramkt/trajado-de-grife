function money(v) {
  return `R$ ${v.toFixed(2).replace('.', ',')}`
}

export default function ProductCard({ produto, onOpen }) {
  const precoFinal = produto.precoPromocional ?? produto.preco

  return (
    <button onClick={() => onOpen(produto)} className="card text-left w-full">
      <div className="relative aspect-square bg-preto overflow-hidden">
        <img
          src={produto.imagemLocal}
          alt={produto.nome}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {produto.precoPromocional && (
          <span className="absolute top-2 left-2 bg-dourado text-preto text-xs font-bold px-2 py-1 rounded">
            OFERTA
          </span>
        )}
        {produto.placeholder && (
          <span className="absolute top-2 right-2 bg-white/90 text-preto text-[10px] font-bold px-2 py-1 rounded">
            EXEMPLO
          </span>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="font-sans font-semibold text-sm text-preto leading-snug mb-1 line-clamp-2">{produto.nome}</h3>
        <div className="flex items-baseline gap-2">
          {produto.precoPromocional && (
            <span className="font-sans text-xs text-gray-400 line-through">{money(produto.preco)}</span>
          )}
          <span className="font-display font-bold text-preto">{money(precoFinal)}</span>
        </div>
      </div>
    </button>
  )
}
