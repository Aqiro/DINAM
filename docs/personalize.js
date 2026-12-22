// Badge card on hover, keyboard focus or tap. One card for the whole page, built on first use.
function createBadgeCard(){
  const tints={founder:"255 200 61",pioneer:"76 168 255",beta:"74 222 128",supporter:"255 107 142",bronze:"246 192 142",silver:"255 255 255",
    gold:"255 241 166",diamond:"127 243 255",ny2027:"127 208 255"};
  let card,owner=null,timer,closed=0;
  function build(){
    card=document.createElement("div");
    card.className="badgeCard";card.hidden=true;card.setAttribute("aria-hidden","true"); // the badge itself is labelled
    card.innerHTML='<div class="badgeStage"><div class="badgeFloor"></div><div class="badgeArt"><i></i><i class="badgeShine"></i></div>'
      +'<b class="badgeSpark"></b><b class="badgeSpark"></b><b class="badgeSpark"></b><b class="badgeSpark"></b></div><p></p><strong></strong>';
    document.body.append(card);
  }
  function show(icon){
    clearTimeout(timer);
    const badge=icon.badge;
    if(!badge||icon.hidden||!icon.isConnected||(owner===icon&&!card.hidden))return;
    if(!card)build();
    owner=icon;
    card.hidden=true;void card.offsetWidth; // restarts the entrance for the next badge
    card.dataset.badge=badge.id;
    card.style.setProperty("--tint",tints[badge.id]);
    card.style.setProperty("--at",badge.at);
    card.querySelector("p").textContent=badge.hint;
    card.querySelector("strong").textContent=badge.name;
    card.hidden=false;
    const at=icon.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight,middle=at.left+at.width/2;
    const left=Math.max(8,Math.min(document.documentElement.clientWidth-w-8,middle-w/2));
    const above=at.top-h-10>=8;
    card.style.left=left+scrollX+"px";
    card.style.top=(above?at.top-h-10:at.bottom+10)+scrollY+"px";
    card.style.transformOrigin=`${middle-left}px ${above?"100%":"0"}`;
  }
  function hide(icon){
    clearTimeout(timer);
    if(!owner||(icon&&icon!==owner))return;
    owner=null;card.hidden=true;closed=Date.now();
  }
  addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
  addEventListener("pointerdown",e=>{if(owner&&!owner.contains(e.target))hide()});
  addEventListener("resize",()=>hide());
  return {
    hide,
    /** Re-rendered while open: gone badges close their card, a new language shows at once. */
    refresh(){
      if(!owner)return;
      const icon=owner;
      if(!icon.isConnected||icon.hidden||!icon.badge)hide();
      else if(card.querySelector("strong").textContent!==icon.badge.name){hide();show(icon)}
    },
    attach(icon){
      icon.addEventListener("pointerenter",e=>{
        if(e.pointerType==="touch")return; // a tap arrives as a click
        clearTimeout(timer);
        timer=setTimeout(()=>show(icon),Date.now()-closed<250?0:120);
      });
      icon.addEventListener("pointerleave",e=>{if(e.pointerType!=="touch")hide(icon);if(!owner)clearTimeout(timer)});
      icon.addEventListener("focus",()=>{if(icon.matches(":focus-visible"))show(icon)});
      icon.addEventListener("blur",()=>hide(icon));
      icon.addEventListener("click",()=>show(icon));
    }
  };
}
// The editor owns an unsaved draft. A language change or focus event must never overwrite it.
window.createProfileEditor = ({T,api,language,current,apply,resetSession})=>{
  const $=id=>document.getElementById(id);
  const form=$("personalize");
  if(!form)return null;
  Object.assign(T.ru,{
    editProfile:"Настроить профиль",nickLabel:"Ник в DINAM",nickHelp:"До 28 символов. Оставьте пустым для исходного имени.",
    usernameLabel:"Уникальный @username",usernameHelp:"3–24 символа: латинские буквы, цифры и _. Начните с буквы. Регистр не важен.",
    username:"Это имя недоступно. Проверьте формат или выберите другое.",username_taken:"Это имя уже занято.",
    usernameFree:"Имя свободно. Сохраните профиль, чтобы занять его.",usernameCheck:"Проверяем имя…",
    usernameRelease:"После сохранения старое имя сможет занять другой человек.",
    usernameOffline:"Сейчас не удалось проверить имя. Попробуем при сохранении.",
    aboutLabel:"О себе",aboutHelp:"До 160 символов, максимум 4 строки.",about:"Сократите описание до 160 символов и 4 строк. Уберите управляющие знаки.",
    favoriteLabel:"Любимый бейдж",noBadges:"Здесь появятся бейджи, полученные в DINAM для Windows. Запустите приложение и обновите страницу.",
    favoriteHelp:"Выберите один из полученных бейджей для показа рядом с ником.",badge_locked:"Бейдж пока недоступен на этом аккаунте.",
    badgeNames:{founder:"Основатель",pioneer:"Первопроходец",beta:"Бета-тестер",supporter:"Поддержал DINAM",bronze:"Бронзовый кристалл",
      silver:"Серебряный кристалл",gold:"Золотой кристалл",diamond:"Алмазный кристалл",ny2027:"Новый год 2027"},
    badgeHints:{founder:"Был с DINAM ещё до 1.4.8",pioneer:"С DINAM с первых версий 1.4.8 – 1.5",beta:"Помогает проверять новые версии",
      supporter:"Оформил DINAM Pro",bronze:"Месяц с DINAM Pro",silver:"3 месяца с DINAM Pro",gold:"Полгода с DINAM Pro",
      diamond:"Год с DINAM Pro",ny2027:"Встретил 2027 год с DINAM"},
    privacyLabel:"Приватность и поиск",privacySummary:"Выберите, что видят друзья и как вас можно найти.",
    privacyHelp:"Выключенные разделы видны только вам. Ник и @username также могут быть видны в заявках. Код друга работает всегда. «Невидимка» скрывает всю активность.",
    privacy:"Проверьте настройки приватности.",privateStatus:"Вы скрыли статус. Друзья не видят вашу активность и время последнего входа.",
    privacyGroups:{identity:"Профиль",style:"Оформление",activity:"Активность",search:"Поиск и Discord"},
    visibility:{name:"Ник",username:"@username",about:"О себе",joined:"Дата регистрации",portrait:"Аватар",cover:"Баннер",frame:"Рамка аватара",
      favorite:"Любимый бейдж",badges:"Коллекция бейджей",pet:"Питомец",accent:"Цвет карточки",days:"Дни с DINAM",
      presence:"Статус в сети",lastSeen:"Последний вход",music:"Музыка",game:"Игра",
      discoverable:"Поиск по @username DINAM",discord:"Ник и аватар Discord",discordSearch:"Поиск по нику Discord"},
    searchHelp:"Для поиска нужен видимый @username. Для поиска по Discord привяжите аккаунт и разрешите показ ника Discord.",
    modeLabel:"Статус",online:"В сети",dnd:"Не беспокоить",invisible:"Невидимка",
    onlineHelp:"Друзья видят вас в сети, когда DINAM запущен.",dndHelp:"Без уведомлений от друзей. Они видят ваш статус.",
    invisibleHelp:"Друзья не видят вашу активность и время последнего входа.",
    imagesLabel:"Изображения",pickPortrait:"Аватар",pickCover:"Баннер",resetPic:"Сбросить",
    imagesHelp:"JPG или PNG до 12 МБ. Обрезка по центру, баннер 4:1.",
    frameLabel:"Рамка аватара",none:"Нет",aurora:"Сияние",sunset:"Закат",glacier:"Лёд",
    frameHelp:"Выбранная рамка появится вокруг аватара.",previewFrame:"Можно примерить любую рамку. Для сохранения нужен Pro, пробный тоже подходит.",
    trialFrame:"Пробный Pro: рамка будет видна до {date}.",trial_over:"Пробный Pro на этом аккаунте закончился. Выберите «Нет», чтобы сохранить остальные изменения.",
    saveProfile:"Сохранить",savingProfile:"Сохраняем…",savedProfile:"Профиль обновлён",image:"Выберите JPG или PNG до 12 МБ и 32 Мп.",
    nickname:"Начните с буквы или цифры. До 28 символов: буквы, цифры, пробел, точка, дефис, апостроф и _. ",
    profile_changed:"Профиль изменён на другом устройстве. Отмените правки и откройте редактор заново.",
    pro_required:"Для сохранения рамки нужен Pro. Выберите «Нет», чтобы сохранить остальные изменения.",
    saveFailed:"Не получилось сохранить профиль. Проверьте подключение и повторите."
  });
  Object.assign(T.en,{
    editProfile:"Edit profile",nickLabel:"DINAM display name",nickHelp:"Up to 28 characters. Leave blank to restore the original name.",
    usernameLabel:"Unique @username",usernameHelp:"3–24 characters. Start with a letter. Use A–Z, numbers or _. Case-insensitive.",
    username:"This username is unavailable. Check the format or try another name.",username_taken:"This username is already taken.",
    usernameFree:"Available. Save your profile to claim it.",usernameCheck:"Checking availability…",
    usernameRelease:"Once saved, your previous username will be available to others.",
    usernameOffline:"Could not check availability. We’ll try again when you save.",
    aboutLabel:"About me",aboutHelp:"Up to 160 characters and 4 lines.",about:"Use up to 160 characters and 4 lines, with no control characters.",
    favoriteLabel:"Favorite badge",noBadges:"Badges earned in DINAM for Windows will appear here. Start the app, then refresh this page.",
    favoriteHelp:"Choose one of your earned badges to show next to your name.",badge_locked:"This badge is not available on your account yet.",
    badgeNames:{founder:"Founder",pioneer:"Pioneer",beta:"Beta tester",supporter:"Supporter",bronze:"Bronze crystal",
      silver:"Silver crystal",gold:"Gold crystal",diamond:"Diamond crystal",ny2027:"New Year 2027"},
    badgeHints:{founder:"Was with DINAM before version 1.4.8",pioneer:"Joined DINAM in versions 1.4.8 – 1.5",beta:"Helps test new versions",
      supporter:"Got DINAM Pro",bronze:"A month with DINAM Pro",silver:"3 months with DINAM Pro",gold:"Half a year with DINAM Pro",
      diamond:"A year with DINAM Pro",ny2027:"Celebrated New Year 2027 with DINAM"},
    privacyLabel:"Privacy and search",privacySummary:"Choose what friends see and how people can find you.",
    privacyHelp:"Only you can see hidden sections. Your display name and @username may also appear in requests. Your friend code always works. Invisible hides all activity.",
    privacy:"Check your privacy settings.",privateStatus:"Your status is private. Your friends can’t see activity or last seen.",
    privacyGroups:{identity:"Profile",style:"Appearance",activity:"Activity",search:"Search and Discord"},
    visibility:{name:"Display name",username:"@username",about:"About me",joined:"Date joined",portrait:"Avatar",cover:"Banner",frame:"Avatar frame",
      favorite:"Favorite badge",badges:"Badge collection",pet:"Pet",accent:"Card color",days:"Days with DINAM",
      presence:"Online status",lastSeen:"Last seen",music:"Music",game:"Game",
      discoverable:"Find me by DINAM @username",discord:"Discord name and avatar",discordSearch:"Find me by Discord username"},
    searchHelp:"To enable search, show your @username. For Discord search, link Discord and make your Discord name visible.",
    modeLabel:"Status",online:"Online",dnd:"Do not disturb",invisible:"Invisible",
    onlineHelp:"Friends see you online when DINAM is running.",dndHelp:"Mute alerts from friends. They can see your status.",
    invisibleHelp:"Hide activity and last seen from friends.",
    imagesLabel:"Images",pickPortrait:"Avatar",pickCover:"Banner",resetPic:"Reset",
    imagesHelp:"JPG or PNG up to 12 MB. Center crop, 4:1 banner.",
    frameLabel:"Avatar frame",none:"None",aurora:"Aurora",sunset:"Sunset",glacier:"Ice",
    frameHelp:"Your selected frame will appear around your avatar.",previewFrame:"Preview any frame. Saving a frame requires Pro; the free trial counts too.",
    trialFrame:"Pro trial: your frame will be visible until {date}.",trial_over:"The Pro trial on this account has ended. Choose None to save the other changes.",
    saveProfile:"Save changes",savingProfile:"Saving…",savedProfile:"Profile updated",image:"Choose a JPG or PNG up to 12 MB and 32 MP.",
    nickname:"Start with a letter or number. Use up to 28 letters, numbers, spaces, periods, hyphens, apostrophes or underscores.",
    profile_changed:"Your profile changed on another device. Cancel and reopen the editor to reload it.",
    pro_required:"Saving a frame requires Pro. Choose None to save the other changes.",
    saveFailed:"Could not save your profile. Check your connection and try again."
  });
  const text=key=>T[language()][key];
  const trialOn=user=>user.trial*1000>Date.now(); // the free trial, started in DINAM for Windows
  let draft=null,pending=false,stale=false;
  const badgeIds=Object.keys(T.en.badgeNames);
  const groups={
    identity:["name","username","about","joined","favorite","badges"],
    style:["portrait","cover","frame","pet","accent","days"],
    activity:["presence","lastSeen","music","game"],
    search:["discoverable","discord","discordSearch"]
  };
  const switches=new Map();
  for(const [key,fields] of Object.entries(groups)){
    const group=document.createElement("fieldset"),title=document.createElement("legend");
    title.dataset.group=key;
    group.append(title);
    for(const field of fields){
      const item=document.createElement("label"),label=document.createElement("span"),input=document.createElement("input");
      input.type="checkbox";input.id="share-"+field;input.setAttribute("role","switch");
      input.onchange=()=>{
        if(!draft?.privacy)return;
        draft.privacy[field]=input.checked;
        if(!draft.privacy.username)draft.privacy.discoverable=false;
        if(!draft.privacy.discord)draft.privacy.discordSearch=false;
        render();
      };
      item.append(label,input);group.append(item);
      switches.set(field,{input,label});
    }
    if(key==="search"){
      const help=document.createElement("small");
      help.dataset.i18n="searchHelp";group.append(help);
    }
    $("privacyControls").append(group);
  }
  function renderPrivacy(){
    const rules=draft.privacy;
    const linked=current().user.provider==="discord";
    for(const title of $("privacyControls").querySelectorAll("legend"))title.textContent=text("privacyGroups")[title.dataset.group];
    for(const [key,{input,label}] of switches){
      label.textContent=text("visibility")[key];
      input.checked=!!rules[key];
      input.disabled=(key==="discoverable"&&(!rules.username||!validUsername()))||
        (key==="discord"&&!linked)||(key==="discordSearch"&&(!linked||!rules.discord))||
        (["lastSeen","music","game"].includes(key)&&(!rules.presence||draft.mode==="invisible"));
    }
  }
  const badgeCard=createBadgeCard();
  badgeCard.attach($("displayFavorite"));
  function setBadge(icon,id){
    icon.hidden=!badgeIds.includes(id);
    if(icon.hidden){
      icon.badge=null;icon.removeAttribute("aria-label");icon.removeAttribute("style");
      return;
    }
    const at=(100*badgeIds.indexOf(id)/(badgeIds.length-1))+"%",name=text("badgeNames")[id],hint=text("badgeHints")[id];
    icon.style.backgroundPositionX=at;
    icon.badge={id,at,name,hint};
    icon.setAttribute("aria-label",`${name}. ${hint}`);
  }
  // The rest of the collection next to the favorite one. Icons are kept while the list is the same: the pointer may be on them.
  function showBadges(earned,favorite){
    const row=$("displayBadges"),ids=badgeIds.filter(id=>earned.includes(id)&&id!==favorite);
    row.hidden=!ids.length;
    if([...row.children].map(x=>x.badge.id).join()!==ids.join())row.replaceChildren(...ids.map(()=>{
      const icon=document.createElement("button");
      icon.type="button";icon.className="badgeIcon";
      badgeCard.attach(icon);
      return icon;
    }));
    ids.forEach((id,i)=>setBadge(row.children[i],id));
    if(earned.length&&!showBadges.ready){showBadges.ready=new Image();showBadges.ready.src="badges-large.png?v=1"} // ready before the first hover
    badgeCard.refresh();
  }
  function buildBadges(earned){
    const choices=$("badgeChoices");
    choices.replaceChildren();
    for(const id of ["",...badgeIds.filter(id=>earned.includes(id))]){
      const button=document.createElement("button");
      button.type="button";button.dataset.badge=id;
      if(id){
        const icon=document.createElement("span");
        icon.className="badgeIcon";icon.setAttribute("aria-hidden","true");
        setBadge(icon,id);button.append(icon);
      }
      button.append(document.createElement("span"));
      button.onclick=()=>{draft.favorite=id||null;render()};
      choices.append(button);
    }
  }
  const rawName=()=>$("username").value.trim();
  const validUsername=()=>/^@?[a-zA-Z][a-zA-Z0-9_]{2,23}$/.test(rawName());
  const username=()=>rawName().replace(/^@/,"").toLowerCase();
  const about=()=>$("about").value.normalize("NFC").trim();
  let checkTimer,checkVersion=0,usernameState="";
  function stopChecking(){
    clearTimeout(checkTimer);++checkVersion;
    usernameState="";$("usernameState").textContent="";
  }
  function checkUsername(){
    stopChecking();
    const version=checkVersion,old=current().user.profile.username;
    if(!rawName()){
      draft.privacy.discoverable=false;
      if(old)usernameState="usernameRelease";
    }else if(!validUsername())usernameState="username";
    else if(old!==username()){
      usernameState="usernameCheck";
      checkTimer=setTimeout(async()=>{
        try{
          const result=await api("/me/username",{username:rawName()});
          if(version!==checkVersion)return;
          usernameState=result.available?"usernameFree":"username_taken";
        }catch(e){
          if(version!==checkVersion)return;
          if(e.message==="auth"){resetSession();$("notice").textContent=text("auth");return}
          usernameState=e.message==="username"?"username":"usernameOffline";
        }
        render();
      },450);
    }
    render();
  }
  const media=new Map();
  function clear(){
    stopChecking();
    draft=null;stale=false;pending=false;form.reset();form.hidden=true;
    for(const record of media.values())if(record.url)URL.revokeObjectURL(record.url);
    media.clear();
    for(const id of ["coverImage","avatar"]){$(id).hidden=true;$(id).removeAttribute("src")}
    $("editNotice").textContent="";
    $("myMode").textContent="";
    $("displayUsername").textContent=$("aboutPreview").textContent="";
    $("badgeChoices").replaceChildren();setBadge($("displayFavorite"),null);showBadges([],null);
    $("privacyPanel").open=false;
    $("portraitRing").dataset.frame="none";
    $("logout").hidden=false;
    form.inert=false;
  }
  function showImage(node,source){
    if(!source){node.removeAttribute("src");node.hidden=true;return}
    node.onload=()=>node.hidden=false;
    node.onerror=()=>node.hidden=true;
    if(node.getAttribute("src")!==source){node.hidden=true;node.src=source}
    else node.hidden=!(node.complete&&node.naturalWidth);
  }
  function photo(field,node,fallback){
    const user=current().user;
    const changed=draft&&Object.hasOwn(draft,field);
    const key=changed?null:user.profile?.[field];
    if(!/^[0-9a-f]{32}$/.test(key)){
      showImage(node,changed&&draft[field]?"data:image/jpeg;base64,"+draft[field]:fallback);
      return;
    }
    const existing=media.get(field);
    if(existing?.key===key){showImage(node,existing.url);return}
    if(existing?.url)URL.revokeObjectURL(existing.url);
    const record={key};
    media.set(field,record);
    showImage(node,null);
    fetch(`${apiRoot}/me/media/${key}`,{headers:{Authorization:`Bearer ${sessionStorage.getItem(sessionKey)}`},
      credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(15000)})
      .then(r=>{if(!r.ok||r.headers.get("content-type")!=="image/jpeg")throw Error();return r.blob()})
      .then(blob=>{
        if(media.get(field)!==record)return;
        record.url=URL.createObjectURL(blob);
        if(current()?.user.profile?.[field]===key&&!(draft&&Object.hasOwn(draft,field)))showImage(node,record.url);
      }).catch(()=>{if(media.get(field)===record)media.delete(field)});
  }
  function render(){
    const user=current()?.user;
    if(!user)return;
    if([T.ru.savedProfile,T.en.savedProfile].includes($("notice").textContent))$("notice").textContent=text("savedProfile");
    const p=draft||user.profile;
    const name=draft?$("nickname").value.trim()||user.profile.originalName:user.name;
    $("displayName").textContent=name;
    const handle=draft&&p.privacy?username():p?.username;
    $("displayUsername").textContent=handle?"@"+handle:"";
    $("displayUsername").hidden=!handle;
    $("aboutPreview").textContent=(draft&&p.privacy?about():p?.about)||"";
    $("aboutPreview").hidden=!$("aboutPreview").textContent;
    setBadge($("displayFavorite"),p?.favorite);
    showBadges(user.profile?.badges||[],p?.favorite);
    $("initial").textContent=Array.from(name)[0]?.toUpperCase()||"D";
    $("editProfile").hidden=!p||!!draft;
    $("logout").hidden=!!draft;
    $("portraitRing").dataset.frame=p?.frame||"none";
    $("myMode").textContent=p?text(p.mode):"";
    $("myMode").dataset.mode=p?.mode||"";
    photo("portrait",$("avatar"),user.avatar?.startsWith("https://cdn.discordapp.com/")?user.avatar:null);
    photo("cover",$("coverImage"),null);
    if(!draft)return;
    for(const b of form.querySelectorAll("button[data-mode],button[data-frame]"))
      b.setAttribute("aria-pressed",String(b.dataset.mode===p.mode||b.dataset.frame===p.frame));
    $("modeHelp").textContent=p.privacy?.presence===false&&p.mode!=="invisible"?text("privateStatus"):text(p.mode+"Help");
    $("frameHelp").textContent=text(user.pro?.active?"frameHelp":!user.trial?"previewFrame":trialOn(user)?"trialFrame":"trial_over")
      .replace("{date}",new Date(user.trial*1000).toLocaleDateString(language(),{day:"numeric",month:"long"}));
    if(!p.privacy)return;
    const n=Array.from(about()).length,excess=n>160||about().split("\n").length>4;
    $("aboutCount").textContent=`${n} / 160`;
    $("about").setAttribute("aria-invalid",String(excess));
    $("aboutCount").classList.toggle("problem",excess);
    $("usernameState").textContent=text(usernameState)||"";
    const invalid=["username","username_taken"].includes(usernameState);
    $("usernameState").classList.toggle("problem",invalid);
    $("username").setAttribute("aria-invalid",String(invalid));
    for(const b of $("badgeChoices").children){
      const id=b.dataset.badge;
      if(id)setBadge(b.firstChild,id);
      b.lastChild.textContent=id?text("badgeNames")[id]:text("none");
      b.setAttribute("aria-pressed",String(id===(p.favorite||"")));
    }
    $("favoriteHelp").textContent=text($("badgeChoices").children.length>1?"favoriteHelp":"noBadges");
    renderPrivacy();
  }
  $("editProfile").onclick=()=>{
    const p=current().user.profile;
    draft={revision:p.revision,frame:p.frame,mode:p.mode};
    for(const el of form.querySelectorAll("[data-extended]"))el.hidden=!p.privacy;
    $("privacyPanel").open=false;
    if(p.privacy){
      draft.privacy={...p.privacy};draft.favorite=p.favorite||null;
      $("username").value=p.username||"";
      $("about").value=p.about||"";
      buildBadges(p.badges||[]);
    }
    $("nickname").placeholder=p.originalName;
    $("nickname").value=p.nickname;
    $("editNotice").textContent=$("notice").textContent="";
    form.hidden=false;render();$("nickname").focus({preventScroll:true});
    $("identity").scrollIntoView({block:"start"});
  };
  $("cancelProfile").onclick=async()=>{
    const wasStale=stale;
    stopChecking();
    draft=null;stale=false;form.reset();form.hidden=true;render();
    if(wasStale)try{const info=await api("/me");if(!draft&&current()?.user.id===info.user.id)apply(info)}catch{}
    $("editProfile").focus({preventScroll:true});
  };
  $("nickname").oninput=render;
  $("username").oninput=checkUsername;
  $("about").oninput=render;
  for(const b of form.querySelectorAll("button[data-mode],button[data-frame]"))b.onclick=()=>{
    if(b.dataset.mode)draft.mode=b.dataset.mode;
    else draft.frame=b.dataset.frame;
    $("editNotice").textContent="";render();
  };
  async function crop(file,isCover){
    if(!["image/png","image/jpeg"].includes(file.type)||file.size>12*1024*1024)throw Error("image");
    const bitmap=await createImageBitmap(file,{imageOrientation:"from-image"});
    try{
      const w=bitmap.width,h=bitmap.height;
      if(!w||!h||w*h>32000000)throw Error("image");
      const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{alpha:false});
      const W=canvas.width=isCover?960:224,H=canvas.height=isCover?240:224,scale=Math.max(W/w,H/h);
      ctx.fillStyle="#191925";ctx.fillRect(0,0,W,H);
      ctx.imageSmoothingQuality="high";
      ctx.drawImage(bitmap,(W-w*scale)/2,(H-h*scale)/2,w*scale,h*scale);
      return canvas.toDataURL("image/jpeg",0.85).split(",")[1];
    }finally{bitmap.close()}
  }
  for(const field of ["portrait","cover"]){
    const suffix=field==="cover"?"Cover":"Portrait",file=$(field+"File");
    $("pick"+suffix).onclick=()=>file.click();
    $("clear"+suffix).onclick=()=>{draft[field]=null;file.value="";render()};
    file.onchange=async()=>{
      const selected=file.files[0],target=draft;
      if(!selected||!target||pending)return;
      file.value="";pending=form.inert=true;
      try{
        const data=await crop(selected,field==="cover");
        if(target!==draft)return;
        draft[field]=data;$("editNotice").textContent="";render();
      }catch{$("editNotice").textContent=text("image")}
      finally{pending=form.inert=false}
    };
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    if(pending||!draft)return;
    const target=draft;
    pending=form.inert=true;
    $("editNotice").textContent=text("savingProfile");
    try{
      const {user}=current();
      if(draft.frame!=="none"&&!user.pro?.active&&!trialOn(user))throw Error(user.trial?"trial_over":"pro_required");
      if(draft.privacy){
        if(rawName()&&!validUsername())throw Error("username");
        if($("about").getAttribute("aria-invalid")==="true")throw Error("about");
        draft.username=rawName();draft.about=about();
      }
      const next=await api("/me/profile",{...draft,nickname:$("nickname").value});
      if(target!==draft)return;
      stopChecking();
      draft=null;form.reset();form.hidden=true;
      apply(next);
      $("notice").textContent=text("savedProfile");
      $("identity").scrollIntoView({block:"center"});
    }catch(error){
      if(target!==draft)return;
      if(error.message==="auth"){resetSession();$("notice").textContent=text("auth");return}
      if(["profile_changed","badge_locked"].includes(error.message))stale=true;
      if(["username_taken","username"].includes(error.message)){stopChecking();usernameState=error.message;render()}
      $("editNotice").textContent=text(error.message)||text("saveFailed");
    }finally{pending=form.inert=false}
  };
  // Saved on another device while this draft is open (real-time signal):
  // keep the draft, warn now, and reload on Cancel.
  function remoteChanged(revision){
    if(!draft||pending||revision===draft.revision)return;
    stale=true;
    $("editNotice").textContent=text("profile_changed");
  }
  return {render,clear,remoteChanged,get editing(){return !!draft}};
};
