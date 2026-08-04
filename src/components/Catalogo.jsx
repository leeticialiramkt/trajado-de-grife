import { useState, useMemo } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/catalog'
import CategoryNav from './CategoryNav'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

export default function Catalogo() {
  const [activeCategory, setActiveCategory] = useState(null)
  const [produtoSelecionado, setProdutoSelecionado] = useState(null)

  const produtosFiltrados = useMemo(() => {
    if (!activeCategory) return PRODUCTS
    return PRODUCTS.filter(p => p.categoria === activeCategory)
  }, [activeCategory])

  const categoriasParaExibir = activeCategory
    ? CATEGORIES.filter(c => c.id === activeCategory)
    : CATEGORIES

  return (
    <section className="bg-branco">
      <CategoryNav categories={CATEGORIES} activeCategory={activeCategory} onSelect={setActiveCategory} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
        {categoriasParaExibir.map(cat => {
          const produtosDaCategoria = produtosFiltrados.filter(p => p.categoria === cat.id)
          if (produtosDaCategoria.length === 0) return null
          return (
            <div key={cat.id} id={cat.id}>
              <div className="mb-4">
                <h2 className="font-display font-bold uppercase text-2xl text-preto">{cat.nome}</h2>
                <p className="font-sans text-sm text-gray-500">{cat.legenda}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {produtosDaCategoria.map(produto => (
                  <ProductCard key={produto.id} produto={produto} onOpen={setProdutoSelecionado} />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {produtoSelecionado && (
        <ProductModal produto={produtoSelecionado} onClose={() => setProdutoSelecionado(null)} />
      )}
    </section>
  )
}
