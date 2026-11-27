"use client";

import { useState } from "react";
import {
  Bell, CalendarDays, ChevronDown, ChevronRight, CircleUserRound,
  LayoutDashboard, MapPin, Menu, Plus, Settings, ShieldCheck,
  Users, X, Clock3, Trophy, Check
} from "lucide-react";

const attendance = [
  { name: "Max Müller", initials: "MM", status: "dabei", color: "bg-emerald-100 text-emerald-800" },
  { name: "Leon Weber", initials: "LW", status: "dabei", color: "bg-emerald-100 text-emerald-800" },
  { name: "Paul Klein", initials: "PK", status: "unsicher", color: "bg-amber-100 text-amber-800" },
  { name: "Ben Fischer", initials: "BF", status: "abwesend", color: "bg-red-100 text-red-800" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [response, setResponse] = useState("dabei");

  return (
    <main className="min-h-screen lg:flex">
      {menuOpen && <button aria-label="Menü schließen" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/20 lg:hidden" />}
      <aside className={`fixed lg:static z-50 inset-y-0 left-0 w-[268px] bg-[#17221d] text-white transition-transform ${menuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between px-2 py-2">
            <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff36b] text-xl font-black text-[#17221d]">S</div><span className="text-xl font-bold">Spielclub</span></div>
            <button onClick={() => setMenuOpen(false)} className="lg:hidden" aria-label="Menü schließen"><X size={20}/></button>
          </div>
          <div className="mt-7"><p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Mein Verein</p>
            <button onClick={() => setTeamOpen(!teamOpen)} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-white/5"><div className="grid h-9 w-9 place-items-center rounded-lg bg-[#315846]"><Trophy size={18}/></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">SV Grünstadt</p><p className="text-xs text-white/50">C-Junioren</p></div><ChevronDown size={16} className="text-white/50"/></button>
          </div>
          <nav className="mt-6 space-y-1">
            {[['Übersicht', LayoutDashboard, true], ['Mannschaft', Users, false], ['Termine', CalendarDays, false], ['Einstellungen', Settings, false]].map(([label, Icon, active]: any) => <button key={label} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm ${active ? "bg-white text-[#17221d] font-bold" : "text-white/70 hover:bg-white/5 hover:text-white"}`}><Icon size={19}/>{label}</button>)}
          </nav>
          <div className="mt-auto rounded-2xl border border-white/10 p-4"><div className="mb-3 flex items-center gap-2 text-sm font-semibold"><ShieldCheck size={17} className="text-[#dff36b]"/> Vereinsstatus</div><div className="mb-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-3/4 rounded-full bg-[#dff36b]"/></div><p className="text-xs text-white/50">18 von 24 Spielern aktiv</p></div>
        </div>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#dde1d8] bg-[#f4f5ef]/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 lg:hidden" aria-label="Menü öffnen"><Menu size={22}/></button><div><p className="text-xs text-[#778078]">Donnerstag, 27. November</p><h1 className="text-xl font-bold tracking-tight md:text-2xl">Guten Morgen, Jonas</h1></div></div>
          <div className="flex items-center gap-2"><button className="relative grid h-10 w-10 place-items-center rounded-full border border-[#dde1d8] bg-white" aria-label="Benachrichtigungen"><Bell size={18}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#ef7a5b]"/></button><button className="grid h-10 w-10 place-items-center rounded-full bg-[#d7e5dc]" aria-label="Profil"><CircleUserRound size={21}/></button></div>
        </header>

        <div className="mx-auto max-w-[1180px] p-5 md:p-8">
          <div className="mb-6 flex items-end justify-between"><div><p className="text-sm font-semibold text-[#146b4a]">C-Junioren</p><h2 className="mt-1 text-2xl font-bold md:text-3xl">Übersicht</h2></div><button className="flex h-11 items-center gap-2 rounded-xl bg-[#146b4a] px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(20,107,74,.18)]"><Plus size={18}/><span className="hidden sm:inline">Termin erstellen</span></button></div>

          <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
            <div className="space-y-5">
              <section className="overflow-hidden rounded-[24px] bg-[#146b4a] text-white shadow-[0_16px_40px_rgba(30,67,51,.10)]">
                <div className="flex flex-col sm:flex-row"><div className="flex-1 p-6 md:p-7"><div className="mb-8 flex items-center justify-between"><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold">Nächstes Training</span><span className="text-xs text-white/65">Heute · 18:30</span></div><h3 className="text-2xl font-bold md:text-[28px]">Technik & Aufwärmen</h3><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75"><span className="flex items-center gap-2"><MapPin size={16}/> Sportplatz Nord</span><span className="flex items-center gap-2"><Clock3 size={16}/> 18:30 – 20:00 Uhr</span></div></div><div className="m-3 flex min-w-[230px] flex-col justify-between rounded-[18px] bg-white p-5 text-[#17221d] sm:m-4"><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#778078]">Deine Rückmeldung</p><div className="mt-4 grid grid-cols-3 gap-2">{[['dabei','Dabei'],['unsicher','Unsicher'],['abwesend','Fehlt']].map(([key,label]) => <button key={key} onClick={() => setResponse(key)} className={`rounded-lg border py-2.5 text-xs font-bold ${response === key ? (key === 'dabei' ? 'border-[#146b4a] bg-[#e7f2ec] text-[#146b4a]' : 'border-[#17221d] bg-[#edf0e9]') : 'border-[#e3e6df]'}`}>{label}</button>)}</div><button className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#17221d] py-3 text-sm font-bold text-white">Rückmeldung senden <ChevronRight size={16}/></button></div></div>
              </section>

              <section className="rounded-[24px] border border-[#e1e4dc] bg-white p-5 md:p-6"><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#90988f]">Diese Woche</p><h3 className="mt-1 text-lg font-bold">Termine</h3></div><button className="text-sm font-bold text-[#146b4a]">Alle anzeigen</button></div><div className="grid gap-3 md:grid-cols-2"><div className="rounded-2xl bg-[#f5f6f1] p-4"><div className="mb-4 flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-center shadow-sm"><b className="text-lg">28</b><small className="-mt-1 block text-[9px] uppercase">Nov</small></span><span className="rounded-full bg-[#fff0da] px-2.5 py-1 text-[11px] font-bold text-[#9a6424]">Spiel</span></div><p className="font-bold">SV Grünstadt vs. FC Rheinau</p><p className="mt-2 text-sm text-[#778078]">15:00 · Waldstadion</p></div><div className="rounded-2xl bg-[#f5f6f1] p-4"><div className="mb-4 flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-center shadow-sm"><b className="text-lg">01</b><small className="-mt-1 block text-[9px] uppercase">Dez</small></span><span className="rounded-full bg-[#dff0e5] px-2.5 py-1 text-[11px] font-bold text-[#146b4a]">Training</span></div><p className="font-bold">Taktik & Spielformen</p><p className="mt-2 text-sm text-[#778078]">18:30 · Sportplatz Nord</p></div></div></section>
            </div>

            <aside className="space-y-5"><section className="rounded-[24px] border border-[#e1e4dc] bg-white p-5"><div className="mb-5 flex items-center justify-between"><h3 className="font-bold">Anwesenheit</h3><span className="rounded-full bg-[#dff36b] px-2.5 py-1 text-xs font-black">18 dabei</span></div><div className="space-y-3">{attendance.map((player) => <div key={player.name} className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#edf0e9] text-xs font-bold">{player.initials}</div><p className="flex-1 text-sm font-semibold">{player.name}</p><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${player.color}`}>{player.status}</span></div>)}</div><button className="mt-5 w-full rounded-xl border border-[#dde1d8] py-3 text-sm font-bold">Alle Rückmeldungen</button></section><section className="rounded-[24px] bg-[#e9eddf] p-5"><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#778078]">Teamstimmung</p><div className="mt-3 flex items-end justify-between"><div><p className="text-3xl font-black">82%</p><p className="mt-1 text-sm text-[#667067]">Durchschnittliche Quote</p></div><div className="grid h-12 w-12 place-items-center rounded-full bg-[#dff36b]"><Check size={22}/></div></div></section></aside>
          </div>
        </div>
      </section>
    </main>
  );
}
