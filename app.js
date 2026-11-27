import {readState,writeState,uid} from './store.js';
const el=id=>document.getElementById(id);let state=readState();let toastTimer;
function toast(s){const t=el('toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function current(){return state.conversations.find(c=>c.id===state.activeId)}
function save(){writeState(state)}
function createChat(){const c={id:uid(),title:'محادثة جديدة',messages:[],updatedAt:Date.now()};state.conversations.unshift(c);state.activeId=c.id;save();render();el('prompt').focus()}
function renderList(){const host=el('chatList');host.replaceChildren();for(const c of state.conversations){const b=document.createElement('button');b.className='chat-item'+(c.id===state.activeId?' active':'');b.textContent=c.title;b.onclick=()=>{state.activeId=c.id;save();render();el('sidebar').classList.remove('open')};host.append(b)}}
function renderMessages(){const c=current(),host=el('messages');host.replaceChildren();el('welcome').hidden=!!(c&&c.messages.length);if(!c)return;for(const m of c.messages){const d=document.createElement('div');d.className='msg '+(m.role==='user'?'user':'note');d.textContent=m.text;host.append(d)}el('conversation').scrollTop=el('conversation').scrollHeight}
function render(){renderList();renderMessages()}
function send(value){const text=value.trim();if(!text)return;if(!current())createChat();const c=current();c.messages.push({role:'user',text,at:Date.now()});if(c.title==='محادثة جديدة')c.title=text.slice(0,32);c.updatedAt=Date.now();c.messages.push({role:'note',text:'تم حفظ رسالتك على هذا الجهاز. محرك الذكاء الاصطناعي والحساب السحابي لم يتم ربطهما بعد في هذه النسخة.',at:Date.now()});save();render()}
el('composer').addEventListener('submit',e=>{e.preventDefault();const p=el('prompt');send(p.value);p.value='';p.style.height='auto'});
el('prompt').addEventListener('input',e=>{e.target.style.height='auto';e.target.style.height=Math.min(e.target.scrollHeight,170)+'px'});
el('newChat').onclick=createChat;el('openSidebar').onclick=()=>el('sidebar').classList.add('open');el('closeSidebar').onclick=()=>el('sidebar').classList.remove('open');el('settingsBtn').onclick=()=>toast('الإعدادات هتتضاف في إصدار مستقل.');
document.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{if(!current())createChat();el('prompt').value=b.dataset.prompt;el('prompt').focus()});
if(!state.activeId&&state.conversations.length)state.activeId=state.conversations[0].id;render();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
