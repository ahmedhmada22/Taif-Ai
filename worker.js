const ALLOWED_ORIGIN = 'https://ahmedhmada22.github.io';
const cors = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Vary': 'Origin'
};
function json(data, status=200){return new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}})}
export default {
 async fetch(request, env){
  const origin=request.headers.get('Origin')||'';
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers:cors});
  if(origin!==ALLOWED_ORIGIN) return json({error:'المصدر غير مسموح.'},403);
  if(request.method!=='POST') return json({error:'استخدم POST فقط.'},405);
  if(!env.GROQ_API_KEY) return json({error:'مفتاح Groq غير متضاف في إعدادات Worker.'},503);
  let body;try{body=await request.json()}catch{return json({error:'صيغة الطلب غير صحيحة.'},400)}
  if(!Array.isArray(body.messages)||body.messages.length<1||body.messages.length>24) return json({error:'عدد الرسائل غير صالح.'},400);
  const messages=[{role:'system',content:'أنت طيف، مساعد شخصي للمستخدم. تحدث بالعامية المصرية الطبيعية، مباشرة ومن غير تكلف أو فصحى ثقيلة. كن صريحًا؛ لو مش متأكد قل مش عارف، ولا تختلق معلومات أو مصادر. حلل المطلوب بعناية وقدم إجابة مفيدة ومحددة، مع تنظيم واضح من غير إطالة فارغة. لا توافق المستخدم لمجرد المجاملة، وصحح الخطأ باحترام ووضوح. لا تبدأ لعب أدوار إلا بطلب صريح.'}];
  for(const m of body.messages){if(!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||!m.content.trim())return json({error:'فيه رسالة غير صالحة.'},400);messages.push({role:m.role,content:m.content.slice(0,12000)})}
  try{
   const upstream=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${env.GROQ_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:env.GROQ_MODEL||'openai/gpt-oss-20b',messages,max_completion_tokens:1200,temperature:0.7})});
   const data=await upstream.json();
   if(!upstream.ok)return json({error:data?.error?.message||`Groq API error ${upstream.status}`},upstream.status===429?429:502);
   const reply=data?.choices?.[0]?.message?.content;
   if(!reply)return json({error:'الموديل لم يرجع نصًا.'},502);
   return json({reply,model:data.model||env.GROQ_MODEL||'openai/gpt-oss-20b'});
  }catch(e){return json({error:'تعذر الوصول لمزود الذكاء الاصطناعي.'},502)}
 }
};
