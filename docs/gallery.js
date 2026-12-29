// The gallery on the website: look at works and open one in DINAM (dinam://gallery/…). Likes, follows and publishing are in the app.
// Everything people typed goes through textContent; colours and names from the server are checked again before they reach a style.
(()=>{
  const API="https://dinam-stats.dinam-app.workers.dev";
  const $=id=>document.getElementById(id), ru=()=>document.documentElement.lang==="ru";
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const T={
    loading:["Загружаем…","Loading…"],empty:["Здесь пока пусто.","Nothing here yet."],offline:["Не получилось загрузить. Обновите страницу чуть позже.","Couldn’t load this. Refresh the page a bit later."],
    missing:["Этой работы больше нет.","This work is no longer available."],theme:["Тема","Theme"],setup:["Сетап","Setup"],by:["Автор: ","By "],nobody:["Без имени","No name"],
    gradient:["Градиент","Gradient"],colour:["Свой цвет","Custom colour"],border:["Рамка","Border"],glow:["Своё свечение","Custom glow"],font:["Шрифт ","Font: "],notch:["Остров из края","Island from the edge"],outline:["Живой контур острова","Live island outline"],
    float:["Плавающий док","Floating dock"],toon:["Мультяшный док","Cartoon dock"],slots:["Док «Инвентарь»","Inventory dock"],dinam:["Классический док","Classic dock"],
    ember:["Огонёк","Ember"],cloud:["Тучка","Cloudy"],sprout:["Росток","Sprout"],pixel:["Пиксель","Pixel"],
    aurora:["Обои «Аврора»","Wallpaper: Aurora"],waves:["Обои «Волны»","Wallpaper: Waves"],stars:["Обои «Звёзды»","Wallpaper: Stars"],silk:["Обои «Шёлк»","Wallpaper: Silk"],menus:["Мультяшные меню","Cartoon menus"]
  };
  const t=k=>T[k][ru()?0:1];
  const SKY={aurora:"#06131f,#0f5c55 55%,#3a2e7e",waves:"#14152e,#2a2450 55%,#5560a8",stars:"#080a1c,#1b1640 55%,#3d1f4f",silk:"#3a1236,#8a2f5e 55%,#d77a61"};
  // DINAM writes colours as #AARRGGBB, the web as #RRGGBBAA
  const colour=c=>typeof c!=="string"?null:/^#[0-9A-F]{6}$/i.test(c)?c:/^#[0-9A-F]{8}$/i.test(c)?"#"+c.slice(3)+c.slice(1,3):null;
  const number=(v,lo,hi,d)=>typeof v==="number"&&v>=lo&&v<=hi?v:d;
  const plural=(n,a,b,c)=>{const m=n%100,k=n%10;return ru()?m>10&&m<15?c:k===1?a:k>1&&k<5?b:c:null};
  const short=n=>n>=1000?new Intl.NumberFormat(ru()?"ru":"en",{notation:"compact",maximumFractionDigits:1}).format(n):String(n|0);

  function desk(w,big){
    const th=w.data.theme, look=w.data.look||{}, setup=Object.keys(look).length>0;
    const box=el("div","desk"), isle=el("div","isle"+(!setup||big?" open":""));
    const shape=th?.shape||look.IslandShape, base=th?colour(th.color1)||"#1a1a1d":["#000000","#2a2a2e","#242428"][look.Theme|0]||"#000000", second=th&&colour(th.color2);
    const glow=th?.glow==="off"?null:colour(th?.glow)||"#8b5cf6", accent=colour(th?.accent)||colour(look.Accent)||"#ffffff";
    box.style.background="linear-gradient(135deg,"+(SKY[look.Wallpaper]||(th&&(colour(th.glow)||colour(th.accent)||colour(th.borderColor))?`color-mix(in srgb,${colour(th.glow)||colour(th.accent)||colour(th.borderColor)} 16%,#0c0c14),color-mix(in srgb,${colour(th.glow)||colour(th.accent)||colour(th.borderColor)} 42%,#1a1a24)`:"#1d2b4a,#3b2a5c 55%,#5c2f4e"))+")";
    const alpha=Math.round(number(th?.opacity,.35,1,1)*100), mix=c=>`color-mix(in srgb,${c} ${alpha}%,transparent)`;
    isle.style.background=second?`linear-gradient(${number(th.angle,0,360,90)+90}deg,${mix(base)},${mix(second)})`:mix(base);
    const r=(!setup||big?26:18)*number(th?.roundness,.2,1,1);
    isle.style.borderRadius=shape==="notch"?`0 0 ${r}px ${r}px`:r+"px";
    if(shape==="notch")box.classList.add("notch");
    const edge=colour(th?.borderColor);
    if(edge&&th.borderWidth>0)isle.style.border=`${number(th.borderWidth,0,3,1)}px solid ${edge}`;else if(look.IslandOutline)isle.style.border="1.2px solid #b69cff";
    isle.style.boxShadow=glow?`0 0 22px ${glow}cc`:"0 3px 14px #0008";
    if(typeof th?.font==="string"&&/^[\p{L}\p{N}][\p{L}\p{N} .,'&()+\-]*$/u.test(th.font))isle.style.fontFamily=JSON.stringify(th.font)+",system-ui";
    isle.style.setProperty("--accentColour",accent);
    isle.append(el("i"));
    if(isle.classList.contains("open")){const text=el("div",null,"Midnight Drive");text.append(el("small",null,"Neon Coast"));isle.append(text,el("div","track"),el("div","keys","⏮⏸⏭"))}
    else isle.append(el("span",null,"Midnight Drive"),el("u"));
    box.append(isle);
    if(look.DockEnabled){
      const dock=el("div","dock "+(["toon","slots","dinam"].includes(look.DockStyle)?look.DockStyle:"float")+(look.DockToonDark?" dark":""));
      for(const c of ["#2a2a33","#ffc83d","#8b9cff","#4cc2ff","#ff8a65","#4ade80","#e5e7eb"]){const b=el("b");b.style.background=c;dock.append(b)}
      box.append(dock);
    }
    return box;
  }
  function contents(w){
    const th=w.data.theme, l=w.data.look||{}, list=[];
    if(th){list.push(t(th.color2?"gradient":"colour"));if(th.borderWidth>0)list.push(t("border"));if(colour(th.glow))list.push(t("glow"));if(th.font)list.push(t("font")+th.font)}
    if((th?.shape||l.IslandShape)==="notch")list.push(t("notch"));
    if(l.IslandOutline)list.push(t("outline"));
    for(const k of [l.DockEnabled&&l.DockStyle,l.Pet!==false&&l.PetKind,l.Wallpaper])if(k&&Object.hasOwn(T,k))list.push(t(k));
    if(l.MenuStyle&&l.MenuStyle!=="glass")list.push(t("menus"));
    return list;
  }
  const author=w=>w.author.name||(w.author.username?"@"+w.author.username:t("nobody"));

  async function ask(path,body){
    const r=await fetch(API+"/gallery"+path,body?{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}:undefined);
    if(r.status===404)return null;
    if(!r.ok)throw new Error(r.status);
    return r.json();
  }

  let feed="top",kind="",shown=[],asked=0,current=null,state="loading";
  function card(w){
    const a=el("a","card");a.href="#"+w.id;
    const text=el("div","text"),title=el("b",null,w.title),row=el("div","row");
    if(w.pro)title.append(el("span","pro","PRO"));
    row.append(el("span",null,author(w)),el("span",null,"♥ "+short(w.likes)+"   ↓ "+short(w.installs)));
    text.append(title,row);a.append(desk(w),text);
    return a;
  }
  function draw(){
    $("works").replaceChildren(...shown.map(card));
    $("note").textContent=state?t(state):"";
    if(current)drawWork();
  }
  async function load(more){
    const my=++asked;
    if(!more){shown=[];state="loading";$("more").hidden=true;draw()}
    try{
      const page=await ask(`?feed=${feed}${kind?"&kind="+kind:""}&after=${more?shown.length:0}`);
      if(my!==asked)return;
      shown=shown.concat(page.works);state=shown.length?"":"empty";$("more").hidden=!page.more;
    }catch{if(my!==asked)return;state="offline"}
    draw();
  }
  function drawWork(){
    const w=current;
    $("big").replaceChildren(desk(w,true));
    $("title").textContent=w.title;
    if(w.pro)$("title").append(el("span","pro","PRO"));
    const views=ru()?plural(w.views,"просмотр","просмотра","просмотров"):w.views===1?"view":"views", installs=ru()?plural(w.installs,"установка","установки","установок"):w.installs===1?"install":"installs", likes=ru()?plural(w.likes,"лайк","лайка","лайков"):w.likes===1?"like":"likes";
    $("facts").textContent=[t(Object.keys(w.data.look||{}).length?"setup":"theme"),`${short(w.likes)} ${likes}`,`${short(w.views)} ${views}`,`${short(w.installs)} ${installs}`].join(" · ");
    $("author").textContent=t("by")+author(w);
    $("open").href="dinam://gallery/"+w.id;
    $("chips").replaceChildren(...contents(w).map(c=>el("span",null,c)));
    document.title=w.title+" — DINAM";
  }
  async function route(){
    const id=location.hash.slice(1), one=/^[a-f0-9]{12}$/.test(id);
    $("home").hidden=one;$("work").hidden=!one;current=null;
    scrollTo(0,0);
    if(!one){document.title=document.querySelector(`meta[name=title-${ru()?"ru":"en"}]`).content;if(!shown.length)load();return}
    $("big").replaceChildren();$("chips").replaceChildren();$("title").textContent=t("loading");$("facts").textContent=$("author").textContent="";document.querySelector(".actions").hidden=true;
    let found;
    try{found=await ask("/"+id)}catch{found=undefined}
    if(location.hash.slice(1)!==id)return;
    if(!found){$("title").textContent=t(found===null?"missing":"offline");return}
    current=found.work;document.querySelector(".actions").hidden=false;drawWork();
    // One person — one view. The number lives only in this browser and is not connected to anything.
    let me=localStorage.getItem("galleryVisitor");
    if(!/^[a-f0-9]{32}$/.test(me||"")){me=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("");localStorage.setItem("galleryVisitor",me)}
    ask("/mark",{id,kind:"view",viewer:me}).catch(()=>{});
  }
  const choose=(box,set)=>$(box).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;for(const x of $(box).children)x.classList.toggle("on",x===b);set(b.dataset);load()});
  choose("feeds",d=>feed=d.feed);choose("kinds",d=>kind=d.kind);
  $("more").onclick=()=>load(true);
  addEventListener("hashchange",route);
  document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>setTimeout(draw)));
  route();
})();
