export const uid=()=>crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`;
const KEY='taif_ai_state_v3';
export function readState(){try{return JSON.parse(localStorage.getItem(KEY))||{conversations:[],activeId:null,memories:[],settings:{theme:'black',honesty:95,detail:75,critique:85,casual:90,initiative:65,context:90,adult:false,name:''}}}catch{return {conversations:[],activeId:null,memories:[],settings:{theme:'black',honesty:95,detail:75,critique:85,casual:90,initiative:65,context:90,adult:false,name:''}}}}
export function writeState(s){localStorage.setItem(KEY,JSON.stringify(s))}
