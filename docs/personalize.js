// The editor owns an unsaved draft. A language change or focus event must never overwrite it.
window.createProfileEditor = ({T,api,language,current,apply,resetSession})=>{
  const $=id=>document.getElementById(id);
  const form=$("personalize");
  if(!form)return null;
  Object.assign(T.ru,{
    editProfile:"Настроить профиль",nickLabel:"Ник в DINAM",nickHelp:"До 28 символов. Оставьте пустым для исходного имени.",
    modeLabel:"Статус",online:"В сети",dnd:"Не беспокоить",invisible:"Невидимка",
    onlineHelp:"Друзья видят вас в сети, когда DINAM запущен.",dndHelp:"Без уведомлений от друзей. Они видят ваш статус.",
    invisibleHelp:"Друзья не видят вашу активность и время последнего входа.",
    imagesLabel:"Изображения",pickPortrait:"Аватар",pickCover:"Баннер",resetPic:"Сбросить",
    imagesHelp:"JPG или PNG до 12 МБ. Обрезка по центру, баннер 4:1. Видно друзьям.",
    frameLabel:"Рамка аватара",none:"Нет",aurora:"Сияние",sunset:"Закат",glacier:"Лёд",
    frameHelp:"Анимацию видят и ваши друзья.",previewFrame:"Можно примерить любую рамку. Для сохранения нужен Pro на аккаунте.",
    saveProfile:"Сохранить",savingProfile:"Сохраняем…",savedProfile:"Профиль обновлён",image:"Выберите JPG или PNG до 12 МБ и 32 Мп.",
    nickname:"Начните с буквы или цифры. До 28 символов: буквы, цифры, пробел, точка, дефис, апостроф и _. ",
    profile_changed:"Профиль изменён на другом устройстве. Отмените правки и откройте редактор заново.",
    pro_required:"Для сохранения рамки нужен Pro. Выберите «Нет», чтобы сохранить остальные изменения.",
    saveFailed:"Не получилось сохранить профиль. Проверьте подключение и повторите."
  });
  Object.assign(T.en,{
    editProfile:"Edit profile",nickLabel:"DINAM display name",nickHelp:"Up to 28 characters. Leave blank to restore the original name.",
    modeLabel:"Status",online:"Online",dnd:"Do not disturb",invisible:"Invisible",
    onlineHelp:"Friends see you online when DINAM is running.",dndHelp:"Mute alerts from friends. They can see your status.",
    invisibleHelp:"Hide activity and last seen from friends.",
    imagesLabel:"Images",pickPortrait:"Avatar",pickCover:"Banner",resetPic:"Reset",
    imagesHelp:"JPG or PNG up to 12 MB. Center crop, 4:1 banner. Visible to friends.",
    frameLabel:"Avatar frame",none:"None",aurora:"Aurora",sunset:"Sunset",glacier:"Ice",
    frameHelp:"Friends can see your animated frame.",previewFrame:"Preview any frame. Saving a frame requires Pro on your account.",
    saveProfile:"Save changes",savingProfile:"Saving…",savedProfile:"Profile updated",image:"Choose a JPG or PNG up to 12 MB and 32 MP.",
    nickname:"Start with a letter or number. Use up to 28 letters, numbers, spaces, periods, hyphens, apostrophes or underscores.",
    profile_changed:"Your profile changed on another device. Cancel and reopen the editor to reload it.",
    pro_required:"Saving a frame requires Pro. Choose None to save the other changes.",
    saveFailed:"Could not save your profile. Check your connection and try again."
  });
  const text=key=>T[language()][key];
  let draft=null,pending=false,stale=false;
  const media=new Map();
  function clear(){
    draft=null;stale=false;pending=false;form.reset();form.hidden=true;
    for(const record of media.values())if(record.url)URL.revokeObjectURL(record.url);
    media.clear();
    for(const id of ["coverImage","avatar"]){$(id).hidden=true;$(id).removeAttribute("src")}
    $("editNotice").textContent="";
    $("myMode").textContent="";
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
    const p=draft||user.profile;
    const name=draft?$("nickname").value.trim()||user.profile.originalName:user.name;
    $("displayName").textContent=name;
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
    $("modeHelp").textContent=text(p.mode+"Help");
    $("frameHelp").textContent=text(user.pro?.active?"frameHelp":"previewFrame");
  }
  $("editProfile").onclick=()=>{
    const p=current().user.profile;
    draft={revision:p.revision,frame:p.frame,mode:p.mode};
    $("nickname").placeholder=p.originalName;
    $("nickname").value=p.nickname;
    $("editNotice").textContent=$("notice").textContent="";
    form.hidden=false;render();$("nickname").focus({preventScroll:true});
    $("identity").scrollIntoView({block:"start"});
  };
  $("cancelProfile").onclick=async()=>{
    const wasStale=stale;
    draft=null;stale=false;form.hidden=true;render();
    if(wasStale)try{const info=await api("/me");if(!draft&&current()?.user.id===info.user.id)apply(info)}catch{}
    $("editProfile").focus({preventScroll:true});
  };
  $("nickname").oninput=render;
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
      if(draft.frame!=="none"&&!current().user.pro?.active)throw Error("pro_required");
      const next=await api("/me/profile",{...draft,nickname:$("nickname").value});
      if(target!==draft)return;
      draft=null;form.hidden=true;
      apply(next);
      $("notice").textContent=text("savedProfile");
      $("identity").scrollIntoView({block:"center"});
    }catch(error){
      if(error.message==="auth"){resetSession();$("notice").textContent=text("auth");return}
      if(error.message==="profile_changed")stale=true;
      $("editNotice").textContent=text(error.message)||text("saveFailed");
    }finally{pending=form.inert=false}
  };
  return {render,clear,get editing(){return !!draft}};
};
