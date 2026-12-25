import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStudySummary } from '../src/integration/studySummary';
import { parseSummary, summaryStats, summaryFingerprint, trustedBridgeMessage, GENERAL_ORIGIN } from '../src/integration/studyBridgeProtocol';
import { freshStudyDays,recalcStudyDay } from '../src/services/studyCycleService';
const id='cycle-2026-12-25T12:00:00.000Z-2';
test('summary excludes private answers, audio, application and archived data',()=>{
 const days=freshStudyDays();days[0].answers.ideiaPrincipal='PRIVATE_ANSWER';days[0].communicationExercise!.initialAudioRef='PRIVATE_AUDIO';days[0].practicalApplication='PRIVATE_ACTION';
 const s=buildStudySummary(id,2,1,days);assert.equal(s.days.length,7);assert.ok(!JSON.stringify(s).includes('PRIVATE_'));assert.equal(summaryStats(s,'2026-12-25').completed,0);
});
test('rejects invalid data and strips unknown extra fields; canonical fingerprint deduplicates',async()=>{
 const s=buildStudySummary(id,2,1,freshStudyDays());const modified={...s,secret:'SECRET',days:s.days.map(x=>({...x,personal:'SECRET'}))};
 assert.deepEqual(parseSummary(modified),s);assert.equal(await summaryFingerprint(parseSummary(modified)),await summaryFingerprint(s));
 assert.throws(()=>parseSummary({...s,days:[s.days[0],s.days[0]]}));assert.throws(()=>parseSummary({...s,cycleId:'../../bad'}));
});
test('origin, source and nonce are all required',()=>{
 const source={},nonce='session';const e={origin:GENERAL_ORIGIN,source,data:{session:nonce}};
 assert.equal(trustedBridgeMessage(e,GENERAL_ORIGIN,source,nonce),true);
 assert.equal(trustedBridgeMessage({...e,origin:'https://other.invalid'},GENERAL_ORIGIN,source,nonce),false);
 assert.equal(trustedBridgeMessage({...e,source:{}},GENERAL_ORIGIN,source,nonce),false);
 assert.equal(trustedBridgeMessage({...e,data:{session:'other'}},GENERAL_ORIGIN,source,nonce),false);
});
test('new review schedules add day 14 and completion date without modifying existing dates',()=>{
 const day=freshStudyDays()[0];const r=recalcStudyDay({...day,activeRecallExercises:day.activeRecallExercises!.map(q=>({...q,userAnswer:'answer',result:'acertou'})),dayFlashcards:day.dayFlashcards!.map(x=>({...x,rating:'facil'}))});
 assert.equal(r.reviewStatus,'completed');assert.ok(r.blockCompletedOn?.review);assert.equal(r.scheduledReviews?.length,5);assert.ok(r.scheduledReviews?.some(x=>x.intervalName==='14_dias'&&x.dueDate));
 const original=r.scheduledReviews?.map(x=>x.dueDate);assert.deepEqual(recalcStudyDay(r).scheduledReviews?.map(x=>x.dueDate),original);
});
