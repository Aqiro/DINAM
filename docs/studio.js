if (document.querySelector(".proPage")) {
  new ResizeObserver(drawWaves).observe(document.querySelector(".stage"));
} else {
const byId = id => document.getElementById(id);
Object.assign(T.ru,{
  lead:"Музыка, уведомления и быстрые действия в одном острове у верхнего края экрана.",
  modes:["Время","Мини-плеер","Текст песни","Уведомления","Громкость","Часы","Помодоро","Музыка"],
  mailHint:"Новый аккаунт создаётся после подтверждения почты. Уже есть профиль Discord? Сначала войдите через Discord, затем добавьте почту.",
  continue:"Получить код",code:"Код из письма · действует 10 минут",back:"Изменить почту",logout:"Выйти",
  attach:"Добавить почту",cancel:"Отмена",discordLogin:"Войти через Discord",resend:"Отправить ещё раз",policyLink:"Политика конфиденциальности",
  expired:"Код неверный или устарел. Запросите новый, если нужно.",limit:"Слишком много запросов. Повторите позже.",
  in_use:"Этот способ входа уже занят другим профилем. Войдите в исходный аккаунт.",email:"Проверьте адрес почты.",
  auth:"Сессия истекла. Войдите снова.",offline:"Сервис входа недоступен. Попробуйте позже.",delivery:"Не удалось отправить письмо. Попробуйте позже.",
  denied:"Вход через Discord отменён или истёк.",confirm:"Отвязать Discord? На остальных устройствах потребуется войти заново по почте.",
  sending:"Отправляем код…",resent:"Новый код отправлен.",mail_unavailable:"Отправка писем ещё не настроена.",
  profile:"Мой профиль",link:"Привязать Discord",unlink:"Отвязать Discord",signin:"Вход в DINAM"
});
Object.assign(T.en,{
  lead:"Music, notifications and quick controls in one interactive island at the top of your screen.",
  h1b:"for Windows",trial:"Try DINAM Pro free for 7 days",login:"Sign in",
  modes:["Time","Mini player","Lyrics","Notifications","Volume","Clock","Pomodoro","Music"],
  mailHint:"Confirm your email to create an account. Already use Discord? Sign in with Discord first, then add your email.",
  continue:"Send code",code:"Email code · valid for 10 minutes",back:"Change email",logout:"Sign out",
  attach:"Add email",cancel:"Cancel",discordLogin:"Sign in with Discord",resend:"Send again",policyLink:"Privacy Policy",
  expired:"Invalid or expired code. Request another if needed.",limit:"Too many requests. Try again later.",
  in_use:"Already linked to another profile. Sign in with that account.",email:"Check your email address.",
  auth:"Session expired. Sign in again.",offline:"Sign-in is unavailable. Try again later.",delivery:"Could not send email. Try again later.",
  denied:"Discord sign-in was cancelled or expired.",confirm:"Unlink Discord? Your other devices will have to sign in again by email.",
  sending:"Sending code…",resent:"New code sent.",mail_unavailable:"Email delivery is not configured yet.",
  profile:"My profile",link:"Link Discord",unlink:"Unlink Discord",signin:"Sign in to DINAM"
});

const apiRoot="https://dinam-stats.dinam-app.workers.dev";
let token=sessionStorage.getItem("dinamSession"), profile=null, challenge=null, busy=false;
const notice=byId("notice");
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
  sessionStorage.removeItem("dinamSession");
  token=profile=challenge=null;
  byId("signin").reset();
  byId("verify").reset();
  refreshStudio();
  panel("signin");
}
async function run(action){
  if(busy)return;
  busy=true;
  notice.textContent="";
  const buttons=document.querySelectorAll("#profile button:not(.close)");
  buttons.forEach(b=>b.disabled=true);
  try{await action()}
  catch(e){
    if(e.message==="auth")resetSession();
    notice.textContent=T[lang][e.message]||T[lang].offline;
  }finally{
    busy=false;
    buttons.forEach(b=>b.disabled=false);
  }
}
async function loadProfile(result){
  if(result?.token){
    token=result.token;
    sessionStorage.setItem("dinamSession",token);
  }
  profile=await api("/me");
  byId("displayName").textContent=profile.user.name;
  byId("address").textContent=profile.email||"";
  byId("planName").textContent=profile.user.pro?"DINAM Pro":"DINAM Free";
  byId("attach").hidden=!!profile.email;
  byId("linkDiscord").hidden=!profile.email;
  refreshStudio();
  panel("cabinet");
}
function refreshStudio(){
  const text=T[lang];
  for(const button of dots.children) button.textContent=text.modes[button.dataset.state];
  byId("profileTitle").textContent=profile?text.profile:text.signin;
  byId("account").textContent=token?text.profile:text.login;
  byId("linkDiscord").textContent=profile?.user.provider==="discord"?text.unlink:text.link;
  byId("discordLogin").hidden=!!token;
  byId("mailHint").hidden=!!token;
  byId("cancelAttach").hidden=!token;
  requestAnimationFrame(drawWaves);
}
function panel(name){
  for(const id of ["signin","verify","cabinet"]) byId(id).hidden=name!==id;
  if(byId("profile").open)byId(name).querySelector("input,button:not([hidden])")?.focus();
}
byId("account").onclick=()=>{
  byId("profile").showModal();
  if(token&&!challenge)run(()=>loadProfile());
  else panel(challenge?"verify":"signin");
};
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
    const result=await api("/auth/email/verify",{...challenge,code:byId("verify").elements[0].value});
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
  history.replaceState(null,"",location.pathname);
  const verifier=sessionStorage.getItem("discordVerifier");
  sessionStorage.removeItem("discordVerifier");
  byId("profile").showModal();
  run(async()=>{
    if(!verifier||ticket==="denied")throw Error("denied");
    await loadProfile(await api("/auth/discord/finish",{ticket,verifier}));
  });
};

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
if(location.hash.startsWith("#discord="))finishDiscord();
if(location.hash==="#account"){
  history.replaceState(null,"",location.pathname+location.search);
  window.scrollTo(0,0);
  byId("account").click();
}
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
