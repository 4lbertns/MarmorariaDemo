import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Expand,
  MapPin,
  MessageCircle,
  Ruler,
  X,
} from 'lucide-react'
import {
  ACABAMENTOS_BORDA,
  CATEGORIAS_PROJETOS,
  ETAPAS_PROCESSO,
  MARMORARIA_CONFIG,
  OPCOES_AMBIENTE,
  PEDRAS_INTERATIVAS,
  PROJETOS_GALERIA,
} from './data/marmoraria'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function abrirWhatsapp(mensagem) {
  const numero = String(MARMORARIA_CONFIG.whatsapp).replace(/\D/g, '')
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) window.location.href = url
}

function BarraNota({ rotulo, valor }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6E685F]">
        {rotulo}
      </span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`w-5 h-1.5 rounded-full transition-colors duration-300 ${
              n <= valor ? 'bg-[#171614]' : 'bg-[#DED8CE]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const rootRef = useRef(null)
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos')
  const [pedraAtivaId, setPedraAtivaId] = useState(PEDRAS_INTERATIVAS[0].id)
  const [bordaAtivaId, setBordaAtivaId] = useState(ACABAMENTOS_BORDA[0].id)
  const [lightboxProjeto, setLightboxProjeto] = useState(null)

  // Estado do Orçamento Guiado
  const [ambiente, setAmbiente] = useState(OPCOES_AMBIENTE[0])
  const [materialOrc, setMaterialOrc] = useState(PEDRAS_INTERATIVAS[0].nome)
  const [bordaOrc, setBordaOrc] = useState(ACABAMENTOS_BORDA[0].nome)
  const [referenciaProjeto, setReferenciaProjeto] = useState('')
  const [nome, setNome] = useState('')
  const [bairro, setBairro] = useState('')
  const [detalhes, setDetalhes] = useState('')

  const pedraAtiva =
    PEDRAS_INTERATIVAS.find((p) => p.id === pedraAtivaId) || PEDRAS_INTERATIVAS[0]
  const bordaAtiva =
    ACABAMENTOS_BORDA.find((b) => b.id === bordaAtivaId) || ACABAMENTOS_BORDA[0]

  const projetosFiltrados =
    categoriaAtiva === 'Todos'
      ? PROJETOS_GALERIA
      : PROJETOS_GALERIA.filter((p) => p.categoria === categoriaAtiva)

  // Coreografia GSAP (arquétipo Premium: 0% overshoot, desaceleração limpa, respeita reduced-motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })

        gsap.to('.hero-parallax-img', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.utils.toArray('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          })
        })
      })
    },
    { scope: rootRef }
  )

  const irParaOrcamento = ({ amb, mat, borda, refProj } = {}) => {
    if (amb) setAmbiente(amb)
    if (mat) setMaterialOrc(mat)
    if (borda) setBordaOrc(borda)
    if (refProj !== undefined) setReferenciaProjeto(refProj)
    setLightboxProjeto(null)
    const el = document.getElementById('orcamento')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const montarTextoOrcamento = () => {
    const linhas = [
      `Olá! Tudo bem?`,
      `Me chamo *${nome.trim() || '[Seu nome]'}* e montei um pedido de orçamento no site da *${MARMORARIA_CONFIG.nome}*:`,
      '',
      `• *Ambiente:* ${ambiente}`,
      `• *Pedra / Material:* ${materialOrc}`,
      `• *Acabamento:* ${bordaOrc}`,
      referenciaProjeto ? `• *Referência vista no portfólio:* ${referenciaProjeto}` : null,
      bairro.trim() ? `• *Bairro / Cidade:* ${bairro.trim()}` : null,
      detalhes.trim() ? `• *Medidas / Observações:* ${detalhes.trim()}` : null,
      '',
      `Podemos conversar sobre valores ou agendar a medição na obra?`,
    ].filter((l) => l !== null)
    return linhas.join('\n')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nome.trim()) return
    abrirWhatsapp(montarTextoOrcamento())
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-[#F3EFE8] text-[#171614]">
      {/* HEADER EDITORIAL COM LINHA ARQUITETÔNICA */}
      <header className="sticky top-0 z-40 bg-[#F3EFE8]/90 backdrop-blur-md border-b border-[#DCD5C9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#topo" className="flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-semibold tracking-tight text-[#171614]">
              {MARMORARIA_CONFIG.nome}
            </span>
            <span className="hidden md:inline font-mono-tech text-[10px] tracking-[0.2em] text-[#7A7267] uppercase">
              {MARMORARIA_CONFIG.subtitulo}
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-7 text-[12px] font-semibold tracking-wide text-[#4D4841]">
            <a href="#projetos" className="hover:text-[#171614] transition-colors">
              Obras
            </a>
            <a href="#atelier-pedras" className="hover:text-[#171614] transition-colors">
              Simulador de Pedras
            </a>
            <a href="#processo" className="hover:text-[#171614] transition-colors">
              Processo
            </a>
          </nav>

          <a
            href="#orcamento"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171614] hover:bg-[#9C763E] text-[#F3EFE8] text-xs font-semibold transition-colors"
          >
            Solicitar Orçamento
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* HERO ASSIMÉTRICO EDITORIAL (SEM CARA DE TEMPLATE DE IA) */}
      <section
        id="topo"
        className="hero-section max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <div className="hero-stagger flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#7A7267] mb-6">
                <span className="w-8 h-px bg-[#9C763E]" />
                <span>{MARMORARIA_CONFIG.cidade}</span>
                <span>·</span>
                <span>45° Sob Medida</span>
              </div>

              <h1 className="hero-stagger font-display text-5xl sm:text-6xl lg:text-[66px] font-medium leading-[0.98] tracking-[-0.02em] text-[#171614]">
                {MARMORARIA_CONFIG.headlineLinha1}
                <span className="block italic text-[#8D6936] mt-1">
                  {MARMORARIA_CONFIG.headlineLinha2}
                </span>
              </h1>

              <p className="hero-stagger text-sm sm:text-base text-[#57524A] leading-relaxed max-w-md mt-6">
                {MARMORARIA_CONFIG.subheadline}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-3 mt-8">
                <a
                  href="#orcamento"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#171614] hover:bg-[#9C763E] text-[#F3EFE8] text-xs sm:text-sm font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Montar Orçamento em 30s
                </a>
                <a
                  href="#atelier-pedras"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full border border-[#CFC7B9] hover:border-[#171614] text-[#171614] text-xs sm:text-sm font-semibold transition-colors"
                >
                  Comparar Pedras
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Rodapé técnico do Hero */}
            <div className="hero-stagger grid grid-cols-3 gap-4 pt-8 mt-10 border-t border-[#DCD5C9]">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7A7267]">
                  Corte
                </span>
                <p className="font-display text-2xl font-semibold text-[#171614] mt-0.5">
                  45° Limpo
                </p>
              </div>
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7A7267]">
                  Obra
                </span>
                <p className="font-display text-2xl font-semibold text-[#171614] mt-0.5">
                  Medição Local
                </p>
              </div>
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7A7267]">
                  Entrega
                </span>
                <p className="font-display text-2xl font-semibold text-[#171614] mt-0.5">
                  Com Garantia
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Fotográfica Direita com Parallax + Card de Detalhe */}
          <div className="hero-stagger lg:col-span-6 relative">
            <div className="relative h-[420px] sm:h-[540px] rounded-2xl overflow-hidden border border-[#DCD5C9] bg-[#E6E0D6]">
              <img
                src={MARMORARIA_CONFIG.heroFoto}
                alt="Ilha gourmet em mármore sob medida"
                className="hero-parallax-img w-full h-[112%] -mt-[6%] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="bg-[#F3EFE8]/95 backdrop-blur-sm border border-[#DCD5C9] rounded-xl px-4 py-3 max-w-xs">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#8D6936]">
                    Projeto Destaque
                  </span>
                  <p className="font-display text-lg font-semibold text-[#171614] leading-tight mt-0.5">
                    Ilha Cascata · Quartzo Calacatta
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => irParaOrcamento({ amb: 'Cozinha / Ilha', mat: 'Quartzo Calacatta', refProj: 'Ilha Cascata em Quartzo Calacatta' })}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#171614] hover:bg-[#9C763E] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Orçar similar
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA CONTÍNUA DE MATERIAIS (MARQUEE ARQUITETÔNICO) */}
      <div className="border-y border-[#DCD5C9] bg-[#ECE6DC] py-3 overflow-hidden select-none">
        <div className="animate-marquee font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5E584F]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>Quartzo Calacatta</span>
              <span className="text-[#9C763E]">◆</span>
              <span>Granito Preto São Gabriel</span>
              <span className="text-[#9C763E]">◆</span>
              <span>Mármore Travertino Romano</span>
              <span className="text-[#9C763E]">◆</span>
              <span>Cubas Esculpidas 45°</span>
              <span className="text-[#9C763E]">◆</span>
              <span>Lâminas Ultracompactas</span>
              <span className="text-[#9C763E]">◆</span>
              <span>Medição Técnica na Obra</span>
              <span className="text-[#9C763E]">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* SIMULADOR TÁTIL DE PEDRAS & ACABAMENTOS (DIFERENCIAL REAL) */}
      <section id="atelier-pedras" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
        <div className="reveal-block flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8D6936]">
              01 · Atelier de Chapas
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#171614] mt-1">
              Compare a pedra ideal pro seu ambiente
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#57524A] max-w-sm">
            Toque nas amostras abaixo para comparar resistência a calor, manchas e área externa antes de pedir seu orçamento.
          </p>
        </div>

        <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-[#DCD5C9] rounded-3xl p-5 sm:p-8 shadow-xs">
          {/* Seletor de Chapas + Bordas */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#7A7267] block mb-3">
                Selecione a chapa
              </span>
              <div className="grid grid-cols-2 gap-3">
                {PEDRAS_INTERATIVAS.map((p) => {
                  const sel = p.id === pedraAtiva.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPedraAtivaId(p.id)}
                      className={`group text-left rounded-2xl p-2.5 border transition-all cursor-pointer ${
                        sel
                          ? 'border-[#171614] bg-[#F8F5F0] ring-1 ring-[#171614]'
                          : 'border-[#E6E0D6] hover:border-[#B6AC9C] bg-white'
                      }`}
                    >
                      <div
                        className="h-16 rounded-xl stone-grain border border-black/10 relative overflow-hidden"
                        style={{ background: p.swatch }}
                      >
                        {sel && (
                          <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#171614] text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <span className="block font-semibold text-xs text-[#171614] mt-2 leading-tight">
                        {p.nome}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#7A7267] block mb-2.5">
                Acabamento de borda
              </span>
              <div className="flex flex-col gap-2">
                {ACABAMENTOS_BORDA.map((b) => {
                  const sel = b.id === bordaAtiva.id
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBordaAtivaId(b.id)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        sel
                          ? 'border-[#171614] bg-[#171614] text-[#F3EFE8]'
                          : 'border-[#E6E0D6] bg-[#FAF8F4] text-[#3B3732] hover:border-[#9C763E]'
                      }`}
                    >
                      <span className="block text-xs font-bold">{b.nome}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          sel ? 'text-zinc-300' : 'text-[#6E685F]'
                        }`}
                      >
                        {b.detalhe}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Ficha Técnica Viva da Pedra Selecionada */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#F7F4EE] border border-[#E5DEC3]/70 rounded-2xl p-5 sm:p-6">
            <div>
              <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden border border-[#DCD5C9] mb-5">
                <img
                  key={pedraAtiva.id}
                  src={pedraAtiva.foto}
                  alt={pedraAtiva.nome}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-[#171614]/85 backdrop-blur-xs text-white text-[11px] font-mono-tech">
                  {pedraAtiva.nome} · {bordaAtiva.nome}
                </div>
              </div>

              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#8D6936]">
                {pedraAtiva.origem}
              </span>
              <h3 className="font-display text-3xl font-semibold text-[#171614] mt-0.5">
                {pedraAtiva.nome}
              </h3>
              <p className="text-xs sm:text-sm text-[#4F4A43] leading-relaxed mt-2">
                {pedraAtiva.descricao}
              </p>

              <div className="mt-5 pt-4 border-t border-[#E2DBD0] flex flex-col gap-2.5">
                <BarraNota rotulo="Resistência a manchas" valor={pedraAtiva.notas.manchas} />
                <BarraNota rotulo="Resistência ao calor" valor={pedraAtiva.notas.calor} />
                <BarraNota rotulo="Uso em área externa" valor={pedraAtiva.notas.externa} />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#57524A]">
                <span className="font-mono-tech text-[10px] uppercase block text-[#7A7267]">
                  Indicado para
                </span>
                <strong className="text-[#171614]">{pedraAtiva.indicacao}</strong>
              </div>

              <button
                type="button"
                onClick={() =>
                  irParaOrcamento({
                    mat: pedraAtiva.nome,
                    borda: bordaAtiva.nome,
                    refProj: '',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#171614] hover:bg-[#9C763E] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                Orçar nesta pedra
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* GALERIA EDITORIAL ASSIMÉTRICA + LIGHTBOX */}
      <section id="projetos" className="bg-[#ECE7DF] border-y border-[#DCD5C9] py-16 sm:py-22">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="reveal-block flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8D6936]">
                02 · Obras Executadas
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#171614] mt-1">
                Acabamento que se vê de perto
              </h2>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {CATEGORIAS_PROJETOS.map((cat) => {
                const ativo = categoriaAtiva === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoriaAtiva(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      ativo
                        ? 'bg-[#171614] text-[#F3EFE8] border-[#171614]'
                        : 'bg-[#F3EFE8] text-[#4D4841] border-[#CFC7B9] hover:border-[#171614]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {projetosFiltrados.map((proj, index) => {
              const largo =
                categoriaAtiva === 'Todos' && (index === 0 || index === 3)
              return (
                <article
                  key={proj.id}
                  className={`${
                    largo ? 'md:col-span-7' : 'md:col-span-5'
                  } group bg-[#F6F3ED] border border-[#DCD5C9] rounded-2xl overflow-hidden flex flex-col transition-all hover:border-[#9C763E]`}
                >
                  <div
                    onClick={() => setLightboxProjeto(proj)}
                    className="relative h-64 sm:h-72 overflow-hidden bg-[#DFD9CE] cursor-pointer"
                  >
                    <img
                      src={proj.foto}
                      alt={proj.titulo}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#171614]/80 text-[#F3EFE8] font-mono-tech text-[10px] tracking-widest">
                      {proj.codigo}
                    </div>
                    <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#F3EFE8]/90 text-[#171614] flex items-center justify-center opacity-90 group-hover:scale-110 transition-transform">
                      <Expand className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-wider text-[#8D6936]">
                        <span>{proj.material}</span>
                        <span className="text-[#7A7267]">{proj.categoria}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#171614] mt-1 leading-tight">
                        {proj.titulo}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#57524A] leading-relaxed mt-2">
                        {proj.descricao}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E1DACD] flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] text-[#6E685F] truncate">
                        {proj.acabamento}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          irParaOrcamento({
                            amb: proj.ambienteOrcamento,
                            mat: proj.material,
                            refProj: proj.titulo,
                          })
                        }
                        className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#171614] hover:bg-[#9C763E] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                      >
                        Quero similar
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* PROCESSO TÉCNICO EM LINHA EDITORIAL */}
      <section id="processo" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
        <div className="reveal-block mb-10">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8D6936]">
            03 · Sem surpresas na obra
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#171614] mt-1">
            Como entregamos cada peça
          </h2>
        </div>

        <div className="reveal-block grid grid-cols-1 md:grid-cols-3 border-t border-[#CFC7B9]">
          {ETAPAS_PROCESSO.map((etapa, idx) => (
            <div
              key={etapa.num}
              className={`py-7 md:py-9 md:pr-8 ${
                idx > 0 ? 'border-t md:border-t-0 md:border-l border-[#CFC7B9] md:pl-8' : ''
              }`}
            >
              <span className="font-mono-tech text-xs text-[#8D6936] tracking-widest">
                ETAPA {etapa.num}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#171614] mt-2">
                {etapa.titulo}
              </h3>
              <p className="text-xs sm:text-sm text-[#57524A] leading-relaxed mt-3">
                {etapa.texto}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ORÇAMENTO GUIADO COM PRÉVIA AO VIVO DA MENSAGEM WHATSAPP */}
      <section id="orcamento" className="bg-[#171614] text-[#F3EFE8] py-16 sm:py-22">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Formulário Enxuto (Esquerda) */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D8B47C]">
                  04 · Orçamento Direto no WhatsApp
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-medium mt-1 leading-tight">
                  Receba seu orçamento sem perder tempo.
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-lg">
                  Escolha o ambiente e a pedra — sem formulário longo e sem pedir seu telefone.
                </p>
              </div>

              {referenciaProjeto && (
                <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#D8B47C]/15 border border-[#D8B47C]/40 text-xs text-[#F2D9AE]">
                  <span>
                    Referência escolhida: <strong>{referenciaProjeto}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setReferenciaProjeto('')}
                    className="underline opacity-80 hover:opacity-100 cursor-pointer"
                  >
                    Remover
                  </button>
                </div>
              )}

              {/* Ambiente */}
              <div>
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D8B47C] block mb-2.5">
                  1. Ambiente
                </label>
                <div className="flex flex-wrap gap-2">
                  {OPCOES_AMBIENTE.map((op) => {
                    const sel = ambiente === op
                    return (
                      <button
                        key={op}
                        type="button"
                        onClick={() => setAmbiente(op)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          sel
                            ? 'bg-[#F3EFE8] text-[#171614] border-[#F3EFE8]'
                            : 'bg-transparent text-zinc-300 border-white/15 hover:border-[#D8B47C]'
                        }`}
                      >
                        {op}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Pedra */}
              <div>
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D8B47C] block mb-2.5">
                  2. Pedra de Interesse
                </label>
                <div className="flex flex-wrap gap-2">
                  {[...PEDRAS_INTERATIVAS.map((p) => p.nome), 'Quero indicação técnica'].map(
                    (op) => {
                      const sel = materialOrc === op
                      return (
                        <button
                          key={op}
                          type="button"
                          onClick={() => setMaterialOrc(op)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            sel
                              ? 'bg-[#D8B47C] text-[#171614] border-[#D8B47C]'
                              : 'bg-transparent text-zinc-300 border-white/15 hover:border-[#D8B47C]'
                          }`}
                        >
                          {op}
                        </button>
                      )
                    }
                  )}
                </div>
              </div>

              {/* Acabamento */}
              <div>
                <label className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D8B47C] block mb-2.5">
                  3. Acabamento
                </label>
                <div className="flex flex-wrap gap-2">
                  {ACABAMENTOS_BORDA.map((b) => {
                    const sel = bordaOrc === b.nome
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBordaOrc(b.nome)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          sel
                            ? 'bg-[#F3EFE8] text-[#171614] border-[#F3EFE8]'
                            : 'bg-transparent text-zinc-300 border-white/15 hover:border-[#D8B47C]'
                        }`}
                      >
                        {b.nome}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Nome + Bairro (sem pedir telefone!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex: Roberto Almeida"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D8B47C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Bairro / Cidade (opcional)
                  </label>
                  <input
                    type="text"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    placeholder={`Ex: Alto Branco, ${MARMORARIA_CONFIG.cidade}`}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D8B47C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Medidas aproximadas ou detalhe da obra (opcional)
                </label>
                <input
                  type="text"
                  value={detalhes}
                  onChange={(e) => setDetalhes(e.target.value)}
                  placeholder="Ex: Bancada em L de 2,60m com recorte pra cooktop"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D8B47C]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto sm:self-start px-8 py-4 rounded-full bg-[#D8B47C] hover:bg-[#c6a168] text-[#171614] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Enviar Orçamento no WhatsApp
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Prévia Ao Vivo da Mensagem (Direita — prova visual real pro cliente) */}
            <div className="lg:col-span-5 bg-[#201E1B] border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#D8B47C]">
                    Prévia em tempo real
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    Mensagem que vai pro WhatsApp
                  </h3>
                </div>
                <Ruler className="w-4 h-4 text-[#D8B47C]" />
              </div>

              <div className="rounded-2xl bg-[#111B21] border border-emerald-500/20 p-4 text-xs text-zinc-200 whitespace-pre-line leading-relaxed font-sans">
                {montarTextoOrcamento()}
              </div>

              <p className="text-[11px] text-zinc-400 mt-4 leading-relaxed">
                O orçamento já chega organizado com ambiente, pedra e acabamento para você receber
                resposta rápida sem precisar explicar tudo do zero.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#11100E] text-zinc-400 py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-zinc-300">
            <MapPin className="w-3.5 h-3.5 text-[#D8B47C]" />
            <span>
              <strong>{MARMORARIA_CONFIG.nome}</strong> · {MARMORARIA_CONFIG.cidade}
            </span>
          </div>
          <span className="font-mono-tech text-[11px]">{MARMORARIA_CONFIG.horario}</span>
        </div>
      </footer>

      {/* LIGHTBOX DE INSPEÇÃO DE OBRA */}
      {lightboxProjeto && (
        <div
          onClick={() => setLightboxProjeto(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F3EFE8] text-[#171614] rounded-3xl max-w-3xl w-full overflow-hidden border border-[#DCD5C9] shadow-2xl"
          >
            <div className="relative h-72 sm:h-96 bg-[#171614]">
              <img
                src={lightboxProjeto.foto}
                alt={lightboxProjeto.titulo}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxProjeto(null)}
                aria-label="Fechar"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#171614]/80 text-white flex items-center justify-center cursor-pointer hover:bg-[#171614]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#8D6936]">
                  {lightboxProjeto.material} · {lightboxProjeto.medidaRef}
                </span>
                <h3 className="font-display text-3xl font-semibold mt-1">
                  {lightboxProjeto.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-[#57524A] mt-2 max-w-lg">
                  {lightboxProjeto.descricao}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  irParaOrcamento({
                    amb: lightboxProjeto.ambienteOrcamento,
                    mat: lightboxProjeto.material,
                    refProj: lightboxProjeto.titulo,
                  })
                }
                className="px-5 py-3 rounded-full bg-[#171614] hover:bg-[#9C763E] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                Orçar projeto similar
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
