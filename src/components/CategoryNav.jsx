export default function CategoryNav({ categories, activeCategory, onSelect }) {
  return (
    <nav className="sticky top-[65px] z-20 bg-branco/95 backdrop-blur border-b border-cinza">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex gap-2 overflow-x-auto py-3 no-scrollbar">
          <button
            onClick={() => onSelect(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-sans font-semibold border transition-colors ${
              activeCategory === null
                ? 'bg-preto text-white border-preto'
                : 'bg-white text-preto border-cinza hover:border-preto'
            }`}
          >
            Tudo
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-sans font-semibold border transition-colors ${
                activeCategory === cat.id
                  ? 'bg-preto text-white border-preto'
                  : 'bg-white text-preto border-cinza hover:border-preto'
              }`}
            >
              {cat.nome}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
