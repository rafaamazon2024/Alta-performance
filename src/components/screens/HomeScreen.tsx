import React from 'react';
import { useApp } from '../../context/AppContext';
import { useGeneralBridge } from '../../integration/GeneralBridge';
import { GENERAL_ORIGIN } from '../../integration/studyBridgeProtocol';
import { datePlus } from '../../services/studyCycleService';
import { BookOpen, Mic, BrainCircuit, CheckCircle2, ArrowRight, Shield, Download, RefreshCw, Clock } from 'lucide-react';

export const HomeScreen:React.FC=()=>{
  const {studyDays,currentStudyDayNumber,cycleNumber,setSelectedStudyDayNumber,setActiveTab,cycleArchives}=useApp();
  const bridge=useGeneralBridge();
  const day=studyDays.find(d=>d.dayNumber===currentStudyDayNumber)!;
  const completed=studyDays.filter(d=>d.overallStatus==='completed').length;
  const due=studyDays.flatMap(d=>d.scheduledReviews||[]).filter(r=>r.status==='pending'&&r.dueDate&&r.dueDate<=datePlus(new Date(),0)).length;
  const blocks=[
    {mode:'study' as const,icon:BookOpen,title:'Leitura e aplicação',description:'Compreenda as páginas, responda e registre a aplicação.',status:day.readingStatus},
    {mode:'communication' as const,icon:Mic,title:'Comunicação e síntese',description:'Explique com suas palavras, grave e melhore a tentativa.',status:day.communicationStatus},
    {mode:'review' as const,icon:BrainCircuit,title:'Memorização e revisão',description:'Recupere sem consultar, pratique flashcards e revise.',status:day.reviewStatus}
  ];
  const go=(mode:'study'|'communication'|'review')=>{setSelectedStudyDayNumber(currentStudyDayNumber);setActiveTab(mode)};
  const label={standalone:'Não conectado',connecting:'Conectando',connected:'Conectado',saving:'Enviando resumo…',saved:'Salvo no General',error:'Envio não confirmado'}[bridge.state];
  return <div className="space-y-5 pb-12">
    <header className="rounded-3xl p-6 sm:p-8 bg-slate-900 text-white border border-slate-800">
      <p className="text-xs uppercase tracking-widest font-bold text-orange-400">Centro de treinamento intelectual · ciclo {cycleNumber}</p>
      <h2 className="text-3xl font-bold mt-3">{day.bookTitle}</h2>
      <p className="text-slate-300 mt-2">{day.author}</p>
      <div className="grid sm:grid-cols-3 gap-3 mt-6">
        <div className="rounded-2xl bg-slate-800 p-4"><span className="text-xs text-slate-300">Dia de estudo</span><p className="text-2xl font-bold">Dia {day.dayNumber}</p><p className="text-xs text-slate-300 mt-1">{day.pagesRange}</p></div>
        <div className="rounded-2xl bg-slate-800 p-4"><span className="text-xs text-slate-300">Ciclo preparado</span><p className="text-2xl font-bold">{completed}/{studyDays.length}</p><p className="text-xs text-slate-300 mt-1">dias concluídos</p></div>
        <div className="rounded-2xl bg-slate-800 p-4"><span className="text-xs text-slate-300">Revisões para hoje</span><p className="text-2xl font-bold">{due}</p><p className="text-xs text-slate-300 mt-1">inclui as vencidas</p></div>
      </div>
    </header>
    <section className="rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs uppercase font-bold tracking-wider text-orange-600">Missão de estudo</p><h3 className="text-xl font-bold mt-1">{day.title}</h3></div><span className="text-xs font-semibold text-slate-500 flex items-center gap-1"><Clock size={15}/> Siga os blocos da agenda do General</span></div>
      <p className="text-sm text-slate-500 mt-2">O dia do livro avança quando as três etapas foram concluídas, mesmo que você as execute em datas diferentes.</p>
      <div className="grid md:grid-cols-3 gap-3 mt-4">{blocks.map(b=>{const Icon=b.icon;return <div key={b.mode} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex flex-col gap-2"><div className="flex items-center justify-between"><Icon size={24} className="text-orange-500"/>{b.status==='completed'?<CheckCircle2 className="text-emerald-500" size={22}/>:<span className="text-xs text-slate-500">{b.status==='in_progress'?'Em andamento':'Pendente'}</span>}</div><h4 className="font-bold">{b.title}</h4><p className="text-sm text-slate-500 flex-1">{b.description}</p><button onClick={()=>go(b.mode)} className="mt-3 flex justify-between items-center text-sm font-bold rounded-lg bg-slate-900 dark:bg-slate-700 text-white p-3">Abrir etapa <ArrowRight size={16}/></button></div>})}</div>
    </section>
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold flex items-center gap-2"><Shield size={20} className="text-orange-500"/> General Valente · central de comando</h3><span className={'text-xs font-bold '+(bridge.state==='saved'?'text-emerald-600':'text-slate-500')}>{label}</span></div>
      <p className="text-sm text-slate-500">Inicie uma missão pelo General para enviar os indicadores automaticamente enquanto as duas abas estiverem abertas. Respostas, áudios e histórico antigo ficam no seu navegador.</p>
      <div className="flex flex-wrap gap-2">
        <a href={GENERAL_ORIGIN} className="px-4 py-2.5 rounded-xl bg-orange-500 font-bold text-sm text-white">Abrir central de comando</a>
        {['connected','saving','saved','error'].includes(bridge.state)&&<button disabled={!bridge.available||bridge.state==='saving'} onClick={bridge.send} className="px-3 py-2.5 border rounded-xl text-sm flex items-center gap-2 disabled:opacity-40"><RefreshCw size={16}/> Enviar resumo</button>}
        <button disabled={!bridge.available} onClick={bridge.download} className="px-3 py-2.5 border rounded-xl text-sm flex items-center gap-2 disabled:opacity-40"><Download size={16}/> Exportar resumo para o General</button>
      </div>
    </section>
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-bold">Histórico de estudo preservado</h3><p className="text-sm text-slate-500">{cycleArchives.length} arquivo(s) local(is) · acesso e exportação no caderno.</p></div><button onClick={()=>go('study')} className="text-sm font-bold text-orange-600">Abrir caderno e histórico →</button></section>
  </div>;
}
