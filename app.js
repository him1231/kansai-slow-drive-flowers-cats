// Simple SPA behaviour for the demo app
const main = document.getElementById('main');
let state = {tab:'itinerary',dayIndex:0};

function qs(sel,ctx=document){return ctx.querySelector(sel)}
function qsa(sel,ctx=document){return Array.from(ctx.querySelectorAll(sel))}

function init(){
  // set default dates on TRIP.days
  const start = new Date(TRIP.startDate + 'T00:00:00');
  TRIP.days.forEach((d,i)=>{
    const dd = new Date(start.getTime() + i*24*3600*1000);
    d.dateStr = dd.toLocaleDateString('zh-Hant',{month:'2-digit',day:'2-digit',weekday:'short'});
  });

  render();
  setupNav();
  document.getElementById('exportBtn').addEventListener('click',exportItinerary);
}

function setupNav(){
  qsa('.bottom-nav .tab').forEach(btn=>{
    btn.addEventListener('click',e=>{
      const tab=btn.dataset.tab; switchTab(tab);
    })
  });
}

function switchTab(tab){
  state.tab=tab;
  qsa('.bottom-nav .tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  qsa('.view').forEach(v=>v.style.display='none');
  if(tab==='itinerary') qs('#itineraryView').style.display='block';
  if(tab==='guide') qs('#guideView').style.display='block';
  if(tab==='weather') qs('#weatherView').style.display='block';
  render();
}

function render(){
  if(state.tab==='itinerary') renderItinerary();
  if(state.tab==='guide') renderGuide();
  if(state.tab==='weather') renderWeather();
}

function renderItinerary(){
  const el = qs('#itineraryView'); el.innerHTML='';
  // day selector
  const sel = document.createElement('div'); sel.className='day-selector card';
  TRIP.days.forEach((d,i)=>{
    const c = document.createElement('button'); c.className='chip'+(i===state.dayIndex?' is-on':''); c.textContent = `${d.dateStr} ${d.title.replace('Day','')}`;
    c.addEventListener('click',()=>{state.dayIndex=i; renderItinerary();});
    sel.appendChild(c);
  });
  el.appendChild(sel);

  // day card
  const day = TRIP.days[state.dayIndex];
  const dayCard = document.createElement('div'); dayCard.className='card';
  const h = document.createElement('h3'); h.textContent = `${day.dateStr} — ${day.title}`; dayCard.appendChild(h);

  day.places.forEach(p=>{
    const pc = document.createElement('div'); pc.className='card place-card';
    const thumb = document.createElement('div'); thumb.style.width='86px'; thumb.innerHTML = `<img src="" alt="" class="photo-thumb" id="thumb-${p.id}" onerror="this.style.display='none'">`;
    const meta = document.createElement('div'); meta.className='meta';
    const name = document.createElement('div'); name.innerHTML = `<strong>${p.name}</strong> <div class="small-muted">${p.category}</div>`;
    meta.appendChild(name);
    const desc = document.createElement('div'); desc.className='small-muted'; desc.textContent = p.desc || ''; meta.appendChild(desc);

    // badges & tags
    const badges = document.createElement('div'); badges.className='badges';
    if(p.category==='美食') { const b=document.createElement('span'); b.className='badge food'; b.textContent='美食'; badges.appendChild(b);} 
    if(p.category==='貓貓') { const b=document.createElement('span'); b.className='badge cat'; b.textContent='貓貓'; badges.appendChild(b);} 
    if(p.category==='賞花') { const b=document.createElement('span'); b.className='badge flower'; b.textContent='賞花'; badges.appendChild(b);} 
    if(p.category==='溫泉') { const b=document.createElement('span'); b.className='badge onsen'; b.textContent='溫泉'; badges.appendChild(b);} 
    if(p.category==='購物') { const b=document.createElement('span'); b.className='badge shop'; b.textContent='購物'; badges.appendChild(b);} 
    meta.appendChild(badges);

    // tags
    if(p.tags && p.tags.length){
      const tags = document.createElement('div'); p.tags.forEach(t=>{
        const sp = document.createElement('span'); sp.className='tag'; sp.textContent=t; tags.appendChild(sp);
      }); meta.appendChild(tags);
    }

    // actions: Google Maps, Mapcode, Nearby P / Gas, upload photo
    const actions = document.createElement('div'); actions.className='actions';
    const gbtn = document.createElement('a'); gbtn.className='btn'; gbtn.textContent='導航 (Google Maps)'; gbtn.href = `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`; gbtn.target='_blank'; actions.appendChild(gbtn);
    const mbtn = document.createElement('button'); mbtn.className='btn small'; mbtn.textContent = `Mapcode: ${p.mapcode||'待確認'}`; actions.appendChild(mbtn);
    const park = document.createElement('a'); park.className='btn small'; park.textContent='附近停車 (P)'; park.href = `https://www.google.com/maps/search/parking+near+${p.lat},${p.lon}`; park.target='_blank'; actions.appendChild(park);
    const gas = document.createElement('a'); gas.className='btn small'; gas.textContent='附近加油 (Gas)'; gas.href = `https://www.google.com/maps/search/gas+station+near+${p.lat},${p.lon}`; gas.target='_blank'; actions.appendChild(gas);

    // photo upload
    const uploadWrap = document.createElement('div'); uploadWrap.style.marginTop='8px';
    const file = document.createElement('input'); file.type='file'; file.accept='image/*'; file.dataset.placeId = p.id;
    file.addEventListener('change',onPhotoUpload);
    uploadWrap.appendChild(file);
    const note = document.createElement('div'); note.className='small-muted'; note.textContent = p.tips || '';

    meta.appendChild(actions);
    meta.appendChild(uploadWrap);
    meta.appendChild(note);

    pc.appendChild(thumb);
    pc.appendChild(meta);
    dayCard.appendChild(pc);
  });

  // metrics
  const metrics = document.createElement('div'); metrics.className='card footer-metrics';
  const m1 = document.createElement('div'); m1.className='metric'; m1.innerHTML = `<small class="small-muted">今日預計駕駛時數</small><strong>${day.driveHours} 小時</strong>`;
  const m2 = document.createElement('div'); m2.className='metric'; m2.innerHTML = `<small class="small-muted">身心放鬆指數</small><strong>${day.relaxIndex}/10</strong>`;
  metrics.appendChild(m1); metrics.appendChild(m2);

  el.appendChild(dayCard);
  el.appendChild(metrics);

  // load existing photos
  loadAllPhotos();
}

function onPhotoUpload(e){
  const f = e.target.files && e.target.files[0]; if(!f) return;
  const pid = e.target.dataset.placeId;
  const reader = new FileReader();
  reader.onload = function(ev){
    const data = ev.target.result; // base64
    // store under localStorage with key
    const key = `photo_${pid}`;
    try{ localStorage.setItem(key,data); }
    catch(err){ alert('儲存圖片到 localStorage 失敗（空間可能不足）'); }
    // show preview
    const img = qs(`#thumb-${pid}`); if(img){ img.src=data; }
  };
  reader.readAsDataURL(f);
}

function loadAllPhotos(){
  TRIP.days.forEach(d=>d.places.forEach(p=>{
    const key=`photo_${p.id}`; const v=localStorage.getItem(key); if(v){ const img = qs(`#thumb-${p.id}`); if(img){ img.src=v; }}
  }));
}

function renderGuide(){
  const el = qs('#guideView'); el.innerHTML='';
  const card = document.createElement('div'); card.className='card';
  const h = document.createElement('h3'); h.textContent='行前工具盒 — 打包清單 & 資料總匯'; card.appendChild(h);
  // packing sections
  const sections = document.createElement('div'); sections.className='pack-list';
  const defaults = {
    '隨身物品':['護照','香港駕照','國際駕照(IDP)','ETC 卡','信用卡','保險資料'],
    '攝影器材':['相機','備用電池','自拍棒','SD 卡'],
    '補給清單':['椰子水','青檸氣泡水','車用零食'],
    '日本購物清單':['Soft99 Glaco DX','貓咪零食','小雜貨']
  };
  Object.entries(defaults).forEach(([cat,items])=>{
    const sec = document.createElement('div'); sec.className='card';
    const title = document.createElement('h4'); title.textContent=cat; sec.appendChild(title);
    items.forEach(it=>{
      const row = document.createElement('div'); row.className='pack-item';
      const inp = document.createElement('input'); inp.type='checkbox'; row.appendChild(inp);
      const label = document.createElement('div'); label.style.flex='1'; label.textContent=it; row.appendChild(label);
      const qty = document.createElement('input'); qty.type='number'; qty.min='1'; qty.value='1'; row.appendChild(qty);
      const del = document.createElement('button'); del.className='btn small'; del.textContent='刪除'; del.addEventListener('click',()=>row.remove()); row.appendChild(del);
      sec.appendChild(row);
    });
    const addWrap = document.createElement('div'); addWrap.style.display='flex'; addWrap.style.gap='8px'; addWrap.style.marginTop='8px';
    const addInput = document.createElement('input'); addInput.placeholder='新增物品'; addWrap.appendChild(addInput);
    const addBtn = document.createElement('button'); addBtn.className='btn small'; addBtn.textContent='新增'; addBtn.addEventListener('click',()=>{
      if(!addInput.value) return; const row = document.createElement('div'); row.className='pack-item'; row.innerHTML=`<input type="checkbox"><div style="flex:1">${addInput.value}</div><input type="number" min="1" value="1"><button class="btn small">刪除</button>`; sec.insertBefore(row,addWrap); addInput.value='';
    }); addWrap.appendChild(addBtn);
    sec.appendChild(addWrap);
    sections.appendChild(sec);
  });
  card.appendChild(sections);

  // driving rules & emergency
  const rules = document.createElement('div'); rules.className='card'; rules.innerHTML=`<h4>日本自駕要點</h4>
    <ul>
      <li>左線行駛（靠左），超車請小心，禁止酒駕</li>
      <li>ETC 通道：高速入口若有 ETC 標誌請用 ETC 車道</li>
      <li>違泊與收費停車：遵守停車標示，路邊違規罰則嚴格</li>
    </ul>
    <h4>緊急資訊</h4>
    <ul>
      <li>日本警察：110 / 救護車：119</li>
      <li>香港入境事務處（海外協助）：1868</li>
      <li>關西國際機場 (KIX)：${TRIP.notes.kixPhone}</li>
      <li>日航關西機場酒店：${TRIP.notes.hotelNikkoPhone}</li>
    </ul>
    <h4>資料總匯</h4>
    <ul>
      <li>航班（使用者提供）：${TRIP.notes.peachFlights.join(' / ')}</li>
      <li>飯店：最後一晚標註為日航關西機場酒店（請保留訂房憑證）</li>
      <li>租車：Aeroplaza 取車（T1 2F 步行約3分，T2 有免費穿梭車）</li>
    </ul>`;

  card.appendChild(rules);
  el.appendChild(card);
}

function renderWeather(){
  const el = qs('#weatherView'); el.innerHTML='';
  const title = document.createElement('h3'); title.textContent='天氣總覽（預估）'; el.appendChild(title);
  const grid = document.createElement('div'); grid.className='weather-grid';
  // simple mock weather per day
  TRIP.days.forEach(d=>{
    const wc = document.createElement('div'); wc.className='weather-card';
    const day = document.createElement('div'); day.innerHTML=`<strong>${d.dateStr}</strong><div class="small-muted">${d.title}</div>`;
    const t = Math.round(18 + Math.random()*10);
    const rain = Math.round(Math.random()*60);
    const uv = Math.round(3 + Math.random()*7);
    wc.innerHTML += day.outerHTML + `<div style="margin-top:8px"><strong>${t}°C</strong> / 降雨機率 ${rain}%</div>`;
    wc.innerHTML += `<div class="small-muted">體感：${t+1}°C • 紫外線：${uv}</div>`;
    // clothing suggestion
    const sugg = document.createElement('div'); sugg.className='small-muted';
    if(t>=25) sugg.textContent='建議：透氣棉麻、遮陽帽、太陽眼鏡';
    else if(t>=20) sugg.textContent='建議：短袖＋薄外套（早晚涼）';
    else sugg.textContent='建議：薄外套、長袖';
    wc.appendChild(sugg);

    // small map links for main place
    const p = d.places[0]; if(p){
      const mapL = document.createElement('a'); mapL.href=`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`; mapL.target='_blank'; mapL.className='link-muted'; mapL.textContent='主要位置地圖'; mapL.style.display='block'; mapL.style.marginTop='8px'; wc.appendChild(mapL);
    }
    grid.appendChild(wc);
  });
  el.appendChild(grid);

  // simple route svg (schematic)
  const routeCard = document.createElement('div'); routeCard.className='card'; routeCard.innerHTML = `<h4>關西大環狀自駕路線（示意）</h4>`;
  const routeList = document.createElement('ol'); routeList.innerHTML = `<li>KIX</li><li>貴志站（和歌山）</li><li>淡路島（花さじき）</li><li>有馬溫泉</li><li>京都大原（三千院）</li><li>滋賀 白鬚神社</li><li>大阪（箕面/萬博）</li><li>KIX</li>`;
  routeCard.appendChild(routeList);
  el.appendChild(routeCard);
}

function exportItinerary(){
  const txt = JSON.stringify(TRIP,null,2); const blob = new Blob([txt],{type:'application/json'});
  const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='kansai_slow_drive_itinerary.json'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}

init();
