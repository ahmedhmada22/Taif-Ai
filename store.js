const STORAGE_KEY = 'taif.ai.local.v1';
export function readState(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{conversations:[],activeId:null}}catch{return {conversations:[],activeId:null}}}
export function writeState(state){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
export function uid(){return globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(16).slice(2)}`}
