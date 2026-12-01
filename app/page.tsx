"use client";

import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BriefcaseBusiness,
  CalendarClock, ChevronDown, CircleHelp, CreditCard, LayoutDashboard,
  LifeBuoy, Menu, MessageSquareText, Plus, Search, Settings, Users,
  Wallet, Globe, X, Sparkles
} from "lucide-react";

const nav = [
  { label: "Visão geral", icon: LayoutDashboard },
  { label: "Leads e clientes", icon: Users },
  { label: "Conversas", icon: MessageSquareText },
  { label: "Projetos", icon: BriefcaseBusiness },
  { label: "Financeiro", icon: Wallet },
  { label: "Renovações", icon: CalendarClock }
];

const leads = [
  { name: "Studio Bella", type: "Beleza", status: "Novo contato", color: "violet" },
  { name: "Auto Center Avenida", type: "Automotivo", status: "Em negociação", color: "amber" },
  { name: "PL Grifes", type: "Moda", status: "Projeto em andamento", color: "green" }
];

export default function Home() {
  const [active, setActive] = useState("Visão geral");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div>
            <div className="text-xl font-black tracking-[0.18em]">NEXORA</div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Control center</div>
          </div>
          <button className="rounded-lg p-2 text-slate-500 lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X size={18}/></button>
        </div>
        <div className="px-4 pt-6">
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</div>
          <nav className="space-y-1">
            {nav.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => { setActive(label); setMenuOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${active === label ? "bg-brand-soft text-brand" : "text-slate-500 hover:bg-slate-50 hover:text-ink"}`}>
                <Icon size={18}/>{label}
                {label === "Conversas" && <span className="ml-auto rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-700">3</span>}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto space-y-1 border-t border-slate-100 p-4">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50"><Settings size={18}/> Configurações</button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50"><CircleHelp size={18}/> Ajuda e suporte</button>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">NX</div>
            <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">Administrador</div><div className="text-xs text-slate-400">Nexora</div></div>
            <ChevronDown size={16} className="text-slate-400"/>
          </div>
        </div>
      </aside>

      {menuOpen && <button aria-label="Fechar menu" className="fixed inset-0 z-20 bg-slate-950/30 lg:hidden" onClick={() => setMenuOpen(false)}/>}

      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Abrir menu"><Menu size={20}/></button>
            <div><div className="text-sm font-semibold text-slate-400">{active}</div><div className="text-xs text-slate-400">Segunda-feira, 30 de novembro</div></div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-400 sm:flex"><Search size={15}/> Buscar no painel <span className="ml-5 rounded border bg-white px-1.5 py-0.5">⌘ K</span></div>
            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50" aria-label="Notificações"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500"/></button>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-brand text-xs font-bold text-white sm:flex">NX</div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-5 md:p-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><div className="mb-2 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"><Sparkles size={13}/> Central de operações</div><h1 className="text-2xl font-bold tracking-tight md:text-3xl">Bom dia! 👋</h1><p className="mt-1 text-sm text-slate-500">Aqui está o resumo da operação da Nexora.</p></div>
            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-indigo-700"><Plus size={17}/> Novo lead</button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Faturamento do mês", value: "R$ 0,00", note: "Nenhuma venda registrada", icon: Wallet, trend: "—" },
              { label: "Leads no funil", value: "0", note: "Oportunidades cadastradas", icon: Users, trend: "—" },
              { label: "Sites em produção", value: "0", note: "Projetos em andamento", icon: Globe, trend: "—" },
              { label: "Renovações próximas", value: "0", note: "Nos próximos 30 dias", icon: CalendarClock, trend: "—" }
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{item.label}</span><span className="rounded-xl bg-brand-soft p-2 text-brand"><item.icon size={18}/></span></div>
                <div className="mt-5 text-2xl font-bold tracking-tight">{item.value}</div>
                <div className="mt-1 text-xs text-slate-400">{item.note}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft md:p-6">
              <div className="flex items-center justify-between"><div><h2 className="font-bold">Visão comercial</h2><p className="mt-1 text-xs text-slate-400">Acompanhe as oportunidades da agência.</p></div><button className="text-xs font-semibold text-brand">Ver todos</button></div>
              <div className="mt-6 space-y-4">
                {leads.map((lead) => <div key={lead.name} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-600">{lead.name.split(" ").map(x => x[0]).slice(0,2).join("")}</div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{lead.name}</div><div className="text-xs text-slate-400">{lead.type}</div></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${lead.color === "violet" ? "bg-violet-50 text-violet-700" : lead.color === "amber" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{lead.status}</span></div>)}
              </div>
              <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">Os registros acima são exemplos visuais. Os dados reais serão conectados ao banco de dados na próxima etapa.</div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft md:p-6">
              <div className="flex items-center justify-between"><div><h2 className="font-bold">Meta de vendas</h2><p className="mt-1 text-xs text-slate-400">Objetivo inicial da Nexora</p></div><Activity size={18} className="text-brand"/></div>
              <div className="mt-7"><div className="flex items-end justify-between"><span className="text-3xl font-bold">0 <span className="text-base font-medium text-slate-400">/ 10 sites</span></span><span className="text-sm font-semibold text-brand">0%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-0 rounded-full bg-brand"/></div><div className="mt-3 flex justify-between text-xs text-slate-400"><span>R$ 0 faturados</span><span>Meta: R$ 2.970</span></div></div>
              <div className="mt-8 rounded-xl bg-brand-soft p-4"><div className="flex items-center gap-2 text-sm font-semibold text-brand"><CreditCard size={16}/> Oferta principal</div><div className="mt-2 text-2xl font-bold text-ink">R$ 297,00</div><p className="mt-1 text-xs leading-5 text-slate-600">Site profissional com domínio e hospedagem incluídos por 1 ano.</p></div>
              <div className="mt-5 flex items-center gap-2 text-xs text-slate-400"><LifeBuoy size={14}/> Você aprova propostas e fechamentos.</div>
            </section>
          </div>
          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row"><span>© 2026 Nexora. Todos os direitos reservados.</span><span>Construído para organizar e escalar.</span></footer>
        </div>
      </main>
    </div>
  );
}
