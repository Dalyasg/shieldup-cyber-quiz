/* ShieldUp · Dalia Alotibi */
/* Question bank: [question, [options], correctIndex, why] in EN and AR */
const BANK=[
{en:["An email from 'IT Support' asks you to confirm your password via a link. What do you do?",["Click and confirm quickly","Reply with the password","Report it as phishing","Forward it to colleagues"],2,"Legitimate IT teams never ask for passwords by email. Report it."],
 ar:["رسالة من «الدعم الفني» تطلب تأكيد كلمة المرور عبر رابط. ماذا تفعل؟",["أضغط الرابط وأؤكد بسرعة","أرد بكلمة المرور","أبلّغ عنها كتصيّد","أعيد إرسالها للزملاء"],2,"فرق التقنية الحقيقية لا تطلب كلمة المرور بالبريد أبداً. بلّغ عنها."]},
{en:["Which password is the strongest?",["Riyadh2024","P@ssw0rd","coffee-lantern-orbit-71","12345678"],2,"Long passphrases of random words beat short 'clever' passwords."],
 ar:["أي كلمة مرور هي الأقوى؟",["Riyadh2024","P@ssw0rd","coffee-lantern-orbit-71","12345678"],2,"العبارات الطويلة من كلمات عشوائية أقوى من الكلمات القصيرة «الذكية»."]},
{en:["What does MFA add?",["A faster login","A second proof of identity","A stronger Wi-Fi","Free storage"],1,"MFA requires something extra (an app code, key, or biometric) beyond the password."],
 ar:["ماذا يضيف التحقق متعدد العوامل (MFA)؟",["دخول أسرع","إثبات هوية إضافي","واي فاي أقوى","مساحة تخزين مجانية"],1,"يتطلب MFA شيئاً إضافياً (رمز تطبيق أو مفتاح أو بصمة) غير كلمة المرور."]},
{en:["You find a USB drive in the parking lot. Best action?",["Plug it in to find the owner","Give it to IT/security","Format it and keep it","Plug it into a home PC"],1,"Unknown USB drives can carry malware. Hand it to security."],
 ar:["وجدت فلاشة في المواقف. ما التصرف الأفضل؟",["أشبكها لأعرف صاحبها","أسلّمها لقسم التقنية/الأمن","أهيئها وأحتفظ بها","أشبكها في جهاز البيت"],1,"الفلاشات المجهولة قد تحمل برمجيات خبيثة. سلّمها للأمن."]},
{en:["Public café Wi-Fi: what is safest for work?",["Use it normally","Use a VPN or mobile hotspot","Disable the firewall","Share files openly"],1,"Open networks can be monitored. A VPN or your own hotspot protects traffic."],
 ar:["واي فاي مقهى عام: ما الأكثر أماناً للعمل؟",["أستخدمه عادي","أستخدم VPN أو نقطة اتصال الجوال","أطفئ الجدار الناري","أشارك الملفات بشكل مفتوح"],1,"الشبكات المفتوحة قابلة للمراقبة، والـVPN أو نقطة اتصالك تحمي البيانات."]},
{en:["Ransomware usually…",["Speeds up the PC","Encrypts files and demands payment","Updates Windows","Cleans viruses"],1,"Ransomware locks data and demands a ransom. Backups are the best defense."],
 ar:["برامج الفدية عادةً…",["تسرّع الجهاز","تشفّر الملفات وتطلب مبلغاً","تحدّث الويندوز","تنظف الفيروسات"],1,"تقفل برامج الفدية البيانات وتطلب فدية، والنسخ الاحتياطي أفضل حماية."]},
{en:["A caller says he is your manager and needs a file urgently. This could be…",["Social engineering","A firewall test","A software update","Normal backup"],0,"Urgency + authority is a classic social-engineering pattern. Verify first."],
 ar:["متصل يقول إنه مديرك ويحتاج ملفاً بشكل عاجل. قد يكون هذا…",["هندسة اجتماعية","اختبار جدار ناري","تحديث برنامج","نسخ احتياطي عادي"],0,"الاستعجال + ادعاء السلطة نمط كلاسيكي للهندسة الاجتماعية. تحقق أولاً."]},
{en:["Why install updates quickly?",["New icons","They patch security holes","They free RAM","They are optional"],1,"Most updates fix known vulnerabilities that attackers already exploit."],
 ar:["لماذا نثبّت التحديثات بسرعة؟",["أيقونات جديدة","لأنها تسد ثغرات أمنية","لتفريغ الذاكرة","لأنها اختيارية"],1,"أغلب التحديثات تصلح ثغرات معروفة يستغلها المهاجمون."]},
{en:["The 3-2-1 backup rule means…",["3 copies, 2 media, 1 off-site","3 passwords, 2 users, 1 admin","Back up 3 times a day","3 clouds, 2 USBs, 1 PC"],0,"Keep 3 copies on 2 different media with 1 stored off-site."],
 ar:["قاعدة النسخ الاحتياطي 3-2-1 تعني…",["٣ نسخ، وسيطان، ونسخة خارج الموقع","٣ كلمات مرور، مستخدمان، ومدير","نسخ ٣ مرات يومياً","٣ سحابات، فلاشتان، وجهاز"],0,"احتفظ بـ٣ نسخ على وسيطين مختلفين، وواحدة خارج الموقع."]},
{en:["Which URL is suspicious?",["https://www.moe.gov.sa","https://login.micros0ft-support.co","https://github.com","https://www.my.gov.sa"],1,"Look-alike domains (0 instead of o, extra words) are common phishing tricks."],
 ar:["أي رابط مشبوه؟",["https://www.moe.gov.sa","https://login.micros0ft-support.co","https://github.com","https://www.my.gov.sa"],1,"النطاقات المقلّدة (0 بدل o، كلمات زائدة) حيلة تصيد شائعة."]},
{en:["Leaving your PC unlocked when you step away is a risk because…",["It wastes power","Anyone can act as you","It slows Wi-Fi","It deletes files"],1,"Lock with Win+L / Ctrl+Cmd+Q. Your session is your identity."],
 ar:["ترك جهازك مفتوحاً عند الابتعاد خطر لأن…",["يستهلك كهرباء","أي شخص يقدر يتصرف باسمك","يبطّئ الواي فاي","يحذف الملفات"],1,"اقفل بـ Win+L أو Ctrl+Cmd+Q، فجلستك هي هويتك."]},
{en:["Least privilege means users get…",["All admin rights","Only the access they need","No access at all","Shared accounts"],1,"Limiting access limits damage if an account is compromised."],
 ar:["مبدأ أقل الصلاحيات يعني أن المستخدم يحصل على…",["كل صلاحيات المدير","الصلاحيات التي يحتاجها فقط","لا صلاحيات أبداً","حسابات مشتركة"],1,"تقليل الصلاحيات يقلل الضرر إذا اختُرق الحساب."]}
];
const N=BANK.length,SEC=20,$=id=>document.getElementById(id);
const ring=$("ring");
for(let i=0;i<N;i++){const a0=(i/N)*2*Math.PI-Math.PI/2+.04,a1=((i+1)/N)*2*Math.PI-Math.PI/2-.04,R=100,r=70;
 const p=(a,rr)=>`${(Math.cos(a)*rr).toFixed(2)} ${(Math.sin(a)*rr).toFixed(2)}`;
 const s=document.createElementNS("http://www.w3.org/2000/svg","path");
 s.setAttribute("d",`M${p(a0,R)} A${R} ${R} 0 0 1 ${p(a1,R)} L${p(a1,r)} A${r} ${r} 0 0 0 ${p(a0,r)}Z`);s.setAttribute("class","seg");ring.appendChild(s);}
const segs=[...ring.querySelectorAll(".seg")];
let order=[],i=0,score=0,streak=0,best=0,tm=null,left=SEC,locked=false;
function shuffle(a){for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function start(){order=shuffle([...Array(N).keys()]);i=score=streak=best=0;segs.forEach(s=>s.setAttribute("class","seg"));$("pct").textContent="0%";
 $("intro").hidden=$("end").hidden=true;$("game").hidden=false;show();}
function show(){locked=false;const q=BANK[order[i]][LANG];$("count").textContent=`${t("of")} ${i+1}/${N}`;$("streak").textContent=streak;
 $("q").textContent=q[0];$("q").classList.remove("fade");void $("q").offsetWidth;$("q").classList.add("fade");
 $("opts").innerHTML="";q[1].forEach((o,k)=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>pick(k);$("opts").appendChild(b)});
 $("why").hidden=$("next").hidden=true;left=SEC;tick();clearInterval(tm);tm=setInterval(()=>{left-=.1;tick();if(left<=0)pick(-1)},100);}
function tick(){$("timer").style.width=Math.max(0,left/SEC*100)+"%"}
function pick(k){if(locked)return;locked=true;clearInterval(tm);const q=BANK[order[i]][LANG],btns=[...$("opts").children];
 btns[q[2]].classList.add("good");
 if(k===q[2]){score++;streak++;best=Math.max(best,streak);segs[i].classList.add("on")}
 else{streak=0;if(k>=0)btns[k].classList.add("bad");segs[i].classList.add("hit");$("shieldBox").classList.remove("shake");void $("shieldBox").offsetWidth;$("shieldBox").classList.add("shake")}
 $("pct").textContent=Math.round(score/N*100)+"%";$("streak").textContent=streak;
 $("why").textContent=(k<0?t("timeout")+" ":"")+q[3];$("why").hidden=false;$("next").hidden=false;}
$("next").onclick=()=>{i++;i<N?show():finish()};
function finish(){$("game").hidden=true;$("end").hidden=false;const r=score>=11?"r3":score>=8?"r2":score>=5?"r1":"r0";
 $("rank").textContent="🛡️ "+t(r);$("sum").textContent=t("sum").replace("{n}",score).replace("{s}",best);}
$("start").onclick=start;$("again").onclick=start;
function onLang(){if(!$("game").hidden&&!locked)show();if(!$("end").hidden)finish();}

applyLang();
