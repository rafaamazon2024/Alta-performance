import React,{createContext,useContext,useEffect,useMemo,useRef,useState} from 'react';
import { useApp } from '../context/AppContext';
import { GENERAL_ORIGIN, STUDY_ORIGIN, validSession, isStudyMode, type StudyMode, summaryFingerprint, trustedBridgeMessage } from './studyBridgeProtocol';
import { buildStudySummary,downloadSummary } from './studySummary';
type State='standalone'|'connecting'|'connected'|'saving'|'saved'|'error';
const Ctx=createContext<{state:State;send:()=>void;download:()=>void;available:boolean}>({state:'standalone',send:()=>{},download:()=>{},available:false});
export const useGeneralBridge=()=>useContext(Ctx);
export const GeneralBridgeProvider:React.FC<{children:React.ReactNode}>=({children})=>{
  const {cycleId,cycleNumber,currentStudyDayNumber,studyDays,storageError,isAuthenticated,setActiveTab,setSelectedStudyDayNumber}=useApp();
  const [session]=useState(()=>{const q=new URLSearchParams(location.search);return location.origin===STUDY_ORIGIN&&q.get('from')==='general'&&validSession(q.get('session'))&&window.opener?q.get('session'):null});
  const [state,setState]=useState<State>(session?'connecting':'standalone');
  const [connected,setConnected]=useState(false);
  const lastAck=useRef(''),pending=useRef(''),openedMode=useRef(false);
  const summary=useMemo(()=>{try{return buildStudySummary(cycleId,cycleNumber,currentStudyDayNumber,studyDays)}catch{return null}},[cycleId,cycleNumber,currentStudyDayNumber,studyDays]);
  const current=useRef({summary,storageError,isAuthenticated});current.current={summary,storageError,isAuthenticated};
  const send=async(force=false)=>{
    const s=current.current;
    if(!session||!connected||!window.opener||window.opener.closed||!s.summary||s.storageError||!s.isAuthenticated)return;
    try{
      const fingerprint=await summaryFingerprint(s.summary);
      if(!force&&(lastAck.current===fingerprint||pending.current===fingerprint))return;
      pending.current=fingerprint;setState('saving');
      window.opener.postMessage({type:'AP_SUMMARY',session,fingerprint,summary:s.summary},GENERAL_ORIGIN);
    }catch{setState('error');}
  };
  const sendRef=useRef(send);sendRef.current=send;
  useEffect(()=>{
    if(!session||!isAuthenticated)return;
    const accept=(e:MessageEvent)=>{
      if(!trustedBridgeMessage(e,GENERAL_ORIGIN,window.opener,session))return;
      if(e.data.type==='GV_SESSION'){
        setConnected(true);setState('connected');
        if(!openedMode.current&&isStudyMode(e.data.mode)){openedMode.current=true;setSelectedStudyDayNumber(currentStudyDayNumber);setActiveTab(e.data.mode as StudyMode);}
      }
      if(e.data.type==='GV_ACK'&&typeof e.data.fingerprint==='string'&&e.data.fingerprint===pending.current){
        lastAck.current=e.data.fingerprint;pending.current='';setState('saved');
      }
      if(e.data.type==='GV_ERROR'){pending.current='';setState('error');}
    };
    window.addEventListener('message',accept);
    const ready=()=>{if(window.opener&&!window.opener.closed)window.opener.postMessage({type:'AP_READY',session},GENERAL_ORIGIN)};
    ready();const timer=window.setInterval(()=>{if(!openedMode.current)ready();else if(window.opener?.closed){setConnected(false);setState('standalone')}},2000);
    return()=>{window.removeEventListener('message',accept);clearInterval(timer)};
  },[session,isAuthenticated]);
  useEffect(()=>{if(connected&&summary&&!storageError){const t=setTimeout(()=>void sendRef.current(),500);return()=>clearTimeout(t)}},[connected,summary,storageError]);
  // Retries are explicit; never claim delivery until the signed-in General returns a save acknowledgement.
  return <Ctx.Provider value={{state,send:()=>{pending.current='';void send(true)},download:()=>{if(summary&&!storageError)downloadSummary(summary)},available:!!summary&&!storageError}}>{children}</Ctx.Provider>;
};
