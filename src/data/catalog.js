// =============================================================
// CATÁLOGO — TRAJADO DE GRIFE (Moda Masculina — Mauá/SP)
// Nome, identidade visual, endereço, contato e boa parte dos
// produtos/preços foram extraídos do Instagram (@trajado_de_grife)
// e do catálogo online já usado pela loja (Kyte).
// Itens marcados com placeholder: true não existem hoje no
// catálogo real — foram criados como exemplo para preencher as
// categorias pedidas (jaquetas, peças íntimas, relógio/óculos/colar)
// e devem ser substituídos por fotos/preços reais.
// =============================================================

export const STORE_NAME = 'Trajado de Grife'
export const STORE_TAGLINE = 'Moda masculina, diversos modelos com ótima qualidade e preço justo.'

export const WHATSAPP_NUMBER = '5511986397841'
export const PICKUP_ADDRESS = 'Rua José de Alencar, 32 - Vila Feital - Mauá - SP'
export const BUSINESS_HOURS = 'Terça a sábado, das 10h às 19h'
export const INSTAGRAM_HANDLE = '@trajado_de_grife'
export const INSTAGRAM_URL = 'https://www.instagram.com/trajado_de_grife'

// Cidade com entrega própria facilitada. Qualquer outra cidade segue
// como "a combinar" (motoboy/app de entrega) — igual à trava usada
// no site da Camila Andrade, adaptada para não bloquear o pedido.
export const DELIVERY_CITY = 'Mauá'
export const DELIVERY_NOTE = 'Entregamos no conforto da sua casa em Mauá. Para outras cidades, combinamos a taxa e o motoboy pelo WhatsApp.'

export const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || ''

// ---------- Tamanhos padrão ----------
export const TAMANHOS_ROUPA = ['P', 'M', 'G', 'GG']
export const TAMANHOS_CALCADO = ['38', '39', '40', '41', '42', '43']
export const TAMANHO_UNICO = ['Único']

// ---------- Categorias ----------
export const CATEGORIES = [
  { id: 'camisetas', nome: 'Camisetas', legenda: 'Peruanas, oversize e polos — tamanhos P ao GG' },
  { id: 'calcas', nome: 'Calças', legenda: 'Calças jogador em jeans e sarja — tamanhos P ao GG' },
  { id: 'bermudas', nome: 'Bermudas', legenda: 'Bermudas mauricinho e de linho — tamanhos P ao GG' },
  { id: 'moletons', nome: 'Moletons', legenda: 'Moletons e conjuntos — tamanhos P ao GG' },
  { id: 'jaquetas', nome: 'Jaquetas', legenda: 'Corta-vento e jeans — tamanhos P ao GG' },
  { id: 'acessorios', nome: 'Acessórios', legenda: 'Relógios, óculos, colares, bonés e cintos' },
  { id: 'intimas', nome: 'Peças Íntimas', legenda: 'Meias e cuecas — kits com várias unidades' },
  { id: 'calcados', nome: 'Calçados', legenda: 'Tênis e chinelos — numeração 38 ao 43' },
]

// ---------- Produtos ----------
// imagemLocal: caminho local em /public/images (placeholder — trocar
// pelas fotos reais dos produtos, hoje disponíveis no Instagram e no
// catálogo Kyte da loja).

export const PRODUCTS = [
  // ===== CAMISETAS ===== (base real: categorias "Peruanas", "Oversize" e "Polo" do catálogo Kyte)
  {
    id: 'camiseta-armani-preta',
    categoria: 'camisetas',
    nome: 'Camiseta Armani Preta',
    descricao: 'Camiseta estilo peruana, malha macia e caimento reto. Ótimo custo-benefício para o dia a dia.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
  },
  {
    id: 'camiseta-armani-vermelha',
    categoria: 'camisetas',
    nome: 'Camiseta Armani Vermelha',
    descricao: 'Camiseta estilo peruana em vermelho, malha macia e caimento reto.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
  },
  {
    id: 'camiseta-balmain-preta',
    categoria: 'camisetas',
    nome: 'Camiseta Balmain Preta',
    descricao: 'Camiseta estilo peruana em preto, visual clean e versátil.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
  },
  {
    id: 'camiseta-oversize-adidas-branca',
    categoria: 'camisetas',
    nome: 'Camiseta Oversize Adidas Branca',
    descricao: 'Camiseta oversize branca, corte streetwear.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
  },
  {
    id: 'camiseta-oversize-casablanca-azul',
    categoria: 'camisetas',
    nome: 'Camiseta Oversize Casa Blanca Azul',
    descricao: 'Camiseta oversize azul, corte streetwear.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
  },
  {
    id: 'polo-armani-azul-claro',
    categoria: 'camisetas',
    nome: 'Polo Armani Azul Claro',
    descricao: 'Polo em piquet, ótimo para um visual mais alinhado.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
    precoPromocional: 79.9,
  },
  {
    id: 'polo-armani-preta',
    categoria: 'camisetas',
    nome: 'Polo Armani Preta',
    descricao: 'Polo em piquet na cor preta, corte reto.',
    imagemLocal: '/images/placeholder-camiseta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 100,
    precoPromocional: 79.9,
  },

  // ===== CALÇAS ===== (base real: categoria "Calça" do catálogo Kyte)
  {
    id: 'calca-jogador-jeans-clara',
    categoria: 'calcas',
    nome: 'Calça Jogador Jeans Clara',
    descricao: 'Calça jogador em jeans claro, punho na barra, ótimo caimento.',
    imagemLocal: '/images/placeholder-calca.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 180,
  },
  {
    id: 'calca-jogador-city-denim-preta',
    categoria: 'calcas',
    nome: 'Calça Jogador City Denim Preta',
    descricao: 'Calça jogador em denim preto, visual moderno.',
    imagemLocal: '/images/placeholder-calca.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 180,
  },
  {
    id: 'calca-jogador-cinza',
    categoria: 'calcas',
    nome: 'Calça Jogador Cinza',
    descricao: 'Calça jogador cinza, tecido confortável para o uso diário.',
    imagemLocal: '/images/placeholder-calca.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 180,
  },

  // ===== BERMUDAS ===== (base real: categoria "Mauricinho" do catálogo Kyte)
  {
    id: 'bermuda-bmw-azul',
    categoria: 'bermudas',
    nome: 'Bermuda BMW Azul',
    descricao: 'Bermuda mauricinho azul, tecido leve.',
    imagemLocal: '/images/placeholder-bermuda.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 80,
  },
  {
    id: 'bermuda-boss-preta',
    categoria: 'bermudas',
    nome: 'Bermuda Boss Preta',
    descricao: 'Bermuda mauricinho preta, corte reto.',
    imagemLocal: '/images/placeholder-bermuda.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 80,
  },
  {
    id: 'bermuda-lacoste-verde',
    categoria: 'bermudas',
    nome: 'Bermuda Lacoste Verde',
    descricao: 'Bermuda mauricinho verde militar.',
    imagemLocal: '/images/placeholder-bermuda.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 80,
  },
  {
    id: 'bermuda-linho-boss-bege',
    categoria: 'bermudas',
    nome: 'Bermuda de Linho Boss Bege',
    descricao: 'Bermuda de linho bege, ideal para o verão.',
    imagemLocal: '/images/placeholder-bermuda.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 80,
  },

  // ===== MOLETONS ===== (base real: categorias "Moletons" e "Conjuntos" do catálogo Kyte)
  {
    id: 'moletom-adidas-azul-escuro',
    categoria: 'moletons',
    nome: 'Moletom Adidas Azul Escuro',
    descricao: 'Moletom com capuz, forro macio por dentro.',
    imagemLocal: '/images/placeholder-moletom.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 180,
    precoPromocional: 150,
  },
  {
    id: 'moletom-armani-vinho',
    categoria: 'moletons',
    nome: 'Moletom Armani Vinho',
    descricao: 'Moletom com capuz na cor vinho, forro macio por dentro.',
    imagemLocal: '/images/placeholder-moletom.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 180,
    precoPromocional: 150,
  },
  {
    id: 'conjunto-moletom',
    categoria: 'moletons',
    nome: 'Conjunto Moletom (blusa + calça)',
    descricao: 'Conjunto completo de moletom, blusa com capuz e calça jogador combinando.',
    imagemLocal: '/images/placeholder-moletom.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 300,
  },
  {
    id: 'conjunto-new-balance',
    categoria: 'moletons',
    nome: 'Conjunto New Balance',
    descricao: 'Conjunto completo de moletom New Balance, blusa com capuz e calça jogador.',
    imagemLocal: '/images/placeholder-moletom.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 300,
  },

  // ===== JAQUETAS ===== (placeholder — categoria ainda não existe no catálogo atual da loja)
  {
    id: 'jaqueta-corta-vento-preta',
    categoria: 'jaquetas',
    nome: 'Jaqueta Corta-Vento Preta',
    descricao: 'Jaqueta corta-vento com capuz, leve e resistente. Produto de exemplo — confirmar disponibilidade, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-jaqueta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 220,
    placeholder: true,
  },
  {
    id: 'jaqueta-jeans',
    categoria: 'jaquetas',
    nome: 'Jaqueta Jeans',
    descricao: 'Jaqueta jeans clássica. Produto de exemplo — confirmar disponibilidade, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-jaqueta.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 250,
    placeholder: true,
  },

  // ===== ACESSÓRIOS ===== (bonés e cintos são reais / catálogo Kyte; relógio, óculos e colar são placeholder)
  {
    id: 'bone-ny-preto',
    categoria: 'acessorios',
    nome: 'Boné Aba Reta NY Preto',
    descricao: 'Boné aba reta, ajuste no fecho traseiro.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 50,
  },
  {
    id: 'bone-lacoste-verde',
    categoria: 'acessorios',
    nome: 'Boné Lacoste Sport Verde',
    descricao: 'Boné esportivo verde militar.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 70,
  },
  {
    id: 'cinto-armani',
    categoria: 'acessorios',
    nome: 'Cinto Armani',
    descricao: 'Cinto em couro sintético, fivela metálica.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 80,
  },
  {
    id: 'cinto-boss-marrom',
    categoria: 'acessorios',
    nome: 'Cinto Boss Marrom',
    descricao: 'Cinto marrom em couro sintético, fivela metálica.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 80,
  },
  {
    id: 'relogio-social-preto',
    categoria: 'acessorios',
    nome: 'Relógio Social Preto',
    descricao: 'Relógio social com pulseira em aço. Produto de exemplo — confirmar modelo, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 150,
    placeholder: true,
  },
  {
    id: 'oculos-de-sol-esportivo',
    categoria: 'acessorios',
    nome: 'Óculos de Sol Esportivo',
    descricao: 'Óculos de sol com lente espelhada e proteção UV. Produto de exemplo — confirmar modelo, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 120,
    placeholder: true,
  },
  {
    id: 'colar-corrente-prata',
    categoria: 'acessorios',
    nome: 'Colar Corrente Prata',
    descricao: 'Corrente masculina banhada, elo cubano. Produto de exemplo — confirmar modelo, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-acessorio.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 90,
    placeholder: true,
  },

  // ===== PEÇAS ÍNTIMAS ===== (placeholder — categoria ainda não existe no catálogo atual da loja)
  {
    id: 'kit-cuecas-3-unidades',
    categoria: 'intimas',
    nome: 'Kit Cuecas Boxer (3 unidades)',
    descricao: 'Kit com 3 cuecas boxer em algodão. Produto de exemplo — confirmar modelo, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-intima.svg',
    tamanhos: TAMANHOS_ROUPA,
    preco: 60,
    placeholder: true,
  },
  {
    id: 'kit-meias-5-pares',
    categoria: 'intimas',
    nome: 'Kit Meias Cano Alto (5 pares)',
    descricao: 'Kit com 5 pares de meias esportivas. Produto de exemplo — confirmar modelo, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-intima.svg',
    tamanhos: TAMANHO_UNICO,
    preco: 45,
    placeholder: true,
  },

  // ===== CALÇADOS ===== (base real: categorias Mizuno, Nike TN, Air Force, Dunk Low, Vans, New Balance do catálogo Kyte)
  {
    id: 'tenis-air-force-1-branco',
    categoria: 'calcados',
    nome: 'Nike Air Force 1 Branco',
    descricao: 'Clássico Air Force 1 em couro branco.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: TAMANHOS_CALCADO,
    preco: 230,
  },
  {
    id: 'tenis-dunk-low-panda',
    categoria: 'calcados',
    nome: 'Nike Dunk Low Panda',
    descricao: 'Dunk Low preto e branco, um dos modelos mais pedidos.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: TAMANHOS_CALCADO,
    preco: 230,
  },
  {
    id: 'tenis-air-max-tn-plus',
    categoria: 'calcados',
    nome: 'Nike Air Max TN Plus 1',
    descricao: 'Air Max TN Plus 1, solado com câmara de ar visível.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: TAMANHOS_CALCADO,
    preco: 380,
  },
  {
    id: 'tenis-mizuno-prophecy',
    categoria: 'calcados',
    nome: 'Mizuno Prophecy',
    descricao: 'Mizuno Prophecy, visual esportivo e confortável.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: TAMANHOS_CALCADO,
    preco: 430,
  },
  {
    id: 'tenis-vans-old-skool',
    categoria: 'calcados',
    nome: 'Vans Old Skool',
    descricao: 'Vans Old Skool clássico, para o dia a dia.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: TAMANHOS_CALCADO,
    preco: 180,
  },
  {
    id: 'tenis-new-balance-energy-arc',
    categoria: 'calcados',
    nome: 'New Balance Energy Arc',
    descricao: 'New Balance Energy Arc, amortecimento macio.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: TAMANHOS_CALCADO,
    preco: 250,
  },
  {
    id: 'chinelo-slide-preto',
    categoria: 'calcados',
    nome: 'Chinelo Slide Preto',
    descricao: 'Chinelo slide confortável para o dia a dia. Produto de exemplo — confirmar modelo, foto real e preço com a loja.',
    imagemLocal: '/images/placeholder-tenis.svg',
    tamanhos: ['37/38', '39/40', '41/42', '43/44'],
    preco: 70,
    placeholder: true,
  },
]
