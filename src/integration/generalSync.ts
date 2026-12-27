import { GENERAL_ORIGIN, summaryFingerprint, type StudySummary } from './studyBridgeProtocol';

// Chave entregue pelo General na primeira abertura. Só permite gravar resumos de estudo.
const KEY='gv_study_link',LAST='gv_study_last_sent';
const read=(k:string)=>{try{return localStorage.getItem(k)||''}catch{return ''}};
const write=(k:string,v:string)=>{try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch{/* sem armazenamento */}};
export const validKey=(x:unknown):x is string=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
export const linkKey=()=>{const k=read(KEY);return validKey(k)?k:''};
export const saveLinkKey=(k:string)=>write(KEY,k);

/** Envia o resumo direto ao General. "skipped" = sem chave ou nada mudou desde o último envio deste aparelho. */
export async function sendDirect(summary:StudySummary,force=false):Promise<'skipped'|'saved'|'unlinked'|'error'>{
  const key=linkKey();if(!key)return 'skipped';
  const fingerprint=await summaryFingerprint(summary);
  if(!force&&read(LAST)===fingerprint)return 'skipped';
  try{
    const res=await fetch(GENERAL_ORIGIN+'/api/study-sync',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(summary)});
    if(res.status===401){saveLinkKey('');write(LAST,'');return 'unlinked'}
    if(!res.ok)return 'error';
    write(LAST,fingerprint);return 'saved';
  }catch{return 'error'}
}
