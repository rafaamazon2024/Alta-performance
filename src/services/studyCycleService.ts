import type { StudyDayItem, StudyFormFields, BlockStatus } from '../types';
import { getInitialStudyDays } from './studyHistoryService';

export const ACTIVE_CYCLE_KEY = 'alta-performance-active-cycle-v2';
export const APP_DATA_V2_KEY = 'alta-performance-app-data-v2';
export const ARCHIVE_PREFIX = 'alta-performance-archive-v2:';
export interface StudyCycle { id: string; number: number; startedAt: string; days: StudyDayItem[] }
export interface CycleArchive { id: string; label: string; archivedAt: string; cycle?: StudyCycle; legacy?: Record<string,string> }
export type StorageLike = Pick<Storage,'getItem'|'setItem'|'key'|'length'>;
const blank = (value?: string) => Boolean(value?.trim());
export const emptyAnswers = (): StudyFormFields => ({
  necessidadeConcreta:'', horarioAmbiente:'', dificuldadesLeitura:'', formaRegistro:'',
  formaExplicacao:'', ideiaPrincipal:'', motivoImportancia:'', acao24Horas:'', acaoSeteDias:'',
  evidenciaExecucao:'', decisaoEscolhida:'', ferramentasDisponiveis:'', comportamentoDiario:''
});
export function datePlus(date: Date, days: number) {
  const d = new Date(date); d.setDate(d.getDate()+days);
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}
export function currentDayNumber(days: StudyDayItem[]) {
  return days.find(d=>d.overallStatus!=='completed')?.dayNumber ?? days[days.length-1]?.dayNumber ?? 1;
}
export function freshStudyDays(): StudyDayItem[] {
  // Only the seven pedagogical lessons already authored in the original app.
  // Later days are added from the actual book, never generic placeholders.
  return getInitialStudyDays().slice(0,7).map(d=>({
    ...d, date:undefined, blockCompletedOn:undefined, isCurrentDay:d.dayNumber===1,
    readingStatus:'pending', communicationStatus:'pending', reviewStatus:'pending',
    overallStatus:d.dayNumber===1?'in_progress':'pending', answers:emptyAnswers(),
    practicalApplication:'', difficulties:'', nextAction:'Ler o trecho e registrar a compreensão.',
    content:{...d.content,accessed:false},
    comprehensionExercises:d.comprehensionExercises?.map(e=>({...e,userAnswer:'',status:'nao_iniciado',feedback:undefined,answeredAt:undefined})),
    practicalApplications:d.practicalApplications?.map(a=>({...a,realSituation:'',action24h:'',action7d:'',registeredEvidence:'',status:'pending'})),
    communicationExercise:d.communicationExercise?{...d.communicationExercise,initialAttempt:'',initialAudioRef:undefined,selfEvaluation:'',strongPoint:'',pointToCorrect:'',finalAttempt:'',finalAudioRef:undefined,status:'pending'}:undefined,
    activeRecallExercises:d.activeRecallExercises?.map(r=>({...r,userAnswer:'',result:'nao_respondido',feedback:undefined})),
    dayFlashcards:d.dayFlashcards?.map(f=>({...f,rating:'nao_revisado',lastReviewed:undefined,nextReview:undefined,correctCount:0,errorCount:0})),
    scheduledReviews:d.scheduledReviews?.map(r=>({...r,dueDate:'',status:'pending',completedDate:undefined,result:undefined,perceivedRetention:'Pendente'})),
    reflectionQuestions:d.reflectionQuestions?.map(q=>({...q,answer:''})),
    exercises:d.exercises?.map(e=>({...e,userInput:''})),appIdeas:[]
  }));
}
function newCycle(number: number): StudyCycle {
  const now=new Date().toISOString();
  return {id:'cycle-'+now+'-'+number,number,startedAt:now,days:freshStudyDays()};
}
function verifiedWrite(storage:StorageLike,key:string,value:unknown) {
  const raw=JSON.stringify(value);
  storage.setItem(key,raw);
  if(storage.getItem(key)!==raw) throw new Error('Não foi possível verificar a gravação do histórico.');
}
export function archiveLegacy(storage:StorageLike) {
  const key=ARCHIVE_PREFIX+'legacy';
  if(storage.getItem(key)!==null) { JSON.parse(storage.getItem(key)!); return; }
  const legacy:Record<string,string>={};
  for(let i=0;i<storage.length;i++){
    const k=storage.key(i);
    if(k && /^alta[-_ ]?performance/i.test(k) && !k.startsWith(ARCHIVE_PREFIX) && k!==ACTIVE_CYCLE_KEY && k!==APP_DATA_V2_KEY){
      const value=storage.getItem(k); if(value!==null) legacy[k]=value;
    }
  }
  verifiedWrite(storage,key,{id:'legacy',label:'Ciclo anterior • dados originais do navegador',archivedAt:new Date().toISOString(),legacy} satisfies CycleArchive);
}
export function openStudyCycle(storage:StorageLike): StudyCycle {
  const existing=storage.getItem(ACTIVE_CYCLE_KEY);
  if(existing!==null){
    const parsed=JSON.parse(existing) as StudyCycle;
    if(!parsed.id || !Array.isArray(parsed.days) || !parsed.days.length) throw new Error('Registro ativo inválido; exporte o backup antes de continuar.');
    return parsed;
  }
  // Transaction order: verify the immutable original snapshot before creating the new cycle.
  archiveLegacy(storage);
  const cycle=newCycle(2);
  verifiedWrite(storage,ACTIVE_CYCLE_KEY,cycle);
  return cycle;
}
export function persistStudyCycle(storage:StorageLike,cycle:StudyCycle) {
  verifiedWrite(storage,ACTIVE_CYCLE_KEY,cycle);
}
export function restartStudyCycle(storage:StorageLike,old:StudyCycle) {
  const archive:CycleArchive={id:old.id,label:'Ciclo '+old.number,archivedAt:new Date().toISOString(),cycle:old};
  const key=ARCHIVE_PREFIX+old.id;
  if(storage.getItem(key)===null) verifiedWrite(storage,key,archive);
  else if(JSON.stringify(JSON.parse(storage.getItem(key)!).cycle)!==JSON.stringify(old)) throw new Error('O arquivo anterior não corresponde ao ciclo atual; reinício interrompido.');
  const next=newCycle(old.number+1);
  persistStudyCycle(storage,next);
  return next;
}
export function listStudyArchives(storage:StorageLike): CycleArchive[] {
  const result:CycleArchive[]=[];
  for(let i=0;i<storage.length;i++){
    const k=storage.key(i);
    if(k?.startsWith(ARCHIVE_PREFIX)){
      const raw=storage.getItem(k);
      if(raw) try{result.push(JSON.parse(raw));}catch{/* keep raw data intact */}
    }
  }
  return result.sort((a,b)=>b.archivedAt.localeCompare(a.archivedAt));
}
export function recalcStudyDay(day:StudyDayItem):StudyDayItem {
  const comp=day.comprehensionExercises??[], apps=day.practicalApplications??[], comm=day.communicationExercise;
  const recall=day.activeRecallExercises??[], flash=day.dayFlashcards??[];
  const reading=!!day.content?.accessed && comp.length>0 && comp.every(q=>blank(q.userAnswer)) && apps.some(a=>blank(a.action24h)&&blank(a.registeredEvidence));
  const communication=!!comm && (blank(comm.initialAttempt)||blank(comm.initialAudioRef)) && blank(comm.selfEvaluation)&&blank(comm.pointToCorrect)&&(blank(comm.finalAttempt)||blank(comm.finalAudioRef));
  const review=recall.length>0 && recall.every(r=>blank(r.userAnswer)&&r.result!=='nao_respondido') && flash.length>0 && flash.every(f=>f.rating!=='nao_revisado');
  const started=!!day.date || !!day.content?.accessed || comp.some(q=>blank(q.userAnswer)) || !!comm && (blank(comm.initialAttempt)||blank(comm.finalAttempt)) || recall.some(q=>blank(q.userAnswer)) || flash.some(f=>f.rating!=='nao_revisado') || apps.some(a=>blank(a.action24h));
  const state=(done:boolean,progress:boolean):BlockStatus=>done?'completed':progress?'in_progress':'pending';
  let scheduled=day.scheduledReviews;
  // Extend future reviews only when the review block is newly completed; do not change existing due dates.
  if(review && day.reviewStatus!=='completed' && scheduled && !scheduled.some(r=>r.intervalName==='14_dias')){
    scheduled=[...scheduled,{id:day.id+'-14-dias',intervalName:'14_dias' as const,intervalLabel:'14 dias',dueDate:'',status:'pending' as const,perceivedRetention:'Pendente' as const}].sort((a,b)=>parseInt(a.intervalName)-parseInt(b.intervalName));
  }
  const date=day.date || (started?datePlus(new Date(),0):undefined);
  if(review && scheduled?.some(r=>!r.dueDate)){
    const now=new Date();
    const intervals={ '1_dia':1,'3_dias':3,'7_dias':7,'14_dias':14,'30_dias':30 };
    scheduled=scheduled.map(r=>({...r,dueDate:r.dueDate||datePlus(now,intervals[r.intervalName])}));
  }
  const blockCompletedOn={...day.blockCompletedOn};
  for(const [key,done,old] of [['reading',reading,day.readingStatus],['communication',communication,day.communicationStatus],['review',review,day.reviewStatus]] as const){
    if(done && old!=='completed') blockCompletedOn[key]=datePlus(new Date(),0);
  }
  return {...day,date,blockCompletedOn,scheduledReviews:scheduled,
    readingStatus:state(reading,!!day.content?.accessed||comp.some(q=>blank(q.userAnswer))),
    communicationStatus:state(communication,!!comm&&(blank(comm.initialAttempt)||blank(comm.finalAttempt)||blank(comm.selfEvaluation))),
    reviewStatus:state(review,recall.some(r=>blank(r.userAnswer))||flash.some(f=>f.rating!=='nao_revisado')),
    overallStatus:reading&&communication&&review?'completed':started?'in_progress':'pending',
    nextAction:!reading?'Ler, responder aos exercícios e registrar uma aplicação.':!communication?'Realizar a explicação, autoavaliação e tentativa final.':!review?'Responder de memória e praticar os flashcards.':'Dia concluído. Acompanhar revisões futuras.'
  };
}
