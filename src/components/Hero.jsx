import { STORE_NAME, STORE_TAGLINE, BUSINESS_HOURS, PICKUP_ADDRESS } from '../data/catalog'

export default function Hero() {
  return (
    <section id="topo" className="bg-preto text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
        <p className="font-sans text-dourado uppercase tracking-[0.3em] text-xs sm:text-sm font-bold mb-4">
          Catálogo de Encomendas
        </p>
        <h1 className="font-display font-bold uppercase text-4xl sm:text-6xl leading-tight mb-4">
          {STORE_NAME}
        </h1>
        <p className="font-sans text-gray-300 max-w-xl mx-auto mb-8">
          {STORE_TAGLINE} Escolha as peças, monte seu pedido e finalize direto pelo WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 font-sans text-sm text-gray-300">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-dourado" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {BUSINESS_HOURS}
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-dourado" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {PICKUP_ADDRESS}
          </span>
        </div>
      </div>
    </section>
  )
}
