import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  CATEGORIAS_PROJETOS,
  ETAPAS_PROCESSO,
  MARMORARIA_CONFIG,
  OPCOES_AMBIENTE,
  OPCOES_MATERIAL,
  PEDRAS_CATALOGO,
  PROJETOS_GALERIA,
} from './data/marmoraria'

function abrirWhatsapp(mensagem) {
  const numero = String(MARMORARIA_CONFIG.whatsapp).replace(/\D/g, '')
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) {
    window.location.href = url
  }
}

export default function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos')
  const [ambiente, setAmbiente] = useState(OPCOES_AMBIENTE[0])
  const [material, setMaterial] = useState(OPCOES_MATERIAL[0])
  const [referenciaProjeto, setReferenciaProjeto] = useState('')
  const [nome, setNome] = useState('')
  const [bairro, setBairro] = useState('')
  const [detalhes, setDetalhes] = useState('')

  const projetosFiltrados =
    categoriaAtiva === 'Todos'
      ? PROJETOS_GALERIA
      : PROJETOS_GALERIA.filter((p) => p.categoria === categoriaAtiva)

  const selecionarProjetoSimilar = (projeto) => {
    setAmbiente(projeto.ambienteOrcamento || OPCOES_AMBIENTE[0])
    setMaterial(projeto.material || OPCOES_MATERIAL[0])
    setReferenciaProjeto(projeto.titulo)
    const el = document.getElementById('orcamento')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleEnviarOrcamento = (e) => {
    e.preventDefault()
    if (!nome.trim()) return

    const linhas = [
      `Olá! Tudo bem?`,
      `Me chamo *${nome.trim()}* e gostaria de solicitar um orçamento com a *${MARMORARIA_CONFIG.nome}*:`,
      '',
      `• *Ambiente:* ${ambiente}`,
      `• *Pedra / Material:* ${material}`,
      referenciaProjeto ? `• *Referência vista no site:* ${referenciaProjeto}` : null,
      bairro.trim() ? `• *Bairro / Cidade:* ${bairro.trim()}` : null,
      detalhes.trim() ? `• *Medidas / Observações:* ${detalhes.trim()}` : null,
      '',
      `Pode me passar uma estimativa ou agendar a medição no local?`,
    ].filter((l) => l !== null)

    abrirWhatsapp(linhas.join('\n'))
  }

  return (
    <div className="min-h-screen bg-[#F6F4F0] text-[#16181B]">
      {/* TOPBAR */}
      <header className="sticky top-0 z-40 bg-[#141619]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="#topo" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#B8935A]/20 border border-[#B8935A]/60 flex items-center justify-center text-[#DFBE87] font-display font-bold text-lg">
              P
            </div>
            <div className="leading-tight">
              <span className="block font-display text-lg font-semibold tracking-wide">
                {MARMORARIA_CONFIG.nome}
              </span>
              <span className="block text-[9px] tracking-[0.22em] text-zinc-400 uppercase">
                {MARMORARIA_CONFIG.subtitulo}
              </span>
            </div>
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-xs uppercase tracking-[0.16em] text-zinc-300 font-medium">
            <a href="#projetos" className="hover:text-[#DFBE87] transition-colors">
              Projetos
            </a>
            <a href="#pedras" className="hover:text-[#DFBE87] transition-colors">
              Pedras
            </a>
            <a href="#processo" className="hover:text-[#DFBE87] transition-colors">
              Como Funciona
            </a>
          </nav>

          <a
            href="#orcamento"
            className="px-4 py-2 rounded-full bg-[#B8935A] hover:bg-[#a68149] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            Orçamento
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="topo" className="relative bg-[#141619] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${MARMORARIA_CONFIG.heroFoto})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141619] via-[#141619]/75 to-[#141619]/50" />

        <div className="relative max-w-5xl mx-auto px-5 pt-16 pb-16 sm:pt-24 sm:pb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#B8935A]/45 text-[#E5C996] text-[11px] font-semibold uppercase tracking-[0.2em] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Mármores · Granitos · Quartzo
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.06] tracking-tight text-white mb-5">
              {MARMORARIA_CONFIG.headline}
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl mb-8">
              {MARMORARIA_CONFIG.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#orcamento"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#B8935A] hover:bg-[#a68149] text-white font-bold text-sm transition-all shadow-lg shadow-black/30"
              >
                <MessageCircle className="w-4 h-4" />
                Pedir Orçamento Rápido
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#projetos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all"
              >
                Ver Projetos Executados
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-12 pt-8 border-t border-white/15 max-w-2xl">
            {MARMORARIA_CONFIG.metricas.map((m) => (
              <div key={m.rotulo}>
                <span className="block font-display text-2xl sm:text-3xl font-bold text-[#E5C996]">
                  {m.valor}
                </span>
                <span className="block text-[11px] sm:text-xs text-zinc-400 mt-0.5 leading-snug">
                  {m.rotulo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA DE PROJETOS */}
      <section id="projetos" className="max-w-5xl mx-auto px-5 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E7840]">
              Portfólio Sob Medida
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181B] mt-1">
              Projetos que valorizam o ambiente
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5A6068] max-w-sm">
            Toque em <strong>Quero similar</strong> em qualquer obra para já abrir o orçamento com o
            ambiente e a pedra selecionados.
          </p>
        </div>

        {/* Filtro de categorias */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-7">
          {CATEGORIAS_PROJETOS.map((cat) => {
            const ativo = categoriaAtiva === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaAtiva(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  ativo
                    ? 'bg-[#141619] text-white border-[#141619]'
                    : 'bg-white text-[#4A4F57] border-[#E3DDD3] hover:border-[#B8935A]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projetosFiltrados.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#E5DFD5] shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#EAE5DC]">
                <img
                  src={proj.foto}
                  alt={proj.titulo}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#141619]/80 backdrop-blur-xs text-[10px] font-semibold text-[#E5C996] uppercase tracking-wider">
                  {proj.categoria}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-semibold text-[#9E7840] uppercase tracking-wider">
                  {proj.acabamento}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#16181B] mt-1 leading-snug">
                  {proj.titulo}
                </h3>
                <p className="text-xs text-[#5A6068] leading-relaxed mt-2 flex-1">
                  {proj.descricao}
                </p>

                <div className="pt-4 mt-4 border-t border-[#EFEAE2] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#4A4F57] truncate">
                    {proj.material}
                  </span>
                  <button
                    type="button"
                    onClick={() => selecionarProjetoSimilar(proj)}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F6F4F0] hover:bg-[#B8935A] text-[#16181B] hover:text-white border border-[#DFD7CA] hover:border-[#B8935A] text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    Quero similar
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MATERIAIS / PEDRAS */}
      <section id="pedras" className="bg-white border-y border-[#E5DFD5] py-16">
        <div className="max-w-5xl mx-auto px-5">
          <div className="mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E7840]">
              Catálogo de Materiais
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181B] mt-1">
              Trabalhamos com as melhores chapas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PEDRAS_CATALOGO.map((pedra) => (
              <div
                key={pedra.nome}
                className="rounded-2xl border border-[#E5DFD5] bg-[#FAF9F6] p-4 flex flex-col gap-3"
              >
                <div
                  className="h-24 rounded-xl border border-black/10 shadow-inner"
                  style={{ background: pedra.amostraCor }}
                />
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#9E7840] bg-[#B8935A]/12 px-2 py-0.5 rounded-full">
                    {pedra.tag}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#16181B] mt-1.5">
                    {pedra.nome}
                  </h3>
                  <p className="text-xs text-[#5A6068] leading-relaxed mt-1">{pedra.resumo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO EM 3 PASSOS */}
      <section id="processo" className="max-w-5xl mx-auto px-5 py-16">
        <div className="mb-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E7840]">
            Sem dor de cabeça na obra
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#16181B] mt-1">
            Do orçamento à pedra instalada em 3 passos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ETAPAS_PROCESSO.map((etapa, idx) => {
            const Icone = idx === 0 ? Compass : idx === 1 ? Ruler : ShieldCheck
            return (
              <div
                key={etapa.num}
                className="bg-white rounded-2xl border border-[#E5DFD5] p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#141619] text-[#E5C996] flex items-center justify-center">
                    <Icone className="w-5 h-5" />
                  </div>
                  <span className="font-display text-3xl font-bold text-[#DDD5C7]">
                    {etapa.num}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#16181B]">
                  {etapa.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A6068] leading-relaxed">{etapa.texto}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* SIMULADOR / ORÇAMENTO RÁPIDO PARA WHATSAPP */}
      <section id="orcamento" className="bg-[#141619] text-white py-16">
        <div className="max-w-3xl mx-auto px-5">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5C996]">
              <Layers className="w-3.5 h-3.5" />
              Orçamento Guiado · Direto no WhatsApp
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold mt-2">
              Monte seu pedido em 30 segundos
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-lg mx-auto">
              Selecione o ambiente e a pedra desejada — sua mensagem já chega organizada no nosso
              WhatsApp para agilizarmos seu orçamento.
            </p>
          </div>

          <form
            onSubmit={handleEnviarOrcamento}
            className="bg-[#1C1F24] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6"
          >
            {referenciaProjeto && (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#B8935A]/15 border border-[#B8935A]/40 text-xs text-[#F2D9A9]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#E5C996]" />
                  <span>
                    Referência selecionada: <strong>{referenciaProjeto}</strong>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setReferenciaProjeto('')}
                  className="text-[11px] underline opacity-80 hover:opacity-100 cursor-pointer"
                >
                  Limpar
                </button>
              </div>
            )}

            {/* Passo 1: Ambiente */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5C996] mb-2.5">
                1. Qual ambiente você vai fazer?
              </label>
              <div className="flex flex-wrap gap-2">
                {OPCOES_AMBIENTE.map((op) => {
                  const sel = ambiente === op
                  return (
                    <button
                      key={op}
                      type="button"
                      onClick={() => setAmbiente(op)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        sel
                          ? 'bg-[#B8935A] text-white border-[#B8935A]'
                          : 'bg-[#141619] text-zinc-300 border-white/10 hover:border-[#B8935A]/60'
                      }`}
                    >
                      {op}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Passo 2: Material */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5C996] mb-2.5">
                2. Qual material você prefere?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {OPCOES_MATERIAL.map((op) => {
                  const sel = material === op
                  return (
                    <button
                      key={op}
                      type="button"
                      onClick={() => setMaterial(op)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                        sel
                          ? 'bg-[#B8935A] text-white border-[#B8935A]'
                          : 'bg-[#141619] text-zinc-300 border-white/10 hover:border-[#B8935A]/60'
                      }`}
                    >
                      {op}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Passo 3: Identificação (sem pedir telefone!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-200 mb-1.5">
                  3. Seu Nome *
                </label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Carlos Eduardo"
                  className="w-full px-4 py-3 rounded-xl bg-[#141619] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#B8935A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-200 mb-1.5">
                  Bairro / Cidade (opcional)
                </label>
                <input
                  type="text"
                  value={bairro}
                  onChange={(e) => setBairro(e.target.value)}
                  placeholder={`Ex: Catolé, ${MARMORARIA_CONFIG.cidade}`}
                  className="w-full px-4 py-3 rounded-xl bg-[#141619] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#B8935A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1.5">
                Medidas aproximadas ou observação (opcional)
              </label>
              <textarea
                rows={2}
                value={detalhes}
                onChange={(e) => setDetalhes(e.target.value)}
                placeholder="Ex: Bancada em L com 2,40m x 1,50m e espaço para cooktop..."
                className="w-full px-4 py-3 rounded-xl bg-[#141619] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#B8935A] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#B8935A] hover:bg-[#a68149] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-black/30"
            >
              <MessageCircle className="w-5 h-5" />
              Enviar Orçamento no WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#0F1114] text-zinc-400 py-8 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-zinc-300">
            <MapPin className="w-4 h-4 text-[#B8935A]" />
            <span>
              <strong>{MARMORARIA_CONFIG.nome}</strong> · {MARMORARIA_CONFIG.cidade}
            </span>
          </div>
          <span>{MARMORARIA_CONFIG.horario}</span>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE WHATSAPP */}
      <button
        type="button"
        onClick={() =>
          abrirWhatsapp(
            `Olá! Vi o site da ${MARMORARIA_CONFIG.nome} e gostaria de conversar sobre um orçamento.`
          )
        }
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xl flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  )
}
