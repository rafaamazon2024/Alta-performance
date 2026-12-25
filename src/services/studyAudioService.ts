function db():Promise<IDBDatabase>{
 return new Promise((resolve,reject)=>{const req=indexedDB.open('alta-performance-study-audio',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('recordings'))req.result.createObjectStore('recordings')};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
}
export async function saveRecording(key:string,blob:Blob){
 const connection=await db();
 try{await new Promise<void>((resolve,reject)=>{const t=connection.transaction('recordings','readwrite');t.objectStore('recordings').put(blob,key);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}finally{connection.close()}
}
export async function loadRecording(key:string):Promise<Blob|undefined>{
 const connection=await db();
 try{return await new Promise((resolve,reject)=>{const r=connection.transaction('recordings').objectStore('recordings').get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}finally{connection.close()}
}
