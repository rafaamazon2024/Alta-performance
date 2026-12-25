import { parseSummary, type StudySummary, type StudyBlock, BLOCKS } from './studyBridgeProtocol';
import type { StudyDayItem } from '../types';

export function buildStudySummary(cycleId:string,cycleNumber:number,currentDay:number,days:StudyDayItem[]):StudySummary {
  return parseSummary({version:1,cycleId,cycleNumber,currentDay,book:days.find(d=>d.dayNumber===currentDay)?.bookTitle||days[0].bookTitle,
    days:days.map(d=>{
      const blocks={reading:d.readingStatus,communication:d.communicationStatus,review:d.reviewStatus};
      const completedOn:Partial<Record<StudyBlock,string>>={};
      for(const b of BLOCKS)if(blocks[b]==='completed'&&d.blockCompletedOn?.[b])completedOn[b]=d.blockCompletedOn[b];
      return {day:d.dayNumber,startPage:d.startPage,endPage:d.endPage,read:!!d.content?.accessed,blocks,completedOn,
        cardsReviewed:(d.dayFlashcards||[]).filter(f=>f.rating!=='nao_revisado').length,
        recallAnswered:(d.activeRecallExercises||[]).filter(r=>r.result!=='nao_respondido'&&!!r.userAnswer?.trim()).length,
        reviews:(d.scheduledReviews||[]).filter(r=>!!r.dueDate).map(r=>({due:r.dueDate,done:r.status==='completed'}))};
    })});
}
export function downloadSummary(summary:StudySummary){
  const url=URL.createObjectURL(new Blob([JSON.stringify(summary,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='alta-performance-resumo-ciclo-'+summary.cycleNumber+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
