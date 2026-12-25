import React,{useEffect,useState} from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
type TimerState={remaining:number;endAt:number|null};
const total=40*60;
export const FocusTimer:React.FC<{storageId:string}>=({storageId})=>{
 const key='alta-performance-focus:'+storageId;
 const [state,setState]=useState<TimerState>(()=>{try{const raw=localStorage.getItem(key);if(raw)return JSON.parse(raw);}catch{}return {remaining:total,endAt:null}});
 const [now,setNow]=useState(Date.now());
 const seconds=state.endAt===null?state.remaining:Math.max(0,Math.ceil((state.endAt-now)/1000));
 useEffect(()=>{const id=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}},[key,state]);
 useEffect(()=>{if(seconds===0&&state.endAt!==null)setState({remaining:0,endAt:null})},[seconds,state.endAt]);
 return <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center gap-4">
 <div className="flex items-center gap-3"><div className="p-3 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-600"><Timer size={22}/></div><div><p className="text-xs font-semibold text-slate-500">Cronômetro de foco • 40 min</p><p className="font-mono font-black text-2xl tabular-nums">{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</p></div></div>
 <div className="flex-1 min-w-20 h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-2 bg-orange-500 rounded-full" style={{width:((total-seconds)/total*100)+'%'}}/></div>
 <button disabled={seconds===0} className="rounded-xl px-3 py-2 text-sm font-bold bg-orange-500 text-white disabled:opacity-40 flex items-center gap-1" onClick={()=>state.endAt?setState({remaining:seconds,endAt:null}):(setNow(Date.now()),setState({remaining:seconds,endAt:Date.now()+seconds*1000}))}>{state.endAt?<><Pause size={15}/> Pausar</>:<><Play size={15}/> Iniciar</>}</button>
 <button aria-label="Reiniciar cronômetro" className="p-2 text-slate-500" onClick={()=>setState({remaining:total,endAt:null})}><RotateCcw size={19}/></button>
 {seconds===0&&<p className="w-full text-sm text-emerald-600">Bloco de foco finalizado. Registre os exercícios para concluir o estudo.</p>}
 </section>
}
