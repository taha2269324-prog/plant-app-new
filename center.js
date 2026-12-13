/* لوحة المركز + طلب المتابعة. يُحمَّل بعد app.js */
(function(){
const fmt=n=>Number(n||0).toLocaleString("en");
const dn=m=>(Number(m||0)/1000).toFixed(1);

/* 1) خانة «تحتاج متابعة» في نموذج الحقل */
$("#f-save").insertAdjacentHTML("beforebegin",'<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="f-fu"> تحتاج هذه الأرض متابعة من المركز</label>');

/* 2) لوحة المركز (تظهر للمشرف فقط) */
$("#t-fields h2").insertAdjacentHTML("afterend",
'<div id="cdash" hidden class="card" style="border-color:var(--leaf)"><b>📊 لوحة المركز (للمشرف فقط)</b>'+
'<div class="stat" style="margin-top:10px">'+
'<div><b id="c-farmers">0</b>عدد المزارعين</div><div><b id="c-fields">0</b>الأراضي المسجلة</div>'+
'<div><b id="c-area">0</b>المساحة (دونم)</div><div><b id="c-types">0</b>أنواع المحاصيل</div>'+
'<div><b id="c-plants">0</b>الأشجار والنباتات</div><div><b id="c-funum">0</b>تحتاج متابعة</div></div>'+
'<b>🌾 حسب المحصول</b><div id="c-crops" class="crop" style="margin:4px 0 10px"></div>'+
'<b>🔎 أراضٍ تحتاج متابعة</b><div id="c-fu" style="margin-top:6px"></div>'+
'<button class="btn sec" id="c-refresh" type="button">تحديث الأرقام</button></div>');

async function loadCenter(){
  if(!sb||!ADM)return;
  const {data,error}=await sb.rpc("center_stats");
  if(error||!data){$("#c-crops").textContent="تعذّر تحميل الأرقام. تأكد من تشغيل ملف SQL.";return}
  $("#c-farmers").textContent=fmt(data.farmers);$("#c-fields").textContent=fmt(data.fields);
  $("#c-area").textContent=dn(data.area_m2);$("#c-types").textContent=fmt(data.crop_types);
  $("#c-plants").textContent=fmt(data.plants);$("#c-funum").textContent=fmt(data.follow_up);
  $("#c-crops").innerHTML=(data.by_crop||[]).map(c=>`<div>${esc(c.crop||"غير محدد")}: ${fmt(c.n)} حقل، ${dn(c.area_m2)} دونم</div>`).join("")||"لا توجد بيانات بعد.";
  const r=await sb.rpc("follow_up_fields");
  const l=r.data||[];
  $("#c-fu").innerHTML=l.map(f=>{
    const p=String(f.phone||"").replace(/^0/,"");
    const href="https://wa.me/972"+p+"?text="+encodeURIComponent("السلام عليكم، من المركز الزراعي لوقاية النبات بخصوص أرضك: "+f.name);
    return `<div class="card" style="margin-bottom:8px"><b>${esc(f.name)}</b> <span class="crop">${esc(f.crop||"")}</span><div class="crop">${esc(f.farmer||"")} | ${esc(f.town||"")} | ${dn(f.area_m2)} دونم</div><a class="btn sec" target="_blank" rel="noopener" style="min-height:40px;padding:6px;margin-top:8px" href="${esc(href)}">تواصل مع المزارع على واتساب</a></div>`}).join("")||'<div class="crop">لا توجد أراضٍ بانتظار المتابعة.</div>';
}
$("#c-refresh").onclick=loadCenter;

/* إظهار اللوحة عندما يتبيّن أن الحساب مشرف (يراقب ظهور نموذج إدارة المنتجات) */
const sync=()=>{$("#cdash").hidden=!ADM;if(ADM)loadCenter()};
new MutationObserver(sync).observe($("#adm"),{attributes:true,attributeFilter:["hidden"]});
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(b&&b.dataset.t==="fields"){$("#cdash").hidden=!ADM;if(ADM)loadCenter()}});

/* 3) حقولي: عرض حالة المتابعة وزر الطلب */
loadFields=async function(){
  if(!sb||!lay)return;
  const {data}=await sb.from("fields").select("*").order("created_at",{ascending:false});flds=data||[];lay.clearLayers();
  flds.forEach(f=>L.polygon(f.polygon,{color:f.follow_up?"#ff9d3a":"#7CFC9A",weight:2}).addTo(lay).bindTooltip(esc(f.name)));
  const n=f=>f.plants_actual||f.plants_est||0;
  $("#s-n").textContent=flds.length;$("#s-a").textContent=(flds.reduce((s,f)=>s+f.area_m2,0)/1000).toFixed(1);
  $("#s-c").textContent=new Set(flds.map(f=>f.crop)).size;$("#s-p").textContent=flds.reduce((s,f)=>s+n(f),0).toLocaleString("en");
  $("#flist").innerHTML=flds.map(f=>`<div class="card"><b>${esc(f.name)}</b> <span class="crop">${esc(f.crop||"")}</span>${f.follow_up?' <span class="tag pest">تحتاج متابعة</span>':""}<div class="crop">${(f.area_m2/1000).toFixed(1)} دونم، العدد: ${n(f)||"—"}</div><div class="row"><button class="btn sec" data-z="${esc(f.id)}">عرض</button><button class="btn sec" data-f="${esc(f.id)}">${f.follow_up?"إلغاء المتابعة":"طلب متابعة"}</button><button class="btn sec" data-d="${esc(f.id)}">حذف</button></div></div>`).join("")||'<div class="empty">لم تضف حقولاً بعد.</div>'
};
$("#flist").onclick=async e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.z){const f=flds.find(x=>x.id===b.dataset.z);if(f){map.fitBounds(L.polygon(f.polygon).getBounds());scrollTo(0,0)}}
  if(b.dataset.f){const f=flds.find(x=>x.id===b.dataset.f);if(f){await sb.from("fields").update({follow_up:!f.follow_up}).eq("id",f.id);loadFields();if(ADM)loadCenter()}}
  if(b.dataset.d&&confirm("حذف هذا الحقل؟")){await sb.from("fields").delete().eq("id",b.dataset.d);loadFields();if(ADM)loadCenter()}};
$("#f-save").onclick=async()=>{const st=m=>{$("#f-st").textContent=m};
  if(pts.length<3)return st("ارسم حدود الحقل أولاً (3 نقاط على الأقل)");if(!sb)return st("لم يتم ربط الخادم بعد.");
  const a=area(pts),rs=+$("#fr").value,ps=+$("#fp").value,man=+$("#fm").value;
  const {error}=await sb.from("fields").insert({name:$("#fname").value.trim()||"حقل",crop:$("#fc").value,area_m2:Math.round(a),plants_est:rs>0&&ps>0?Math.round(a/(rs*ps)):null,plants_actual:man||null,polygon:pts,follow_up:$("#f-fu").checked});
  if(error)return st("تعذّر الحفظ. حاول مرة أخرى.");
  st("تم حفظ الحقل");pts=[];drawing=false;drawPoly();["fname","fr","fp","fm"].forEach(i=>$("#"+i).value="");$("#f-fu").checked=false;loadFields();if(ADM)loadCenter()};
})();