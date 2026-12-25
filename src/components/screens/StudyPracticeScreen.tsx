import React from 'react';
import { useApp } from '../../context/AppContext';
import { FocusTimer } from '../study/FocusTimer';
import { CommunicationExerciseSection } from '../study/CommunicationExerciseSection';
import { ActiveRecallSection } from '../study/ActiveRecallSection';
import { FlashcardsSection } from '../study/FlashcardsSection';
import { ScheduledReviewsSection } from '../study/ScheduledReviewsSection';
import { StudyAudioRecorder } from '../study/StudyAudioRecorder';
import { datePlus } from '../../services/studyCycleService';
export const StudyPracticeScreen:React.FC<{mode:'communication'|'review'}>=({mode})=>{
 const {studyDays,selectedStudyDayNumber,currentStudyDayNumber,setSelectedStudyDayNumber,updateStudyDayItem,cycleId,cycleNumber,setActiveTab}=useApp();
 const day=studyDays.find(d=>d.dayNumber===selectedStudyDayNumber)||studyDays[0];
 const today=datePlus(new Date(),0);
 const due=studyDays.flatMap(d=>(d.scheduledReviews||[]).filter(r=>r.status==='pending'&&r.dueDate&&r.dueDate<=today).map(r=>({d,r})));
 const comm=day.communicationExercise;
 return <div className="space-y-5 pb-20">
 <header className="bg-slate-900 text-white rounded-3xl p-6"><p className="text-orange-400 text-xs font-bold">CICLO {cycleNumber} • DIA {day.dayNumber}</p><h2 className="text-2xl font-black mt-2">{mode==='communication'?'Laboratório de comunicação':'Memorização & revisão'}</h2><p className="mt-2 text-slate-300 text-sm">{day.title} — {day.pagesRange}</p>
 <div className="flex flex-wrap gap-2 mt-4"><button onClick={()=>setSelectedStudyDayNumber(currentStudyDayNumber)} className="bg-orange-500 px-3 py-2 rounded-lg text-xs font-bold">Voltar ao dia atual</button><button onClick={()=>setActiveTab('study')} className="bg-slate-700 px-3 py-2 rounded-lg text-xs font-bold">Caderno do dia</button></div></header>
 <FocusTimer key={cycleId+':'+day.dayNumber+':'+mode} storageId={cycleId+':'+day.dayNumber+':'+mode}/>
 {mode==='communication'?<>{comm&&<div className="grid md:grid-cols-2 gap-3" key={day.id+cycleId}>
 <StudyAudioRecorder label="Tentativa inicial" recordingId={cycleId+':'+day.dayNumber+':initial'} existingRef={comm.initialAudioRef} onSaved={ref=>updateStudyDayItem({...day,communicationExercise:{...comm,initialAudioRef:ref}})}/>
 <StudyAudioRecorder label="Tentativa final" recordingId={cycleId+':'+day.dayNumber+':final'} existingRef={comm.finalAudioRef} onSaved={ref=>updateStudyDayItem({...day,communicationExercise:{...comm,finalAudioRef:ref}})}/>
 </div>}<CommunicationExerciseSection day={day} onUpdateDay={updateStudyDayItem}/></>:<>
 <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4"><h3 className="font-bold">Revisões vencidas ou previstas para hoje ({due.length})</h3>{due.length?due.map(({d,r})=><button key={r.id} onClick={()=>setSelectedStudyDayNumber(d.dayNumber)} className="block text-orange-600 text-sm font-semibold py-2">Dia {d.dayNumber} • {r.intervalLabel} — {d.title}</button>):<p className="text-sm text-slate-500 mt-2">Nenhuma revisão programada para hoje.</p>}</section>
 <h3 className="font-bold">Recuperação ativa</h3><ActiveRecallSection day={day} onUpdateDay={updateStudyDayItem}/><h3 className="font-bold">Flashcards do dia</h3><FlashcardsSection key={day.id+cycleId} day={day} onUpdateDay={updateStudyDayItem}/><h3 className="font-bold">Calendário de revisões</h3><ScheduledReviewsSection day={day} onUpdateDay={updateStudyDayItem}/>
 </>}
 </div>
}
