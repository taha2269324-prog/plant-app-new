/* المركز الزراعي لوقاية النبات - المغازي، وسط قطاع غزة
   إعدادات الخادم: ضع عنوان مشروع Supabase والمفتاح العام هنا */
   const CFG={url:"https://evnoilxwxvonzdpggefy.supabase.co",key:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2bm9pbHh3eHZvbnpkcGdnZWZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwODcyMTAsImV4cCI6MjExMjY2MzIxMH0.MaPI7OB7f32orJCzyP8sZH4EBxRjgio7zE9pmxY4Zho"};

const CONTACT={phone:"0567172500"};
const crops=["طماطم","خيار","فراولة","زيتون","حمضيات","نخيل","قمح وشعير"];
const P=[
{n:"حافرة أوراق الطماطم (توتا أبسولوتا)",c:["طماطم"],t:"pest",s:"أنفاق متعرجة شفافة في الأوراق، وثقوب في الثمار الخضراء، وبراز أسود صغير.",w:["تغطية فتحات البيت بشباك ضيقة ومصائد فرمونية لمراقبة الأعداد","إزالة الأوراق المصابة وبقايا المحصول بعد الموسم","رش بكتيريا Bt أو مبيد مسجّل عند بداية الإصابة حسب الملصق، وبالتناوب بين المجموعات"]},
{n:"الذبابة البيضاء وفيروس تجعد الأوراق",c:["طماطم","خيار"],t:"pest",s:"حشرات بيضاء صغيرة أسفل الورقة تطير عند الهز، وندوة عسلية لزجة، واصفرار وتجعد وتقزم النبات (فيروس).",w:["شباك على الفتحات وبابان للدخول","مصائد لاصقة صفراء وتنظيف الأعشاب حول البيت","الشتلات يجب أن تكون سليمة، وأزل النبات المصاب بالفيروس فوراً لأنه لا علاج له","صابون زراعي أو زيت معتمد عند الحاجة"]},
{n:"اللفحة المتأخرة",c:["طماطم"],t:"dis",s:"بقع بنية مائية على الأوراق والسيقان تتسع بسرعة، وزغب أبيض أسفل الورقة في الرطوبة، وتعفّن الثمار.",w:["تهوية جيدة وتجنب الري بالرش وتبليل الأوراق","إزالة الأجزاء المصابة وعدم تركها في الحقل","رش وقائي بمبيد نحاسي قبل الأجواء الرطبة الباردة، وتدخّل علاجي بمبيد مسجّل حسب الملصق"]},
{n:"البياض الدقيقي",c:["طماطم","خيار"],t:"dis",s:"غبار أبيض دقيق على سطح الورقة يشبه الطحين، ثم اصفرار وجفاف الورقة.",w:["تهوية وتقليل الكثافة وتجنب الزيادة في التسميد الآزوتي","كبريت زراعي وقائي (لا يُستخدم في الحر الشديد)","مبيد فطري مسجّل عند الحاجة بالتناوب"]},
{n:"البياض الزغبي",c:["خيار"],t:"dis",s:"بقع صفراء زاوية على أعلى الورقة تحدّها العروق، وزغب رمادي بنفسجي أسفلها في الجو الرطب.",w:["خفض الرطوبة بالتهوية والري صباحاً","إزالة الأوراق المصابة","رش وقائي مبكر عند ملاحظة أول البقع"]},
{n:"العنكبوت الأحمر (الأكاروس)",c:["خيار","طماطم","فراولة"],t:"pest",s:"نقاط صفراء صغيرة على الأوراق، وخيوط حريرية رفيعة أسفلها، ويشتدّ في الحر والجفاف.",w:["رفع الرطوبة قليلاً ورش الماء على الأوراق السفلية","الحفاظ على الأعداء الحيوية وتقليل المبيدات الواسعة الطيف","مبيد أكاروسي مسجّل عند الحاجة وبالتناوب"]},
{n:"العفن الرمادي (البوترايتس)",c:["فراولة","طماطم","خيار"],t:"dis",s:"عفن بني طري على الثمار مع غبار رمادي، يشتد في الرطوبة العالية والبرودة.",w:["قطف الثمار المصابة فوراً وإبعادها عن الحقل","تهوية وري بالتنقيط وتغطية التربة تحت الثمار","عدم ترك الثمار ناضجة طويلاً"]},
{n:"ذبول الفيوزاريوم",c:["طماطم","خيار"],t:"dis",s:"اصفرار وذبول أوراق جهة واحدة من النبات، وعند قطع الساق ترى عروقاً بنية.",w:["تشميس التربة ومنع انتقال تربة الحقل المصاب","أصناف مقاومة أو شتلات مطعّمة","تناوب المحاصيل وإزالة النباتات المصابة"]},
{n:"نيماتودا تعقّد الجذور",c:["طماطم","خيار"],t:"pest",s:"عقد وانتفاخات على الجذور، وضعف ونقص نمو وذبول وقت الحر رغم توفر الماء.",w:["تشميس التربة صيفاً وتناوب مع محاصيل غير عائلة","أصول مقاومة (تطعيم) وتوسيع التربة بمادة عضوية","اقلع الجذور بعد الموسم ولا تتركها في الأرض"]},
{n:"الهالوك (النبات الطفيلي)",c:["طماطم","قمح وشعير"],t:"pest",s:"براعم لحمية صفراء أو بنية تخرج من التربة قرب جذور المحصول وتضعفه.",w:["اقتلعه قبل إزهاره وتكوين البذور واحرقه","تناوب مع محاصيل لا يصيبها","نظافة المعدات وعدم نقل التربة"]},
{n:"ذبابة ثمار الزيتون",c:["زيتون"],t:"pest",s:"ثقوب صغيرة في الثمار، وسقوط مبكر، وزيادة حموضة الزيت.",w:["مصائد جذب غذائية وجمع الثمار الساقطة","القطاف المبكر عند الإصابة العالية","رش الطُّعم حسب توصيات المرشد وفي وقت الطيران"]},
{n:"عين الطاووس",c:["زيتون"],t:"dis",s:"بقع دائرية داكنة بهالة صفراء على الأوراق، ثم سقوط الأوراق.",w:["تقليم لتحسين التهوية وجمع الأوراق الساقطة","رش نحاسي بعد الأمطار الخريفية حسب الملصق"]},
{n:"ذبابة فاكهة البحر المتوسط",c:["حمضيات"],t:"pest",s:"نقطة صغيرة في القشرة ثم تعفّن الثمرة ووجود يرقات بيضاء داخلها.",w:["مصائد جذب والتخلص من الثمار الساقطة والمصابة بدفنها عميقاً","قطف مبكر للثمار الناضجة","نظافة الحقل وعدم ترك الفاكهة الفاسدة"]},
{n:"صانعة أنفاق أوراق الحمضيات",c:["حمضيات"],t:"pest",s:"أنفاق فضية متعرجة في الأوراق الغضة والتواؤها، وتؤثر في الشتلات الصغيرة.",w:["حماية الأعداء الحيوية","تقليم الأفرع المصابة بشدة والمحافظة على الري والتسميد المتوازن","رش مسجّل فقط للأشجار الصغيرة عند الحاجة"]},
{n:"سوسة النخيل الحمراء",c:["نخيل"],t:"pest",s:"ثقوب في الجذع، وسائل بني برائحة تخمّر، وانحناء قلب النخلة، وسماع صوت مضغ.",w:["أبلغ المركز الزراعي فوراً ولا تقلّم النخلة المصابة في موسم الطيران","تجنّب الجروح في الجذع والتقليم غير الضروري","اتّبع تعليمات الجهات الرسمية للمعالجة والإزالة"]},
{n:"الصدأ الأصفر (القمح والشعير)",c:["قمح وشعير"],t:"dis",s:"خطوط صفراء برتقالية مسحوقية على الأوراق في الشتاء الرطب.",w:["أصناف مقاومة وزراعة مبكرة","مراقبة الحقل مبكراً بعد الأمطار","مبيد فطري مسجّل عند بدء الإصابة"]},
{n:"المنّ (حشرة المنّ)",c:["طماطم","خيار","فراولة","قمح وشعير","حمضيات"],t:"pest",s:"حشرات صغيرة خضراء أو سوداء على البراعم الغضة، وندوة عسلية ونمل كثير، وتجعّد الأوراق.",w:["غسلها بالماء أو رش الصابون الزراعي","حماية الأعداء الحيوية مثل أبو العيد","مبيد مسجّل فقط عند الإصابة الشديدة"]}
];
const CAL=[["طماطم","أغسطس–سبتمبر، وكانون الثاني–شباط","بعد حوالي 3 أشهر من الزراعة"],["خيار","سبتمبر، وفبراير","بعد 6–8 أسابيع"],["فراولة","سبتمبر–أكتوبر (شتلات)","ديسمبر–أبريل"],["قمح وشعير","نوفمبر–ديسمبر","أبريل–مايو"],["زيتون","—","قطاف أكتوبر–ديسمبر، تقليم بعد القطاف"],["حمضيات","—","قطاف نوفمبر–مارس"],["نخيل","—","تقليم ومراقبة السوسة طوال العام"]];
const $=s=>document.querySelector(s);let crop="الكل";
const chips=["الكل",...crops];
$("#chips").innerHTML=chips.map(c=>`<button class="chip" aria-pressed="${c==="الكل"}">${c}</button>`).join("");
$("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;crop=b.textContent;document.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));render()};
$("#q").oninput=render;
function render(){const q=$("#q").value.trim();
const r=P.filter(p=>(crop==="الكل"||p.c.includes(crop))&&(!q||(p.n+p.s+p.c.join(" ")+p.w.join(" ")).includes(q)));
$("#list").innerHTML=r.length?r.map(p=>`<details><summary><div style="flex:1"><b>${p.n}</b><div class="crop">${p.c.join("، ")}</div></div><span class="tag ${p.t}">${p.t==="pest"?"آفة":"مرض"}</span></summary><div class="body"><h4>الأعراض</h4><p>${p.s}</p><h4>الوقاية والعلاج</h4><ul>${p.w.map(x=>`<li>${x}</li>`).join("")}</ul></div></details>`).join(""):'<div class="empty">لا توجد نتائج. جرّب كلمة أخرى أو اسأل المرشد.</div>'}
render();
$("#cal").innerHTML=CAL.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");
$("#a-crop").innerHTML=crops.concat(["محصول آخر"]).map(c=>`<option>${c}</option>`).join("");
$("#a-copy").onclick=async()=>{const t=`الاسم: ${U?U.name:"—"}\nالجوال: ${U?U.phone:"—"}\nالمحصول: ${$("#a-crop").value}\nمكان المشكلة: ${$("#a-part").value}\nمنذ: ${$("#a-days").value}\nالوصف: ${$("#a-txt").value||"—"}`;
try{await navigator.clipboard.writeText(t);$("#a-msg").textContent="تم النسخ. أرسله مع صورة للنبات."}catch(e){$("#a-msg").textContent="انسخ النص يدوياً:\n"+t}};
document.querySelector("nav").onclick=e=>{const b=e.target.closest("button");if(!b)return;
document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-selected",x===b));
document.querySelectorAll("main>section").forEach(s=>s.hidden=s.id!=="t-"+b.dataset.t);scrollTo(0,0)};
let U=null,up=false;
const sb=(CFG.url&&CFG.key&&window.supabase)?window.supabase.createClient(CFG.url,CFG.key):null;
$("#u-crop").innerHTML=crops.concat(["أخرى"]).map(c=>`<option>${c}</option>`).join("");
function mode(m){up=m;$("#s-in").setAttribute("aria-selected",!m);$("#s-up").setAttribute("aria-selected",m);$("#up-only").hidden=!m;$("#up-only2").hidden=!m;$("#go").textContent=m?"إنشاء الحساب":"دخول";$("#err").textContent="";$("#pw").autocomplete=m?"new-password":"current-password"}
function enter(u){U=u;document.body.classList.remove("locked");$("#hello").textContent="أهلاً "+u.name.split(" ")[0]+"، تعرّف على المشكلة واعرف الحل";scrollTo(0,0)}
$("#s-in").onclick=()=>mode(false);$("#s-up").onclick=()=>mode(true);
const em=ph=>ph+"@farmers.example.com";
const norm=v=>v.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g,"");
const prof=u=>{const m=u.user_metadata||{};return{id:u.id,name:m.name||"مزارع",phone:m.phone||"",town:m.town||"",crop:m.crop||""}};
$("#form").onsubmit=async e=>{e.preventDefault();const err=m=>{$("#err").textContent=m};
if(!sb)return err("لم يتم ربط الخادم بعد. أضف عنوان ومفتاح Supabase في CFG.");
const ph=norm($("#ph").value),pw=$("#pw").value;
if(!/^05\d{8}$/.test(ph))return err("اكتب رقم جوال صحيح من 10 أرقام يبدأ بـ 05");
if(pw.length<6)return err("كلمة المرور 6 أحرف أو أرقام على الأقل");
const nm=$("#nm").value.trim();
if(up){if(nm.length<3)return err("اكتب اسمك الكامل");if(pw!==$("#pw2").value)return err("كلمتا المرور غير متطابقتين")}
$("#go").disabled=true;
try{
if(up){const {data,error}=await sb.auth.signUp({email:em(ph),password:pw,options:{data:{name:nm,phone:ph,town:$("#tw").value.trim(),crop:$("#u-crop").value}}});
if(error)throw error;
if(!data.session)return err("تم إنشاء الحساب لكنه يحتاج تفعيلاً. أوقف خيار تأكيد البريد في إعدادات Supabase.");
enter(prof(data.user))}
else{const {data,error}=await sb.auth.signInWithPassword({email:em(ph),password:pw});if(error)throw error;enter(prof(data.user))}
}catch(x){const m=(x.message||"").toLowerCase();err(m.includes("already")?"هذا الرقم مسجّل من قبل. سجّل الدخول.":m.includes("invalid login")?"الرقم أو كلمة المرور غير صحيحة":"تعذّر الاتصال. تأكد من الإنترنت وحاول مرة أخرى.")}
finally{$("#go").disabled=false}};
$("#out").onclick=async()=>{try{if(sb)await sb.auth.signOut()}catch(e){}U=null;$("#form").reset();mode(false);document.body.classList.add("locked");scrollTo(0,0)};
if(sb)sb.auth.getSession().then(({data})=>{if(data.session)enter(prof(data.session.user))});

const WA="972592269324";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const OPT=crops.concat(["أخرى"]).map(c=>`<option>${c}</option>`).join("");
$("#fc").innerHTML=OPT;$("#ac-crop").innerHTML=OPT;
const qt=()=>`المركز الزراعي لوقاية النبات\nالاسم: ${U?U.name:"—"}\nالجوال: ${U?U.phone:"—"}\nالبلدة: ${(U&&U.town)||"—"}\nالمحصول: ${$("#a-crop").value}\nمكان المشكلة: ${$("#a-part").value}\nمنذ: ${$("#a-days").value}\nالوصف: ${$("#a-txt").value||"—"}`;
$("#a-wa").onclick=()=>window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(qt()),"_blank");
/* الذكاء الزراعي */
let hist=[],img=null;const chat=$("#chat");
function add(c,t){const d=document.createElement("div");d.className="msg "+c;d.textContent=t;chat.appendChild(d);d.scrollIntoView({block:"end"});return d}
function shrink(f){return new Promise(r=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1024/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);r(c.toDataURL("image/jpeg",.8).split(",")[1])};im.src=URL.createObjectURL(f)})}
$("#ai-img").onchange=async e=>{const f=e.target.files[0];if(f){img=await shrink(f);$("#ai-st").textContent="تم إرفاق الصورة"}};
$("#ai-go").onclick=async()=>{const q=$("#ai-q").value.trim();if(!q&&!img)return;
if(!sb)return $("#ai-st").textContent="لم يتم ربط الخادم بعد.";
add("u",q||"(صورة)");
hist.push({role:"user",content:img?[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:img}},{type:"text",text:q||"ما المشكلة في هذا النبات؟"}]:q});
img=null;$("#ai-img").value="";$("#ai-q").value="";$("#ai-st").textContent="";
const w=add("a","…");$("#ai-go").disabled=true;
try{let m=hist.slice(-8);if(m[0].role!=="user")m=m.slice(1);
const {data,error}=await sb.functions.invoke("farm-ai",{body:{messages:m}});if(error)throw error;
hist[hist.length-1].content=q||"(صورة نباتية)";w.textContent=data.text;hist.push({role:"assistant",content:data.text})}
catch(e){w.textContent="تعذّر الحصول على إجابة الآن. حاول لاحقاً أو راسل المرشد على واتساب.";hist.pop()}
$("#ai-go").disabled=false};
/* الحقول والقمر الصناعي */
let map,pts=[],poly=null,lay=null,drawing=false,flds=[];
function area(p){const R=6371000,la=p.reduce((s,x)=>s+x[0],0)/p.length*Math.PI/180;
const q=p.map(x=>[x[1]*Math.PI/180*R*Math.cos(la),x[0]*Math.PI/180*R]);let a=0;
for(let i=0;i<q.length;i++){const j=(i+1)%q.length;a+=q[i][0]*q[j][1]-q[j][0]*q[i][1]}return Math.abs(a)/2}
function calc(){const a=pts.length>2?area(pts):0;$("#fa").textContent=a?(a/1000).toFixed(1):"0";
const rs=+$("#fr").value,ps=+$("#fp").value;$("#fn").textContent=a&&rs>0&&ps>0?Math.round(a/(rs*ps)).toLocaleString("en"):"—"}
function drawPoly(){if(poly){map.removeLayer(poly);poly=null}if(pts.length)poly=L.polygon(pts,{color:"#ffd54a"}).addTo(map);calc()}
function initMap(){if(map||!window.L)return;
map=L.map("map").setView([31.415,34.37],14);
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,attribution:"Esri, Maxar, Earthstar Geographics"}).addTo(map);
lay=L.layerGroup().addTo(map);
map.on("click",e=>{if(!drawing)return;pts.push([e.latlng.lat,e.latlng.lng]);drawPoly()});loadFields()}
$("#f-start").onclick=()=>{drawing=true;pts=[];drawPoly();$("#f-st").textContent="اضغط على زوايا الحقل على الخريطة"};
$("#f-undo").onclick=()=>{pts.pop();drawPoly()};
$("#f-clear").onclick=()=>{pts=[];drawing=false;drawPoly();$("#f-st").textContent=""};
["fr","fp"].forEach(i=>$("#"+i).oninput=calc);
async function loadFields(){if(!sb||!lay)return;
const {data}=await sb.from("fields").select("*").order("created_at",{ascending:false});flds=data||[];lay.clearLayers();
flds.forEach(f=>L.polygon(f.polygon,{color:"#7CFC9A",weight:2}).addTo(lay).bindTooltip(esc(f.name)));
const n=f=>f.plants_actual||f.plants_est||0;
$("#s-n").textContent=flds.length;$("#s-a").textContent=(flds.reduce((s,f)=>s+f.area_m2,0)/1000).toFixed(1);
$("#s-c").textContent=new Set(flds.map(f=>f.crop)).size;$("#s-p").textContent=flds.reduce((s,f)=>s+n(f),0).toLocaleString("en");
$("#flist").innerHTML=flds.map(f=>`<div class="card"><b>${esc(f.name)}</b> <span class="crop">${esc(f.crop||"")}</span><div class="crop">${(f.area_m2/1000).toFixed(1)} دونم، العدد: ${n(f)||"—"}</div><div class="row"><button class="btn sec" data-z="${esc(f.id)}">عرض</button><button class="btn sec" data-d="${esc(f.id)}">حذف</button></div></div>`).join("")||'<div class="empty">لم تضف حقولاً بعد.</div>'}
$("#flist").onclick=async e=>{const b=e.target.closest("button");if(!b)return;
if(b.dataset.z){const f=flds.find(x=>x.id===b.dataset.z);if(f){map.fitBounds(L.polygon(f.polygon).getBounds());scrollTo(0,0)}}
if(b.dataset.d&&confirm("حذف هذا الحقل؟")){await sb.from("fields").delete().eq("id",b.dataset.d);loadFields()}};
$("#f-save").onclick=async()=>{const st=m=>{$("#f-st").textContent=m};
if(pts.length<3)return st("ارسم حدود الحقل أولاً (3 نقاط على الأقل)");if(!sb)return st("لم يتم ربط الخادم بعد.");
const a=area(pts),rs=+$("#fr").value,ps=+$("#fp").value,man=+$("#fm").value;
const {error}=await sb.from("fields").insert({name:$("#fname").value.trim()||"حقل",crop:$("#fc").value,area_m2:Math.round(a),plants_est:rs>0&&ps>0?Math.round(a/(rs*ps)):null,plants_actual:man||null,polygon:pts});
if(error)return st("تعذّر الحفظ. حاول مرة أخرى.");
st("تم حفظ الحقل");pts=[];drawing=false;drawPoly();["fname","fr","fp","fm"].forEach(i=>$("#"+i).value="");loadFields()};
/* حسابي */
function renderAcct(){if(!U)return;$("#ac-name").textContent=U.name;$("#ac-ph").textContent=U.phone;$("#ac-tw").value=U.town||"";$("#ac-crop").value=U.crop||"أخرى"}
const ast=m=>{$("#ac-st").textContent=m};
$("#ac-save").onclick=async()=>{if(!sb)return;const town=$("#ac-tw").value.trim(),crop=$("#ac-crop").value;
const {error}=await sb.auth.updateUser({data:{town,crop}});if(error)return ast("تعذّر الحفظ");
await sb.from("profiles").update({town,crop}).eq("id",U.id);U.town=town;U.crop=crop;ast("تم الحفظ")};
$("#ac-pws").onclick=async()=>{const pw=$("#ac-pw").value;if(pw.length<6)return ast("كلمة المرور 6 أحرف على الأقل");
const {error}=await sb.auth.updateUser({password:pw});$("#ac-pw").value="";ast(error?"تعذّر التغيير":"تم تغيير كلمة المرور")};
$("#ac-out").onclick=()=>$("#out").click();
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
if(b.dataset.t==="fields"){initMap();setTimeout(()=>map&&map.invalidateSize(),60)}
if(b.dataset.t==="acct")renderAcct()});

/* منتجات المركز */
let G=false,ADM=false,prods=[],editId=null;
const cats=["بذور","شتلات","أسمدة","مبيدات حيوية وبدائل","أدوات ومستلزمات","أخرى"];
$("#scat").innerHTML=["كل الفئات",...cats].map(c=>`<option>${c}</option>`).join("");
$("#pc").innerHTML=cats.map(c=>`<option>${c}</option>`).join("");
function shrinkBlob(f,mx){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(b=>b?res(b):rej(),"image/jpeg",.82)};im.onerror=rej;im.src=URL.createObjectURL(f)})}
function renderShop(){const q=$("#sq").value.trim(),c=$("#scat").value;
const l=prods.filter(p=>(c==="كل الفئات"||p.category===c)&&(!q||(p.name+(p.description||"")).includes(q)));
$("#plist").innerHTML=l.map(p=>`<div class="card"><div class="pimg">${p.image_url?`<img src="${esc(p.image_url)}" alt="${esc(p.name)}" loading="lazy">`:"🌿"}</div><b>${esc(p.name)}</b> <span class="tag">${esc(p.category||"")}</span>${p.available?"":' <span class="tag pest">غير متوفر</span>'}<div style="font-weight:800;color:var(--leaf)">${p.price!=null?esc(p.price)+" ₪":"اتصل للسعر"}</div><p class="crop">${esc(p.description||"")}</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="${esc("https://wa.me/"+WA+"?text="+encodeURIComponent("أرغب بطلب: "+p.name))}">اطلب عبر واتساب</a>${ADM?`<button class="btn sec" data-e="${esc(p.id)}">تعديل</button><button class="btn sec" data-x="${esc(p.id)}">حذف</button>`:""}</div></div>`).join("")||'<div class="empty">لا توجد منتجات معروضة الآن.</div>'}
async function loadShop(){if(!sb)return;const {data}=await sb.from("products").select("*").order("created_at",{ascending:false});prods=data||[];renderShop()}
async function checkAdmin(){ADM=false;if(sb&&!G){const {data}=await sb.from("admins").select("user_id").maybeSingle();ADM=!!data}$("#adm").hidden=!ADM;renderShop()}
const _enter=enter;enter=u=>{_enter(u);checkAdmin()};
$("#sq").oninput=renderShop;$("#scat").onchange=renderShop;
function resetForm(){editId=null;["pn","pp","pd"].forEach(i=>$("#"+i).value="");$("#pi").value="";$("#pa").checked=true;$("#adm-t").textContent="إدارة المنتجات: إضافة منتج";$("#p-cancel").hidden=true}
$("#p-cancel").onclick=resetForm;
$("#plist").onclick=async e=>{const b=e.target.closest("button");if(!b||!ADM)return;
if(b.dataset.e){const p=prods.find(x=>x.id===b.dataset.e);if(!p)return;editId=p.id;$("#pn").value=p.name;$("#pc").value=p.category||"أخرى";$("#pp").value=p.price??"";$("#pd").value=p.description||"";$("#pa").checked=!!p.available;$("#adm-t").textContent="تعديل: "+p.name;$("#p-cancel").hidden=false;scrollTo(0,0)}
if(b.dataset.x&&confirm("حذف هذا المنتج؟")){await sb.from("products").delete().eq("id",b.dataset.x);loadShop()}};
$("#p-save").onclick=async()=>{const st=m=>{$("#p-st").textContent=m};const nm=$("#pn").value.trim();if(!nm)return st("اكتب اسم المنتج");
st("جارٍ الحفظ…");
try{let url=null;const f=$("#pi").files[0];
if(f){const b=await shrinkBlob(f,900),path=crypto.randomUUID()+".jpg";const {error:ue}=await sb.storage.from("products").upload(path,b,{contentType:"image/jpeg"});if(ue)throw ue;url=sb.storage.from("products").getPublicUrl(path).data.publicUrl}
const row={name:nm,category:$("#pc").value,price:$("#pp").value===""?null:+$("#pp").value,description:$("#pd").value.trim(),available:$("#pa").checked};if(url)row.image_url=url;
const r=editId?await sb.from("products").update(row).eq("id",editId):await sb.from("products").insert(row);if(r.error)throw r.error;
resetForm();st("تم الحفظ");loadShop()}catch(e){st("تعذّر الحفظ. تأكد أنك مسجّل بحساب المركز.")}};
$("#guest").onclick=()=>{G=true;ADM=false;document.body.classList.remove("locked");document.body.classList.add("guest");$("#out").textContent="دخول";$("#hello").textContent="تصفّح منتجات المركز";document.querySelector('nav button[data-t="shop"]').click()};
$("#out").addEventListener("click",()=>{G=false;ADM=false;document.body.classList.remove("guest");$("#out").textContent="خروج";$("#adm").hidden=true;renderShop()});
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(b&&b.dataset.t==="shop")loadShop()});
loadShop();

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});