import test from 'node:test';
import assert from 'node:assert/strict';
import {ACTIVE_CYCLE_KEY,ARCHIVE_PREFIX,openStudyCycle,restartStudyCycle,listStudyArchives,recalcStudyDay,currentDayNumber,persistStudyCycle} from '../src/services/studyCycleService';
class MemoryStorage {
 map=new Map<string,string>();failKey?:string;
 get length(){return this.map.size} key(i:number){return [...this.map.keys()][i]??null}
 getItem(k:string){return this.map.get(k)??null} setItem(k:string,v:string){if(this.failKey===k)throw new Error('quota');this.map.set(k,v)}
}
test('archive exact legacy snapshot before new empty cycle, with no legacy mutation',()=>{
 const storage=new MemoryStorage();const old=JSON.stringify([{dayNumber:5,answers:{ideiaPrincipal:'anotação antiga'}}]);
 storage.setItem('alta_performance_study_days_history',old);storage.setItem('alta-performance-ai-history','["antigo"]');
 const cycle=openStudyCycle(storage);assert.equal(cycle.number,2);assert.equal(currentDayNumber(cycle.days),1);assert.equal(cycle.days.length,7);
 assert.equal(storage.getItem('alta_performance_study_days_history'),old);
 assert.equal(listStudyArchives(storage)[0].legacy?.alta_performance_study_days_history,old);
 for(const day of cycle.days){assert.equal(Object.values(day.answers).every(v=>v===''),true);assert.equal(day.content?.accessed,false);assert.ok(day.comprehensionExercises?.every(x=>!x.userAnswer));assert.ok(day.dayFlashcards?.every(x=>x.rating==='nao_revisado'&&x.correctCount===0));assert.ok(day.scheduledReviews?.every(x=>x.dueDate===''));assert.equal(day.readingStatus,'pending');assert.equal(day.communicationStatus,'pending');assert.equal(day.reviewStatus,'pending');}
 cycle.days[0].answers.ideiaPrincipal='novo';persistStudyCycle(storage,cycle);
 assert.equal(openStudyCycle(storage).days[0].answers.ideiaPrincipal,'novo');assert.equal(listStudyArchives(storage).length,1);
 const next=restartStudyCycle(storage,cycle);assert.equal(next.number,3);assert.equal(next.days[0].answers.ideiaPrincipal,'');assert.equal(listStudyArchives(storage).find(a=>a.cycle)?.cycle?.days[0].answers.ideiaPrincipal,'novo');
});
test('archive write failure never starts or erases study cycle',()=>{const s=new MemoryStorage();s.setItem('alta-performance-estudo-dia-3','original');s.failKey=ARCHIVE_PREFIX+'legacy';assert.throws(()=>openStudyCycle(s));assert.equal(s.getItem(ACTIVE_CYCLE_KEY),null);assert.equal(s.getItem('alta-performance-estudo-dia-3'),'original')});
test('active cycle remains intact when archive for restart fails',()=>{const s=new MemoryStorage();const c=openStudyCycle(s);c.days[0].answers.ideiaPrincipal='não perder';persistStudyCycle(s,c);s.failKey=ARCHIVE_PREFIX+c.id;assert.throws(()=>restartStudyCycle(s,c));assert.equal(openStudyCycle(s).days[0].answers.ideiaPrincipal,'não perder')});
test('progress requires evidence; schedule becomes dated after recall and flashcards',()=>{
 const s=new MemoryStorage(),c=openStudyCycle(s),day=c.days[0];
 assert.notEqual(recalcStudyDay({...day,overallStatus:'completed'}).overallStatus,'completed');
 const ready=recalcStudyDay({...day,content:{...day.content,accessed:true},
 comprehensionExercises:day.comprehensionExercises!.map(q=>({...q,userAnswer:'resposta'})),practicalApplications:day.practicalApplications!.map(a=>({...a,action24h:'ação',registeredEvidence:'evidência'})),communicationExercise:{...day.communicationExercise!,initialAttempt:'fala',selfEvaluation:'avaliação',pointToCorrect:'melhoria',finalAttempt:'nova fala'},activeRecallExercises:day.activeRecallExercises!.map(r=>({...r,userAnswer:'resposta',result:'acertou'})),dayFlashcards:day.dayFlashcards!.map(f=>({...f,rating:'facil'}))});
 assert.equal(ready.overallStatus,'completed');assert.ok(ready.scheduledReviews?.every(r=>/^\d{4}-\d{2}-\d{2}$/.test(r.dueDate)));assert.equal(currentDayNumber([ready,...c.days.slice(1)]),2);
});
