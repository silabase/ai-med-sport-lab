const langBtn=document.getElementById("langBtn");
const menuBtn=document.getElementById("menuBtn");
const mainNav=document.getElementById("mainNav");
const topbar=document.querySelector(".topbar");
function closeMenu(){
 if(topbar)topbar.classList.remove("nav-open");
 if(menuBtn)menuBtn.setAttribute("aria-expanded","false");
}
function setLang(lang){
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.querySelectorAll("[data-en][data-fa]").forEach(el=>{el.textContent=el.dataset[lang];});
 if(langBtn)langBtn.textContent=lang==="fa"?"English":"فارسی";
 if(mainNav)mainNav.setAttribute("aria-label",lang==="fa"?"پیمایش اصلی":"Main navigation");
 document.title=lang==="fa"?"AI MED & SPORT LAB | نسخه نمایشی":"AI MED & SPORT LAB | Public Demo";
}
if(langBtn){let current="en";langBtn.addEventListener("click",()=>{current=current==="en"?"fa":"en";setLang(current);closeMenu();});}
if(menuBtn&&topbar){
 menuBtn.addEventListener("click",()=>{
  const open=topbar.classList.toggle("nav-open");
  menuBtn.setAttribute("aria-expanded",String(open));
 });
}
if(mainNav)mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
