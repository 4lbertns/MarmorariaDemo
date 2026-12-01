// Configuração central do modelo Marmoraria (zero banco de dados).
// Para personalizar para um cliente real, edite apenas este arquivo.

export const MARMORARIA_CONFIG = {
  nome: 'Pedra Nobre',
  subtitulo: 'MARMORARIA & ACABAMENTOS',
  cidade: 'Campina Grande - PB',
  whatsapp: '5583996180441',
  instagram: '@pedranobremarmoraria',
  horario: 'Seg a Sex · 08h às 18h  |  Sáb · 08h às 12h',
  heroFoto:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop&q=85',
  headline: 'Pedras nobres com corte preciso e acabamento sob medida.',
  subheadline:
    'Bancadas, ilhas gourmet, lavabos esculpidos e escadas em mármore, granito e quartzo — da medição técnica no local à instalação limpa.',
  metricas: [
    { valor: '45°', rotulo: 'Meia-esquadria invisível' },
    { valor: '100%', rotulo: 'Medição técnica no local' },
    { valor: 'Garantia', rotulo: 'Acabamento e instalação' },
  ],
}

export const CATEGORIAS_PROJETOS = [
  'Todos',
  'Cozinhas & Ilhas',
  'Banheiros & Lavabos',
  'Áreas Gourmet',
  'Escadas & Pisos',
]

export const PROJETOS_GALERIA = [
  {
    id: 'ilha-calacatta',
    titulo: 'Ilha Gourmet em Quartzo Calacatta',
    categoria: 'Cozinhas & Ilhas',
    material: 'Quartzo / Calacatta',
    ambienteOrcamento: 'Cozinha / Ilha',
    acabamento: 'Corte 45° com caída cascata',
    descricao:
      'Bancada monolítica com veios contínuos, recorte preciso para cooktop de indução e impermeabilização profissional.',
    foto: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 'lavabo-esculpido',
    titulo: 'Bancada de Lavabo com Cuba Esculpida',
    categoria: 'Banheiros & Lavabos',
    material: 'Mármore Natural',
    ambienteOrcamento: 'Banheiro / Lavabo',
    acabamento: 'Cuba esculpida com válvula oculta',
    descricao:
      'Design limpo com rampa interna removível para fácil higienização e saia frontal com emenda imperceptível.',
    foto: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 'cozinha-sao-gabriel',
    titulo: 'Cozinha em Granito Preto São Gabriel',
    categoria: 'Cozinhas & Ilhas',
    material: 'Granito (São Gabriel / Preto / Itaúnas)',
    ambienteOrcamento: 'Cozinha / Ilha',
    acabamento: 'Acabamento escovado / polido',
    descricao:
      'Alta resistência ao calor e ao uso diário intenso, com frontão contínuo e cuba inox de embutir.',
    foto: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 'gourmet-integrada',
    titulo: 'Bancada de Área Gourmet com Churrasqueira',
    categoria: 'Áreas Gourmet',
    material: 'Granito (São Gabriel / Preto / Itaúnas)',
    ambienteOrcamento: 'Área Gourmet',
    acabamento: 'Borda dupla reforçada',
    descricao:
      'Pedra natural preparada para áreas internas e externas, unindo durabilidade, estética sofisticada e fácil limpeza.',
    foto: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 'banheiro-travertino',
    titulo: 'Suíte Master em Travertino & Nicho Embutido',
    categoria: 'Banheiros & Lavabos',
    material: 'Mármore Natural',
    ambienteOrcamento: 'Banheiro / Lavabo',
    acabamento: 'Nicho com borda fina + bancada dupla',
    descricao:
      'Conjunto completo com bancada para duas cubas e nicho embutido na área do box no mesmo lote da chapa.',
    foto: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1000&auto=format&fit=crop&q=85',
  },
  {
    id: 'escada-marmore',
    titulo: 'Escada Revestida em Pedra Clara',
    categoria: 'Escadas & Pisos',
    material: 'Quartzo / Calacatta',
    ambienteOrcamento: 'Escada / Soleiras',
    acabamento: 'Degraus inteiriços com friso antiderrapante',
    descricao:
      'Paginação contínua de pisos e espelhos com nivelamento a laser e acabamento lateral refinado.',
    foto: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&auto=format&fit=crop&q=85',
  },
]

export const PEDRAS_CATALOGO = [
  {
    nome: 'Quartzo & Calacatta',
    tag: 'Mais pedido',
    resumo: 'Visual claro, uniforme e porosidade quase zero — ideal para cozinhas e ilhas modernas.',
    amostraCor: 'linear-gradient(135deg, #F8F7F4 0%, #E7E3DC 52%, #D4CEC4 100%)',
  },
  {
    nome: 'Granito São Gabriel',
    tag: 'Alta resistência',
    resumo: 'Clássico preto/grafite extremamente resistente a impactos, calor e manchas no uso diário.',
    amostraCor: 'linear-gradient(135deg, #272A2E 0%, #17191C 55%, #34383E 100%)',
  },
  {
    nome: 'Mármore Travertino',
    tag: 'Clássico nobre',
    resumo: 'Textura orgânica e tom bege acolhedor — perfeito para lavabos esculpidos, nichos e salas.',
    amostraCor: 'linear-gradient(135deg, #E8DFD1 0%, #D4C5AE 55%, #C4B197 100%)',
  },
  {
    nome: 'Lâmina Ultracompacta',
    tag: 'Alto padrão',
    resumo: 'Superfície tecnológica resistente a sol, chuva e altas temperaturas — ideal para áreas gourmet.',
    amostraCor: 'linear-gradient(135deg, #CFD4D9 0%, #9AA2AC 55%, #6B727D 100%)',
  },
]

export const OPCOES_AMBIENTE = [
  'Cozinha / Ilha',
  'Banheiro / Lavabo',
  'Área Gourmet',
  'Escada / Soleiras',
  'Nichos / Mesa / Outro',
]

export const OPCOES_MATERIAL = [
  'Quartzo / Calacatta',
  'Granito (São Gabriel / Preto / Itaúnas)',
  'Mármore Natural',
  'Lâmina Ultracompacta / Porcelanato',
  'Quero indicação do melhor custo-benefício',
]

export const ETAPAS_PROCESSO = [
  {
    num: '01',
    titulo: 'Orçamento & Orientação',
    texto: 'Você envia o ambiente e medidas aproximadas no WhatsApp e recebe orientação clara sobre a pedra ideal.',
  },
  {
    num: '02',
    titulo: 'Medição Técnica no Local',
    texto: 'Nossa equipe vai até a sua obra tirar as medidas milimétricas antes do corte para garantir encaixe perfeito.',
  },
  {
    num: '03',
    titulo: 'Corte, Acabamento & Instalação',
    texto: 'Produção com corte 45° de precisão e entrega/instalação limpa dentro do prazo combinado.',
  },
]
