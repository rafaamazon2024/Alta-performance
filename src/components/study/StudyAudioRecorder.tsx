import React,{useEffect,useRef,useState} from 'react';
import { Mic, Square, Download } from 'lucide-react';
import { loadRecording, saveRecording } from '../../services/studyAudioService';
export function StudyAudioRecorder({label,recordingId,existingRef,onSaved}:{label:string;recordingId:string;existingRef?:string;onSaved:(ref:string)=>void}){
 const [url,setUrl]=useState(''),[recording,setRecording]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const onSavedRef=useRef(onSaved);onSavedRef.current=onSaved;
 const recorder=useRef<MediaRecorder|null>(null),stream=useRef<MediaStream|null>(null),alive=useRef(true);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;if(recorder.current?.state==='recording')recorder.current.stop();stream.current?.getTracks().forEach(t=>t.stop())}},[]);
 useEffect(()=>{let canceled=false,objectUrl='';setUrl('');if(existingRef)loadRecording(existingRef).then(blob=>{if(blob&&!canceled){objectUrl=URL.createObjectURL(blob);setUrl(objectUrl)}}).catch(()=>setError('Não foi possível carregar a gravação local.'));return()=>{canceled=true;if(objectUrl)URL.revokeObjectURL(objectUrl)}},[existingRef]);
 const start=async()=>{setBusy(true);setError('');try{
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('Gravação indisponível neste navegador.');
  const media=await navigator.mediaDevices.getUserMedia({audio:true});stream.current=media;if(!alive.current){media.getTracks().forEach(t=>t.stop());return;}
  const rec=new MediaRecorder(media);recorder.current=rec;const chunks:Blob[]=[];
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=async()=>{media.getTracks().forEach(t=>t.stop());if(!alive.current)return;setRecording(false);setBusy(true);try{const blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});if(!blob.size)throw new Error('Áudio vazio.');const id=recordingId+':'+Date.now();await saveRecording(id,blob);if(alive.current)onSavedRef.current(id);}catch(e){setError('Falha ao salvar o áudio. Tente novamente.')}finally{setBusy(false)}};
  rec.start();setRecording(true);
 }catch(e){setError(e instanceof Error?e.message:'Não foi possível gravar');stream.current?.getTracks().forEach(t=>t.stop())}finally{setBusy(false)}};
 return <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-3"><p className="font-bold text-sm">{label}</p>
 {url&&<><audio controls src={url} className="w-full"/><a href={url} download={recordingId.replace(/[^a-z0-9_-]/gi,'-')+'.webm'} className="text-orange-600 text-xs flex items-center gap-1"><Download size={14}/> Exportar áudio</a></>}
 <button disabled={busy} onClick={()=>recording?recorder.current?.stop():start()} className="rounded-lg bg-slate-900 dark:bg-slate-700 text-white font-bold text-xs px-3 py-2 flex gap-2 items-center disabled:opacity-50">{recording?<Square size={15}/>:<Mic size={15}/>} {recording?'Parar e salvar':busy?'Aguarde…':existingRef?'Gravar nova tentativa':'Gravar tentativa'}</button>
 <p className="text-xs text-slate-500">Gravações salvas neste navegador, sem envio à IA.</p>{error&&<p role="alert" className="text-red-600 text-xs">{error}</p>}</div>
}
