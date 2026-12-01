// Configuração central do modelo Marmoraria (zero banco de dados).
// Para personalizar para um cliente real, edite apenas este arquivo.

export const MARMORARIA_CONFIG = {
  nome: 'Pedra Nobre',
  subtitulo: 'ATELIER DE MARMORARIA',
  cidade: 'Campina Grande · PB',
  whatsapp: '5583996180441',
  instagram: '@pedranobremarmoraria',
  horario: 'Seg–Sex 08h às 18h · Sáb 08h às 12h',
  heroFoto:
    'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1600&auto=format&fit=crop&q=85',
  heroDetalheFoto:
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&auto=format&fit=crop&q=85',
  headlineLinha1: 'Arquitetura em pedra',
  headlineLinha2: 'cortada no milímetro.',
  subheadline:
    'Bancadas monolíticas, ilhas gourmet, cubas esculpidas e escadas em mármore, granito e quartzo — com medição a laser na obra e instalação limpa.',
}

export const CATEGORIAS_PROJETOS = [
  'Todos',
  'Cozinhas & Ilhas',
  'Lavabos & Banheiros',
  'Áreas Gourmet',
  'Escadas',
]

export const PROJETOS_GALERIA = [
  {
    id: 'ilha-calacatta',
    codigo: 'OBRA 01',
    titulo: 'Ilha Cascata em Quartzo Calacatta',
    categoria: 'Cozinhas & Ilhas',
    material: 'Quartzo Calacatta',
    ambienteOrcamento: 'Cozinha / Ilha',
    acabamento: 'Meia-esquadria 45° contínua',
    medidaRef: '2,80m × 1,05m · Espessura visual 6cm',
    descricao:
      'Veios alinhados na queda lateral, recorte técnico para cooktop de indução e impermeabilização de fábrica.',
    foto: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1200&auto=format&fit=crop&q=85',
    destaque: true,
  },
  {
    id: 'lavabo-esculpido',
    codigo: 'OBRA 02',
    titulo: 'Lavabo com Cuba Esculpida Oculta',
    categoria: 'Lavabos & Banheiros',
    material: 'Mármore Travertino Romano',
    ambienteOrcamento: 'Banheiro / Lavabo',
    acabamento: 'Saia 18cm + rampa removível',
    medidaRef: '1,20m × 0,52m · Válvula oculta',
    descricao:
      'Fundo removível para limpeza rápida, emendas seladas com massa pigmentada no tom exato da chapa.',
    foto: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1000&auto=format&fit=crop&q=85',
    destaque: false,
  },
  {
    id: 'cozinha-sao-gabriel',
    codigo: 'OBRA 03',
    titulo: 'Cozinha Linear Preto São Gabriel',
    categoria: 'Cozinhas & Ilhas',
    material: 'Granito Preto São Gabriel',
    ambienteOrcamento: 'Cozinha / Ilha',
    acabamento: 'Escovado acetinado · Rodabanca 20cm',
    medidaRef: '3,40m × 0,62m · Cuba inox embutida',
    descricao:
      'Pedra natural de altíssima resistência a calor, facas e uso diário intenso, com toque acetinado sem reflexo excessivo.',
    foto: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&auto=format&fit=crop&q=85',
    destaque: false,
  },
  {
    id: 'gourmet-integrada',
    codigo: 'OBRA 04',
    titulo: 'Área Gourmet Integrada com Churrasqueira',
    categoria: 'Áreas Gourmet',
    material: 'Lâmina Ultracompacta Pietra',
    ambienteOrcamento: 'Área Gourmet',
    acabamento: 'Borda reta reforçada 4cm',
    medidaRef: '4,10m em L · Resistência UV e calor',
    descricao:
      'Superfície preparada para áreas externas e altas temperaturas ao redor da churrasqueira sem perder cor ou brilho.',
    foto: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=85',
    destaque: true,
  },
  {
    id: 'banheiro-travertino',
    codigo: 'OBRA 05',
    titulo: 'Suíte Master + Nicho Embutido',
    categoria: 'Lavabos & Banheiros',
    material: 'Mármore Travertino Romano',
    ambienteOrcamento: 'Banheiro / Lavabo',
    acabamento: 'Bancada dupla + nicho no mesmo lote',
    medidaRef: '1,90m × 0,55m · Nicho 90×35cm',
    descricao:
      'Corte planejado na mesma chapa para manter a continuidade dos veios entre a bancada das cubas e o nicho do box.',
    foto: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1000&auto=format&fit=crop&q=85',
    destaque: false,
  },
  {
    id: 'escada-marmore',
    codigo: 'OBRA 06',
    titulo: 'Escada Monolítica com Friso Antiderrapante',
    categoria: 'Escadas',
    material: 'Quartzo Calacatta',
    ambienteOrcamento: 'Escada / Soleiras',
    acabamento: 'Degraus inteiriços · Nivelamento a laser',
    medidaRef: '16 degraus · Espelho e piso alinhados',
    descricao:
      'Acabamento lateral impecável e frisos discretos nos degraus garantindo segurança sem quebrar a estética limpa.',
    foto: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&auto=format&fit=crop&q=85',
    destaque: false,
  },
]

export const PEDRAS_INTERATIVAS = [
  {
    id: 'calacatta',
    nome: 'Quartzo Calacatta',
    origem: 'Superfície Industrializada · 93% Quartzo',
    indicacao: 'Cozinhas internas, ilhas e lavabos de alto padrão',
    descricao:
      'Fundo branco luminoso com veios acinzentados suaves. Porosidade quase zero — não absorve vinho, café ou gordura.',
    foto: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1000&auto=format&fit=crop&q=85',
    swatch:
      'linear-gradient(125deg, #FBF9F5 0%, #EFECE5 42%, #DAD4CA 52%, #F6F4EF 65%, #E7E2D9 100%)',
    escuro: false,
    notas: { manchas: 5, calor: 3, externa: 2 },
  },
  {
    id: 'sao-gabriel',
    nome: 'Granito Preto São Gabriel',
    origem: 'Rocha Natural Brasileira · Polido ou Escovado',
    indicacao: 'Cozinhas de uso intenso, áreas gourmet e escadas',
    descricao:
      'O campeão em custo-benefício e durabilidade. Suporta panelas quentes, impactos e uso pesado mantendo aparência nobre.',
    foto: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&auto=format&fit=crop&q=85',
    swatch:
      'linear-gradient(135deg, #2B2E33 0%, #15171A 48%, #2F3339 72%, #111214 100%)',
    escuro: true,
    notas: { manchas: 4, calor: 5, externa: 5 },
  },
  {
    id: 'travertino',
    nome: 'Mármore Travertino Romano',
    origem: 'Rocha Natural Nobre · Resinado e Polido',
    indicacao: 'Lavabos esculpidos, banheiros, nichos e halls',
    descricao:
      'Textura orgânica em tons areia e bege quente. Traz assinatura arquitetônica imediata para lavabos e suítes.',
    foto: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1000&auto=format&fit=crop&q=85',
    swatch:
      'linear-gradient(130deg, #EAE0D2 0%, #D9C9B3 45%, #E4D7C5 68%, #C6B296 100%)',
    escuro: false,
    notas: { manchas: 3, calor: 4, externa: 3 },
  },
  {
    id: 'ultracompacta',
    nome: 'Lâmina Ultracompacta Pietra',
    origem: 'Sinterizada de Alta Temperatura · 12mm / 20mm',
    indicacao: 'Áreas gourmet com sol/chuva, churrasqueiras e ilhas',
    descricao:
      'Zero absorção, imune a raios UV, riscos de faca e fogo direto. A escolha definitiva para áreas gourmet abertas.',
    foto: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&auto=format&fit=crop&q=85',
    swatch:
      'linear-gradient(135deg, #8B9097 0%, #5B6068 48%, #737982 70%, #3E434A 100%)',
    escuro: true,
    notas: { manchas: 5, calor: 5, externa: 5 },
  },
]

export const ACABAMENTOS_BORDA = [
  {
    id: '45-graus',
    nome: 'Meia-esquadria 45°',
    detalhe: 'Emenda invisível com visual de bloco maciço (saia de 4cm a 20cm).',
  },
  {
    id: 'reta-polida',
    nome: 'Borda Reta Polida',
    detalhe: 'Perfil minimalista de 2cm com quinas suavemente quebradas.',
  },
  {
    id: 'esculpida',
    nome: 'Cuba Esculpida',
    detalhe: 'Cuba feita na própria pedra com válvula oculta e rampa removível.',
  },
]

export const OPCOES_AMBIENTE = [
  'Cozinha / Ilha',
  'Banheiro / Lavabo',
  'Área Gourmet',
  'Escada / Soleiras',
  'Nichos / Mesa / Outro',
]

export const ETAPAS_PROCESSO = [
  {
    num: '01',
    titulo: 'Triagem técnica no WhatsApp',
    texto: 'Você envia o ambiente, foto da obra ou planta e já recebe orientação honesta sobre a melhor pedra pro seu uso.',
  },
  {
    num: '02',
    titulo: 'Medição a laser no local',
    texto: 'Antes de cortar 1 centímetro de chapa, conferimos esquadros, pontos hidráulicos e recortes de cuba e cooktop na obra.',
  },
  {
    num: '03',
    titulo: 'Corte 45° e instalação limpa',
    texto: 'Acabamento polido e selado na oficina, entrega no prazo combinado e instalação limpa com garantia.',
  },
]
