// Minimal data extracted from provided KML / CSV. Mapcodes are marked '待確認' and should be confirmed before driving.
const TRIP = {
  startDate: '2026-05-24',
  days: [
    {
      title: 'Day 1 — KIX → 大阪 Namba',
      places: [
        {id:'kix',name:'關西國際機場 KIX（取車）',category:'交通',lat:34.4273,lon:135.2440,desc:'Aeroplaza 租車櫃位（T1 2F，T2 有穿梭巴士）',tags:['慢活'],mapcode:'待確認',tips:'建議先辦理 ETC、全險'} ,
        {id:'kuromon',name:'黑門市場 Kuromon',category:'美食',lat:34.6653077,lon:135.5070109,desc:'早市新鮮海鮮小吃',tags:['必拍','必買'],mapcode:'待確認',tips:'早上 9–10 點最鮮'} ,
        {id:'dotonbori',name:'道頓堀 / 難波',category:'美食',lat:34.6687235,lon:135.5012953,desc:'Glico 招牌與晚間小吃',tags:['慢活'],mapcode:'待確認',tips:'夜間燈光好拍'} ,
        {id:'neco',name:'Neco Republic（貓咖）',category:'貓貓',lat:34.6711,lon:135.5048,desc:'貓咖（建議預約）',tags:['必拍','慢活'],mapcode:'待確認',tips:'尊重店規，勿餵食自帶食物'}
      ],
      driveHours:1.0,relaxIndex:7
    },
    {
      title:'Day 2 — 大阪市區慢活',
      places:[
        {id:'kuromon2',name:'黑門市場（再訪 / 早）',category:'美食',lat:34.6653,lon:135.5070,desc:'試食與小吃',tags:['必買'],mapcode:'待確認'},
        {id:'shinsaibashi',name:'心齋橋商店街',category:'購物',lat:34.6720,lon:135.5010,desc:'購物與藥妝',tags:['必買'],mapcode:'待確認'},
        {id:'catmocha',name:'Cat Cafe Mocha（貓咖備選）',category:'貓貓',lat:34.6730,lon:135.5008,desc:'大型連鎖貓咖',tags:['慢活'],mapcode:'待確認'},
        {id:'umeda',name:'梅田 / 空中庭園',category:'觀景',lat:34.7010,lon:135.4964,desc:'夜景觀景台',tags:['必拍'],mapcode:'待確認'}
      ],driveHours:0.6,relaxIndex:8
    },
    {
      title:'Day 3 — 奈良 → 有馬溫泉',
      places:[
        {id:'nara',name:'奈良公園',category:'慢活',lat:34.6843,lon:135.8400,desc:'鹿群與古寺',tags:['慢活','必拍'],mapcode:'待確認'},
        {id:'todaiji',name:'東大寺',category:'文化',lat:34.6888,lon:135.8398,desc:'大佛殿',tags:['必拍'],mapcode:'待確認'},
        {id:'naramachi',name:'奈良町 Naramachi',category:'慢活',lat:34.6782,lon:135.8354,desc:'古町屋、小店',tags:['慢活'],mapcode:'待確認'},
        {id:'arima',name:'有馬溫泉（金泉/銀泉）',category:'溫泉',lat:34.7982,lon:135.2485,desc:'金之湯（含鐵）與銀之湯（碳酸）',tags:['慢活'],mapcode:'待確認'}
      ],driveHours:2.0,relaxIndex:9
    },
    {
      title:'Day 4 — 神戶 → 明石海峽大橋 → 淡路島',
      places:[
        {id:'nyanny',name:'Nyanny（神戶貓咖）',category:'貓貓',lat:34.6905,lon:135.1778,desc:'透明貓走道',tags:['慢活'],mapcode:'待確認'},
        {id:'kitano',name:'神戶北野（異人館）',category:'慢活',lat:34.6994,lon:135.1885,desc:'洋館散步',tags:['必拍'],mapcode:'待確認'},
        {id:'maiko',name:'明石海峽大橋 / 舞子公園',category:'觀景',lat:34.6299,lon:135.0186,desc:'觀橋與海景',tags:['必拍'],mapcode:'待確認'},
        {id:'yumebutai',name:'淡路夢舞台（Yumebutai）',category:'賞花',lat:34.5461,lon:135.0254,desc:'安藤忠雄建築與花園',tags:['必拍'],mapcode:'待確認'}
      ],driveHours:3.0,relaxIndex:7
    },
    {
      title:'Day 5 — 淡路花さじき（Hanasajiki）',
      places:[
        {id:'hanasajiki',name:'淡路花さじき',category:'賞花',lat:34.5691,lon:135.0074,desc:'5 月下旬：罌粟花、馬鞭草與波斯菊等',tags:['必拍','慢活'],mapcode:'待確認',tips:'園區 9:00–17:00，停車費約 ¥200'},
        {id:'awaji-coast',name:'淡路海岸慢遊',category:'慢活',lat:34.34,lon:134.9,desc:'海岸線慢遊',tags:['慢活'],mapcode:'待確認'}
      ],driveHours:1.5,relaxIndex:9
    },
    {
      title:'Day 6 — 姬路城 → Rinku',
      places:[
        {id:'himeji',name:'姬路城（世界遺產）',category:'文化',lat:34.8394,lon:134.6939,desc:'白鷺城',tags:['必拍'],mapcode:'待確認'},
        {id:'rinku',name:'Rinku Premium Outlets / 機場旁',category:'購物',lat:34.4292,lon:135.2156,desc:'退稅與最後購物',tags:['必買'],mapcode:'待確認'}
      ],driveHours:2.0,relaxIndex:6
    },
    {
      title:'Day 7 — 最後整理（機場周邊）',
      places:[
        {id:'kaiyukan',name:'海遊館 / Tempozan',category:'美食/購物',lat:34.6527,lon:135.4240,desc:'海遊館與市場',tags:['慢活'],mapcode:'待確認'},
        {id:'nikko',name:'日航關西機場酒店（最後一晚）',category:'住宿',lat:34.4322,lon:135.2985,desc:'機場連接、還車方便',tags:['慢活'],contact:'Tel: +81-72-455-1111',mapcode:'待確認'}
      ],driveHours:0.6,relaxIndex:8
    },
    {
      title:'Day 8 — 還車 + 出發',
      places:[
        {id:'kix2',name:'關西國際機場（還車/出發）',category:'交通',lat:34.4273,lon:135.2440,desc:'建議提前 2.5 小時到場辦理還車及安檢',tags:[],mapcode:'待確認'}
      ],driveHours:0.5,relaxIndex:5
    }
  ],

  notes:{
    kixPhone:'+81-72-455-2500',
    hotelNikkoPhone:'+81-72-455-1111',
    peachFlights:['MM063','MM064'],
    reminders:[
      '日本駕駛左線行駛，注意超速與違泊罰則',
      '租車請加 ETC 與全險(CDW)',
      '帶少量現金，部分小店只收現金'
    ],
    shopping:{superAutobacs:'Super Autobacs（大型汽車百貨）建議現場搜尋導航',soft99:['Glaco DX', 'Quick Detailer']},
    catGuides:'貴志站：官方班表請以和歌山電鐵官網公告為準；站內 Tamacafe 營業 10:00–16:00（若遇休館以官網為主）',
    flowers:'淡路花さじき 5 月下旬預估：罌粟花、馬鞭草/馬鞭草屬（視天候變化），萬博公園亦會有季節性花卉。'
  }
};

