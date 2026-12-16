/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["ShieldUp","درعك السيبراني"],
lead:["Every correct answer charges one segment of your shield. Answer fast, keep your streak, and reach 100% protection.","كل إجابة صحيحة تشحن جزءاً من درعك. جاوب بسرعة، حافظ على سلسلتك، ووصّل حمايتك إلى ١٠٠٪."],
power:["shield power","قوة الدرع"],
how:["12 questions · 20 seconds each · learn why after every answer.","١٢ سؤالاً · ٢٠ ثانية لكل سؤال · تعرف على السبب بعد كل إجابة."],
start:["Start mission","ابدأ المهمة"],next:["Next","التالي"],again:["Play again","العب مرة أخرى"],
of:["Question","سؤال"],timeout:["Time's up!","انتهى الوقت!"],
r0:["Recruit","مجنّد"],r1:["Defender","مدافع"],r2:["Guardian","حارس"],r3:["Cyber Shield Master","سيد الدرع السيبراني"],
sum:["You protected {n} of 12 segments. Best streak: {s}.","حميت {n} من ١٢ جزءاً. أفضل سلسلة: {s}."],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
