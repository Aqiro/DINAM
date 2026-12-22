const byId = id => document.getElementById(id);
const apiRoot="https://dinam-stats.dinam-app.workers.dev";
const sessionKey="dinamSession";
// Windows opens a new browser tab. Reuse a single active same-origin session
// only for this handoff, without persisting credentials in localStorage.
const tabs=typeof BroadcastChannel==="function"?new BroadcastChannel("dinam-session-v1"):null;
tabs?.addEventListener("message",({data})=>{
  const saved=sessionStorage.getItem(sessionKey);
  if(saved&&data?.request&&/^[a-f0-9-]{36}$/.test(data.request)){
    const reply=new BroadcastChannel("dinam-reply-"+data.request);
    reply.postMessage(saved);
    reply.close();
  }
});
async function resumeBrowserSession(){
  if(!tabs||sessionStorage.getItem(sessionKey))return;
  const request=crypto.randomUUID(),reply=new BroadcastChannel("dinam-reply-"+request),tokens=new Set();
  reply.onmessage=({data})=>{if(typeof data==="string"&&/^[a-f0-9]{64}$/.test(data))tokens.add(data)};
  tabs.postMessage({request});
  await new Promise(resolve=>setTimeout(resolve,220));
  reply.close();
  if(tokens.size===1&&!sessionStorage.getItem(sessionKey))sessionStorage.setItem(sessionKey,[...tokens][0]);
}
async function readSession(){
  const saved=sessionStorage.getItem(sessionKey);
  if(!saved)return null;
  const result=await fetch(apiRoot+"/me",{
    cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(15000),
    headers:{Authorization:`Bearer ${saved}`}
  });
  if(saved!==sessionStorage.getItem(sessionKey))return null;
  if(result.status===401){
    sessionStorage.removeItem(sessionKey);
    updateAccountNav();
    return null;
  }
  if(!result.ok)throw Error("offline");
  return result.json();
}
function updateAccountNav(){
  const ru=document.documentElement.lang==="ru";
  const active=!!sessionStorage.getItem(sessionKey);
  byId("account").textContent=active?(ru?"Профиль":"Profile"):(ru?"Войти":"Sign in");
  byId("account").classList.toggle("signed",active);
}
function refreshStudio(){
  updateAccountNav();
  for(const button of dots.children)button.textContent=T[lang].modes[button.dataset.state];
  requestAnimationFrame(drawWaves);
}
if(!byId("profile")&&(location.hash==="#account"||location.hash.startsWith("#discord="))){
  location.replace("profile.html"+(location.hash==="#account"?"":location.hash));
}
updateAccountNav();
new MutationObserver(updateAccountNav).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
window.addEventListener("pageshow",()=>{
  updateAccountNav();
  if(!byId("profile"))readSession().catch(()=>{}); // Keep the session during transient network failures.
});

function initProfile(){
const T={ru:{},en:{}};
let lang=document.documentElement.lang;
Object.assign(T.ru,{
  register:"Создать аккаунт",toRegister:"Нет аккаунта? Создать",toLogin:"Уже есть аккаунт? Войти",
  loginHint:"Пришлём код на почту вашего аккаунта DINAM.",not_registered:"Аккаунта с этой почтой нет. Выберите «Создать аккаунт» и запросите код ещё раз.",
  appTitle:"Вход в DINAM для Windows",appAllow:"Войти в приложение",appHint:"Подтверждайте вход, только если открыли эту страницу из DINAM на этом компьютере.",
  appExpired:"Запрос устарел. Начните вход заново из приложения.",managePlan:"Управлять подпиской",resume:"Продолжить покупку",
  purchaseHint:"Покупка Pro будет привязана к этому профилю.",addFirst:"Для покупки Pro добавьте и подтвердите почту.",
  missing:"Не подключено",since:"В DINAM с ",free:"Доки, живые обои и новые питомцы доступны в Pro.",trialPlan:"Пробный Pro",upgrade:"Перейти на Pro",plans:"Сравнить тарифы",confirmCode:"Подтвердить",lifetime:"Навсегда",month:"Месяц",year:"Год",until:"Действует до ",
  mailHint:"Для регистрации подтвердите почту кодом из письма. Discord можно привязать позже в профиле.",
  email_required:"Этот Discord не привязан к DINAM. Войдите по почте или создайте аккаунт, затем выберите «Привязать Discord».",
  continue:"Получить код",code:"Код из письма · действует 10 минут",back:"Изменить почту",logout:"Выйти",
  attach:"Добавить почту",cancel:"Отмена",discordLogin:"Войти в существующий профиль через Discord",resend:"Отправить ещё раз",policyLink:"Политика конфиденциальности",
  expired:"Код неверный или устарел. Запросите новый, если нужно.",limit:"Слишком много запросов. Повторите позже.",
  in_use:"Этот способ входа уже занят другим профилем. Войдите в исходный аккаунт.",email:"Проверьте адрес почты.",
  auth:"Сессия истекла. Войдите снова.",offline:"Сервис входа недоступен. Попробуйте позже.",delivery:"Не удалось отправить письмо. Попробуйте позже.",
  denied:"Вход через Discord отменён или истёк.",confirm:"Отвязать Discord? На остальных устройствах потребуется войти заново по почте.",
  sending:"Отправляем код…",resent:"Новый код отправлен.",mail_unavailable:"Отправка писем ещё не настроена.",
  profile:"Мой профиль",link:"Привязать Discord",unlink:"Отвязать Discord",signin:"Вход в DINAM"
});
Object.assign(T.en,{
  register:"Create account",toRegister:"New to DINAM? Create account",toLogin:"Already registered? Sign in",
  loginHint:"We’ll send a code to your DINAM account email.",not_registered:"No account uses this email. Choose “Create account” and request a new code.",
  appTitle:"Sign in to DINAM for Windows",appAllow:"Sign in to the app",appHint:"Only approve if you opened this page from DINAM on this computer.",
  appExpired:"Request expired. Start sign-in again from the app.",managePlan:"Manage subscription",resume:"Continue to checkout",
  purchaseHint:"Pro will be linked to this profile.",addFirst:"Add and verify an email address to buy Pro.",
  missing:"Not connected",since:"Member since ",free:"Unlock docks, live wallpapers and more pets with Pro.",trialPlan:"Pro trial",upgrade:"Upgrade to Pro",plans:"Compare plans",confirmCode:"Confirm",lifetime:"Lifetime",month:"Monthly",year:"Yearly",until:"Active until ",
  mailHint:"Confirm your email with the code we send to create an account. You can link Discord later in your profile.",
  email_required:"This Discord is not linked to DINAM. Sign in or register by email, then choose “Link Discord” in your profile.",
  continue:"Send code",code:"Email code · valid for 10 minutes",back:"Change email",logout:"Sign out",
  attach:"Add email",cancel:"Cancel",discordLogin:"Access an existing profile with Discord",resend:"Send again",policyLink:"Privacy Policy",
  expired:"Invalid or expired code. Request another if needed.",limit:"Too many requests. Try again later.",
  in_use:"Already linked to another profile. Sign in with that account.",email:"Check your email address.",
  auth:"Session expired. Sign in again.",offline:"Sign-in is unavailable. Try again later.",delivery:"Could not send email. Try again later.",
  denied:"Discord sign-in was cancelled or expired.",confirm:"Unlink Discord? Your other devices will have to sign in again by email.",
  sending:"Sending code…",resent:"New code sent.",mail_unavailable:"Email delivery is not configured yet.",
  profile:"My profile",link:"Link Discord",unlink:"Unlink Discord",signin:"Sign in to DINAM"
});

let token=sessionStorage.getItem(sessionKey), profile=null, challenge=null, busy=false;
let live=null,liveTimer=0,liveFailures=0; // real-time channel, see liveStart()
const editor=window.createProfileEditor?.({T,api,language:()=>lang,current:()=>profile,
  apply:value=>{profile=value;render()},resetSession});
const notice=byId("notice");
const fragment=new URLSearchParams(location.hash.slice(1));
if(fragment.has("signed-in"))history.replaceState(null,"",location.pathname+location.search);
const fromApp=fragment.has("desktop")||fragment.has("manage")||fragment.has("email");
const pendingKey="dinamDesktopRequest";
let desktop=null,register=fragment.get("mode")==="register";
const purchaseKey="dinamCheckoutReturn";
const query=new URLSearchParams(location.search);
let purchase=null;
if(fragment.has("discord")||query.get("buy")==="desktop"){
  try{purchase=JSON.parse(sessionStorage.getItem(purchaseKey))}catch{}
  if(!purchase||purchase.until<Date.now())purchase=null;
}
if(["month","year","lifetime"].includes(query.get("buy"))){
  purchase={plan:query.get("buy"),sandbox:query.get("sandbox")==="1",until:Date.now()+7200000};
}else if(query.get("buy")==="desktop"&&/^[a-f0-9]{32}$/.test(fragment.get("checkout"))){
  purchase={order:fragment.get("checkout"),sandbox:query.get("sandbox")==="1",until:Date.now()+7200000};
  history.replaceState(null,"",location.pathname+location.search);
}
if(purchase)sessionStorage.setItem(purchaseKey,JSON.stringify(purchase));
else sessionStorage.removeItem(purchaseKey);
if(fragment.has("desktop")){
  const challenge=fragment.get("desktop"),state=fragment.get("state"),port=Number(fragment.get("port"));
  if(/^[a-f0-9]{64}$/.test(challenge)&&/^[a-f0-9]{32}$/.test(state)&&Number.isInteger(port)&&port>=1024&&port<=65535){
    desktop={challenge,state,port,register,until:Date.now()+15*60000};
    sessionStorage.setItem(pendingKey,JSON.stringify(desktop));
  }
  if(["ru","en"].includes(fragment.get("lang")))document.querySelector(`[data-set="${fragment.get("lang")}"]`).click();
  lang=document.documentElement.lang;
}
if(fromApp)history.replaceState(null,"",location.pathname+location.search);
if(!desktop&&!fromApp&&!purchase&&sessionStorage.getItem(pendingKey)){
  try{desktop=JSON.parse(sessionStorage.getItem(pendingKey))}catch{}
  if(!desktop||desktop.until<Date.now()){desktop=null;sessionStorage.removeItem(pendingKey)}
  else register=!!desktop.register;
}
function returnToApp(result){
  if(!desktop||desktop.until<Date.now()||!Number.isInteger(desktop.port))throw Error("appExpired");
  const target=new URL(`http://127.0.0.1:${desktop.port}/callback`);
  target.search=new URLSearchParams({state:desktop.state,...result});
  desktop=null;
  sessionStorage.removeItem(pendingKey);
  byId("appApproval").hidden=true;
  location.replace(target.href);
}
byId("allowApp").onclick=()=>run(async()=>{
  if(!desktop||desktop.until<Date.now())throw Error("appExpired");
  const {code}=await api("/auth/desktop/authorize",{challenge:desktop.challenge});
  returnToApp({code});
});
byId("denyApp").onclick=()=>run(()=>returnToApp({error:"denied"}));
byId("managePlan").onclick=()=>run(async()=>{
  const {url}=await api("/license/portal",{});
  const target=new URL(url);
  if(target.protocol!=="https:"||!/(^|\.)paddle\.(net|com)$/.test(target.hostname))throw Error("offline");
  location.assign(target.href);
});
byId("changeMode").onclick=()=>{
  register=!register;
  notice.textContent="";
  render();
};
async function api(path,body){
  const response=await fetch(apiRoot+path,{
    method:body?"POST":"GET",cache:"no-store",credentials:"omit",
    headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{})},
    body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(18000)
  });
  const data=await response.json();
  if(!response.ok)throw Error(data.error);
  return data;
}
function resetSession(){
  liveStop();
  editor?.clear();
  sessionStorage.removeItem(sessionKey);
  token=profile=challenge=null;
  byId("signin").reset();
  byId("verify").reset();
  for(const id of ["displayName","address","handle","destination","memberSince","initial","planName","planInfo","appIdentity"])byId(id).textContent="";
  byId("avatar").removeAttribute("src");
  panel("signin");
}
async function run(action){
  if(busy)return;
  busy=true;
  notice.textContent="";
  const buttons=document.querySelectorAll("#profile button");
  buttons.forEach(b=>b.disabled=true);
  try{await action()}
  catch(e){
    if(e.message==="auth")resetSession();
    if(e.message==="not_registered"){
      challenge=null;
      byId("verify").reset();
      register=true;
    }
    if(!profile&&!challenge){
      if(token)panel("retry");
      else panel("signin");
    }
    notice.textContent=T[lang][e.message]||T[lang].offline;
  }finally{
    busy=false;
    buttons.forEach(b=>b.disabled=false);
  }
}
async function loadProfile(result){
  if(result?.token){
    token=result.token;
    sessionStorage.setItem(sessionKey,token);
    updateAccountNav();
  }
  profile=null;
  panel("loading");
  profile=await readSession();
  if(!profile)throw Error("auth");
  panel("cabinet");
  liveStart();
}
function render(){
  const text=T[lang];
  updateAccountNav();
  for(const node of document.querySelectorAll("[data-i18n]")) node.textContent=text[node.dataset.i18n];
  let title=token?text.profile:register?text.register:text.signin;
  if(token&&!byId("signin").hidden)title=text.attach;
  if(!byId("verify").hidden)title=text.confirmCode;
  byId("profileTitle").textContent=title;
  byId("discordLogin").hidden=!!token||register;
  byId("changeMode").hidden=!!token;
  byId("changeMode").textContent=register?text.toLogin:text.toRegister;
  byId("mailHint").textContent=register?text.mailHint:text.loginHint;
  byId("mailHint").hidden=!!token;
  byId("cancelAttach").hidden=!token;
  const inProfile=profile&&!byId("cabinet").hidden;
  byId("appApproval").hidden=!desktop||!inProfile;
  byId("purchaseNext").hidden=!inProfile||!purchase||!!profile?.user.pro;
  if(!profile)return;
  const {user,email}=profile;
  byId("appIdentity").textContent=email||user.name;
  byId("purchaseHint").textContent=email?text.purchaseHint:text.addFirst;
  byId("purchaseLink").hidden=!email;
  if(!byId("purchaseNext").hidden){
    const target=new URL("pricing.html",location.href);
    if(purchase.sandbox)target.searchParams.set("sandbox","1");
    if(purchase.order)target.hash="checkout="+purchase.order;
    else target.searchParams.set("plan",purchase.plan);
    byId("purchaseLink").href=target.href;
  }
  byId("managePlan").hidden=!["month","year"].includes(user.pro?.plan);
  const date=stamp=>new Date(stamp*1000).toLocaleDateString(lang,{dateStyle:"long"});
  const linked=user.provider==="discord";
  byId("displayName").textContent=user.name;
  byId("memberSince").textContent=text.since+date(user.created);
  byId("initial").textContent=Array.from(user.name)[0]?.toUpperCase()||"D";
  const avatar=byId("avatar");
  avatar.hidden=true;
  avatar.onload=()=>{avatar.hidden=false};
  if(editor)editor.render();
  else if(linked&&user.avatar?.startsWith("https://cdn.discordapp.com/"))avatar.src=user.avatar;
  else avatar.removeAttribute("src");
  byId("address").textContent=email||text.missing;
  byId("handle").textContent=linked?"@"+user.handle:text.missing;
  byId("attach").hidden=!!email;
  byId("emailFirst").hidden=!!email;
  byId("linkDiscord").hidden=!email;
  byId("linkDiscord").textContent=linked?text.unlink:text.link;
  const plan=user.pro,trial=!plan&&user.trial*1000>Date.now(); // the free trial is started in DINAM for Windows
  byId("planName").textContent=plan?"DINAM Pro":trial?text.trialPlan:"DINAM Free";
  byId("planInfo").textContent=plan?[text[plan.plan],plan.expires?text.until+date(plan.expires):""].filter(Boolean).join(" · "):trial?text.until+date(user.trial):text.free;
  byId("plansLink").textContent=user.pro?text.plans:text.upgrade;
}
function panel(name){
  for(const id of ["signin","verify","cabinet","loading","retry"])byId(id).hidden=name!==id;
  render();
  if(name==="verify")byId(name).querySelector("input").focus();
}
byId("retry").onclick=()=>run(()=>loadProfile());
async function send(){
  const email=byId("signin").elements[0].value.trim();
  notice.textContent=T[lang].sending;
  const {id}=await api("/auth/email/send",{email,lang});
  notice.textContent=challenge?T[lang].resent:"";
  challenge={id,email};
  byId("destination").textContent=email;
  byId("verify").reset();
  panel("verify");
}
byId("signin").onsubmit=e=>{
  e.preventDefault();
  run(send);
};
byId("resend").onclick=()=>run(send);
byId("verify").onsubmit=e=>{
  e.preventDefault();
  run(async()=>{
    const result=await api("/auth/email/verify",{...challenge,intent:register?"register":"login",code:byId("verify").elements[0].value});
    challenge=null;
    byId("verify").reset();
    byId("signin").reset();
    await loadProfile(result);
  });
};
byId("attach").onclick=byId("back").onclick=()=>{notice.textContent="";challenge=null;panel("signin")};
byId("cancelAttach").onclick=()=>{notice.textContent="";panel("cabinet")};
byId("discordLogin").onclick=byId("linkDiscord").onclick=()=>run(async()=>{
  if(profile?.user.provider==="discord"){
    if(!confirm(T[lang].confirm))return;
    await api("/auth/discord/unlink",{});
    return loadProfile();
  }
  const hex=buf=>Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,"0")).join("");
  const verifier=hex(crypto.getRandomValues(new Uint8Array(32)));
  const state=hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  sessionStorage.setItem("discordVerifier",verifier);
  location.assign(`${apiRoot}/auth/discord/start?web=1&state=${state}`);
});
byId("logout").onclick=()=>run(async()=>{
  try{await api("/auth/logout",{})}finally{resetSession()}
});
function finishDiscord(){
  const ticket=location.hash.slice("#discord=".length);
  history.replaceState(null,"",location.pathname+(purchase?"?buy="+(purchase.order?"desktop":purchase.plan)+(purchase.sandbox?"&sandbox=1":""):""));
  const verifier=sessionStorage.getItem("discordVerifier");
  sessionStorage.removeItem("discordVerifier");
  run(async()=>{
    if(!verifier||ticket==="denied")throw Error("denied");
    await loadProfile(await api("/auth/discord/finish",{ticket,verifier}));
  });
}
new MutationObserver(()=>{
  lang=document.documentElement.lang;
  render();
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
async function openProfile(){
  if(fromApp)await resumeBrowserSession();
  token=sessionStorage.getItem(sessionKey);
  if(location.hash.startsWith("#discord="))finishDiscord();
  else if(token)run(async()=>{
    await loadProfile();
    if(fragment.has("signed-in"))notice.textContent=lang==="ru"?"Вы вошли в DINAM для Windows. Эту вкладку можно закрыть.":"Signed in to DINAM for Windows. You can close this tab.";
    if(fragment.has("email")&&!profile.email)panel("signin");
  });
  else resetSession();
}
window.addEventListener("pageshow",event=>{
  if(event.persisted){
    editor?.clear();
    challenge=profile=null;
    notice.textContent="";
    panel("loading");
    openProfile();
  }
});
async function syncFromServer(){
  if(!profile||busy||byId("cabinet").hidden)return;
  const before=profile;
  try{
    const updated=await readSession();
    if(profile!==before||busy)return;
    if(!updated){resetSession();return}
    // Never replace the base of an open draft; the editor warns and reloads on Cancel.
    if(editor?.editing){editor.remoteChanged?.(updated.user.profile?.revision);return}
    profile=updated;
    render();
  }catch{} // A temporary connection failure should not discard the current view.
}
window.addEventListener("focus",()=>{if(!editor?.editing)syncFromServer()});

// Real-time sync (Cloudflare Durable Object). The hub only says "changed";
// this tab re-reads /me with its own session. Falls back to focus refreshes.
function liveStop(){
  clearTimeout(liveTimer);
  const socket=live;live=null;
  if(socket){clearInterval(socket.ping);socket.onclose=null;socket.close(1000)}
}
function liveRetry(delay){
  liveStop();
  if(!token||!profile)return;
  liveFailures++;
  liveTimer=setTimeout(liveStart,delay??Math.min(300000,1000*2**Math.min(liveFailures,9))*(0.75+Math.random()/2));
}
async function liveStart(){
  if(live||!token||!profile||typeof WebSocket!=="function")return;
  clearTimeout(liveTimer);
  const owner=token;
  let ticket;
  try{({ticket}=await api("/me/live",{}))}
  // "unavailable": a server without the live channel; focus refreshes still work.
  catch(e){if(owner===token&&e.message!=="auth")liveRetry(["unavailable","not found"].includes(e.message)?600000:undefined);return}
  if(owner!==token||live||!profile)return;
  const socket=new WebSocket(apiRoot.replace(/^http/,"ws")+"/live?ticket="+ticket);
  let seen=Date.now();
  live=socket;
  socket.onopen=()=>{
    liveFailures=0;
    // Background tabs throttle timers, so allow a generous silence before reconnecting.
    socket.ping=setInterval(()=>{if(Date.now()-seen>150000)socket.close();else socket.send("ping")},30000);
  };
  socket.onmessage=event=>{
    seen=Date.now();
    if(event.data==="pong")return;
    let type;try{type=JSON.parse(event.data).type}catch{return}
    if(type==="signed_out"){liveStop();syncFromServer();return}
    if(type==="replaced"){liveRetry(600000);return}
    if(type==="hello"||type==="account")syncFromServer();
  };
  socket.onclose=()=>{clearInterval(socket.ping);if(live===socket){live=null;liveRetry()}};
}
// Let the page enter the back/forward cache; pageshow reconnects through openProfile.
window.addEventListener("pagehide",liveStop);
openProfile();
}

if(document.querySelector(".proPage")){
  new ResizeObserver(drawWaves).observe(document.querySelector(".stage"));
  if(byId("profile"))document.addEventListener("DOMContentLoaded",initProfile);
}else{
Object.assign(T.ru,{
  lead:"Музыка, уведомления и быстрые действия в одном острове у верхнего края экрана.",
  modes:["Время","Мини-плеер","Текст песни","Уведомления","Громкость","Часы","Помодоро","Музыка"]
});
Object.assign(T.en,{
  lead:"Music, notifications and quick controls in one interactive island at the top of your screen.",
  h1b:"for Windows",trial:"Try DINAM Pro free for 7 days",login:"Sign in",
  modes:["Time","Mini player","Lyrics","Notifications","Volume","Clock","Pomodoro","Music"]
});

// Silent player preview.
const tracks=[["Afterglow","Neon Coast"],["Indigo","Luna Vale"],["First Light","North Pier"]];
let songIndex=0, playing=true;
const seek=byId("seek");
function progress(){
  const t=Number(seek.value);
  byId("elapsed").textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");
  seek.style.setProperty("--progress",100*t/seek.max+"%");
}
function skip(delta){
  songIndex=(songIndex+delta+tracks.length)%tracks.length;
  [byId("song").textContent,byId("artist").textContent]=tracks[songIndex];
  document.querySelector(".art").style.filter=`hue-rotate(${songIndex*105}deg)`;
  seek.value=0;
  progress();
}
byId("next").onclick=()=>skip(1);
byId("prev").onclick=()=>skip(-1);
byId("play").onclick=()=>{
  playing=!playing;
  document.querySelector(".player").classList.toggle("paused",!playing);
  byId("play").querySelector("path").setAttribute("d",playing?"M5 4h5v16H5zm9 0h5v16h-5z":"M6 3v18l15-9Z");
};
seek.oninput=progress;
setInterval(()=>{
  if(!playing||idx!==7||document.hidden)return;
  if(seek.value===seek.max)skip(1);
  else seek.stepUp();
  progress();
},1000);

new ResizeObserver(drawWaves).observe(document.querySelector(".hero"));
progress();
applyLang(lang==="en"?"en":"ru");
go(7);
}

// Two fans of fine, luminous curves, rasterised only when the layout changes.
function drawWaves(){
  const canvas=document.getElementById("waves"), stage=document.querySelector(".stage");
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
  canvas.style.top=stage.offsetTop+(stage.clientHeight-h)/2+"px";
  if(!document.querySelector(".proPage"))stage.style.transform=`scale(${Math.min(1,stage.clientWidth/425)})`;
  canvas.width=w*d;canvas.height=h*d;
  const c=canvas.getContext("2d");
  c.scale(d*w/1440,d*h/600);
  c.globalCompositeOperation="lighter";
  for(const side of [0,1]){
    c.save();
    if(side){c.translate(1440,0);c.scale(-1,1)}
    const rgb=side?"133,61,255":"35,105,255";
    const g=c.createRadialGradient(406,283,0,406,283,410);
    g.addColorStop(0,`rgba(${rgb},.35)`);g.addColorStop(1,`rgba(${rgb},0)`);
    c.fillStyle=g;c.fillRect(0,0,960,600);
    for(let i=0;i<126;i++){
      const t=i/125;
      c.beginPath();
      c.moveTo(-30,(side?242:130)+t*(side?185:280));
      c.bezierCurveTo(254,side?455-330*t:80+510*t,340,side?56+390*t:584-400*t,766,304);
      c.strokeStyle=`rgba(${rgb},.023)`;c.lineWidth=10;c.stroke();
      c.strokeStyle=`rgba(${side?"187,129,255":"90,183,255"},${.14+.38*Math.pow(Math.cos(t*8),4)})`;
      c.lineWidth=.8;c.stroke();
    }
    c.restore();
  }
}
