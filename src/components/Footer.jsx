import { STORE_NAME, PICKUP_ADDRESS, BUSINESS_HOURS, WHATSAPP_NUMBER, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/catalog'

export default function Footer() {
  return (
    <footer className="bg-preto text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <p className="font-display font-bold uppercase text-white text-lg mb-2">{STORE_NAME}</p>
          <p className="font-sans text-sm text-gray-400">Moda masculina, diversos modelos com ótima qualidade e preço justo.</p>
        </div>
        <div>
          <p className="font-sans font-bold text-white text-sm uppercase tracking-wide mb-3">Contato</p>
          <ul className="font-sans text-sm space-y-2 text-gray-400">
            <li>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-dourado">
                WhatsApp: +55 11 98639-7841
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-dourado">
                {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-sans font-bold text-white text-sm uppercase tracking-wide mb-3">Loja</p>
          <p className="font-sans text-sm text-gray-400">{PICKUP_ADDRESS}</p>
          <p className="font-sans text-sm text-gray-400 mt-1">{BUSINESS_HOURS}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center">
        <p className="font-sans text-xs text-gray-500">© {new Date().getFullYear()} {STORE_NAME}. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
