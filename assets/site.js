const langBtn=document.getElementById("langBtn");
function setLang(lang){
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.querySelectorAll("[data-en][data-fa]").forEach(el=>{el.textContent=el.dataset[lang];});
 if(langBtn)langBtn.textContent=lang==="fa"?"English":"فارسی";
 document.title=lang==="fa"?"AI MED & SPORT LAB | نسخه نمایشی":"AI MED & SPORT LAB | Public Demo";
}
if(langBtn){let current="en";langBtn.addEventListener("click",()=>{current=current==="en"?"fa":"en";setLang(current);});}
