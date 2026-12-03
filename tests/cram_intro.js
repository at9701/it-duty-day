// 入門課程：資訊包含哪些東西
// 領域：[id, 圖示, 名稱, 白話, 生活裡的例子, 常見的角色, 名詞分類, [相關主題]]
const DOM=[
['app','🖥️','應用程式','使用者實際在用的東西：網站、手機 App、公司的各種系統。背後通常分成前端（畫面）、後端（處理）和 API（兩邊溝通的窗口）。','你用的購物網站、訂票 App、公司的請假系統，都是應用程式。','前端工程師、後端工程師、UI／UX 設計師','web',['fe-be','url','api','session','http-https','front']],
['dev','⌨️','開發','把「想要一個什麼」變成真的能用的程式的過程：釐清需求、寫程式、測試、改版、上線。','App 每隔一陣子跳出「有新版本」，就是開發團隊又改了一版。','工程師、系統分析師、測試人員、專案經理','dev',['git','api']],
['ai','🤖','AI','讓電腦從大量資料裡學出規律，用來回答問題、產生文字和圖片、做判斷。','聊天機器人、照片自動分類、信箱自動擋垃圾信。','資料科學家、AI 工程師','ai',['llm']],
['data','🗄️','資料','系統真正要保存的東西：存在哪裡、怎麼查得快、很多人同時改會不會亂、壞了怎麼救回來。','你的訂單紀錄、存款餘額、病歷，都是存在資料庫裡的資料。','資料庫管理師、資料工程師、資料分析師','data',['db','backup','charset','upload']],
['os','⚙️','作業系統與主機','管理硬體、讓程式可以執行的基礎軟體，以及上面的帳號和權限。Windows、Linux、手機的 Android 和 iOS 都是。','你登入公司電腦用的帳號、能開哪些資料夾，都是這一層在管。','系統管理員','sys',['ad','vm','patch']],
['net','🌐','網路','把設備連在一起、讓資料送得到對方的路。從家裡的 Wi-Fi 分享器，到連接全世界的網際網路。','網頁打不開、視訊卡卡的、連不上印表機，多半是這一層的事。','網路工程師','net',['net','dns','dhcp','tcpudp','wifi','vpn','fw']],
['hw','🔧','硬體','看得到、摸得到的設備：電腦、手機、伺服器、硬碟、印表機、機房裡的機櫃和電力。','電腦變慢要加記憶體、硬碟壞了資料不見、印表機卡紙。','硬體維修人員、機房管理人員','sys',[]],
['cloud','☁️','雲端','把主機、儲存空間、軟體改成向業者租用，透過網路使用，不用自己買設備、蓋機房。','線上信箱、雲端硬碟、串流影音，東西都不在你的電腦裡。','雲端工程師、雲端架構師','cloud',['vm','front']],
['sec','🛡️','資安','確保對的人才能用、資料不被偷也不被改、出了事查得出來。它不是獨立的一層，而是上面每一層都要顧到。','登入要收簡訊驗證碼、收到詐騙信、新聞報導某公司被勒索。','資安工程師、資安分析師、稽核人員','sec',['auth','cert','crypto','ransom','remote']],
['ops','🧰','維運與管理','讓系統每天正常運作：監控、更新、備份、處理使用者的問題，還有相關的制度、採購和稽核。','半夜系統當機有人處理、打電話問資訊單位「我的電腦怎麼了」。','維運工程師、服務台人員、資訊主管','ops',['log','patch','backup']]
];
// 一個日常動作，背後動用了哪些領域
const STORY=[
[['hw','os'],'你拿出手機，點開訂票 App','手機本身是硬體；讓 App 可以執行、可以用螢幕和網路的，是手機的作業系統。'],
[['net'],'手機連上網路，找到訂票系統的主機','先透過 Wi-Fi 或行動網路連出去，再用 DNS 把名稱換成位址，資料才知道要送去哪裡。'],
[['app'],'畫面上出現場次和座位','你看到的畫面是前端。它透過 API 向後端要資料，後端整理好再送回來。'],
[['data'],'你選了一個座位','座位是誰的、賣出去沒有，都記在資料庫裡。你選的那一刻，資料庫要保證不會有另一個人同時買到同一個位子。'],
[['sec'],'登入並付款','確認是你本人（身分驗證）、卡號在傳送過程中加密、只有你看得到自己的訂單，都是資安在做的事。'],
[['cloud'],'開賣的瞬間，幾萬人同時湧入','這些主機多半是向雲端業者租的。人一多，可以在幾分鐘內自動多開幾十台，人潮退了再收回來。'],
[['ops'],'半夜兩點，系統照常運作','有人設好監控，異常時會收到通知；資料每天備份；系統定期更新。你感覺不到這些事，就代表做得好。'],
[['ai'],'App 跳出「你可能也喜歡」','系統根據你和其他人的紀錄，推測你可能有興趣的東西。這是 AI 常見的用途之一。'],
[['dev'],'下個月，App 更新了新版','有人收集了使用者的意見，決定要改什麼，寫程式、測試，然後發布新版本。這整個過程就是開發。']
];
const ROLES=[
['前端工程師','做你看得到的畫面和互動。'],['後端工程師','做伺服器上的程式：處理資料、檢查權限、提供 API。'],['全端工程師','前端和後端都做。'],
['UI／UX 設計師','設計畫面長什麼樣、操作起來順不順。'],['系統分析師（SA）','把使用者的需求整理成工程師看得懂的規格。'],['專案經理（PM）','管進度、資源和溝通，確保東西做得出來。'],
['測試人員（QA）','在上線前找出問題。'],['系統管理員','管主機、作業系統、帳號和權限。'],['網路工程師','管線路、交換器、路由器、防火牆、無線網路。'],
['資料庫管理師（DBA）','管資料庫的效能、備份和安全。'],['維運工程師','讓系統穩定運作：部署、監控、處理異常。'],['資安人員','防護、監看、調查事件、檢查弱點，也負責制度和稽核。'],
['服務台人員','使用者遇到問題時第一個接觸的人。'],['資料分析師','從資料裡找出有用的資訊，做成報表。']
];
const START=['net','dns','url','fe-be','db','http-https','auth','backup'];
let ich=0,isel='app',istep=0;
function introMap(on){const b=(id,cls)=>{const d=DOM.find(x=>x[0]===id);return '<button class="dm '+(cls||'')+(on.includes(id)?' on':'')+'" data-d="'+id+'"><span aria-hidden="true">'+d[1]+'</span>'+d[2]+'</button>';};
 return '<div class="map"><div class="stk"><div class="r3">'+b('app')+b('dev')+b('ai')+'</div>'+b('data')+b('os')+b('net')+b('hw')+b('cloud','cl')+'</div>'+b('sec','side')+b('ops','side')+'</div>';}
function intro(){
 const V=$('vi');let h='<div class="tabs">'+['資訊包含哪些東西','一個動作的背後','有哪些角色','接下來看什麼'].map((n,i)=>'<button class="tab" data-ch="'+i+'" aria-selected="'+(ich===i)+'">'+(i+1)+'. '+n+'</button>').join('')+'</div><div class="panel">';
 if(ich===0){const d=DOM.find(x=>x[0]===isel),ts=d[7].map(id=>T.find(t=>t.id===id)).filter(Boolean),gs=G.filter(g=>g[2]===d[6]).slice(0,8);
  h+='<p class="what">「資訊」不是一門技術，而是好幾個領域疊在一起。下面這張圖由下往上：先有硬體，硬體之間用網路連起來，上面跑作業系統，再往上是資料和應用程式。虛線的雲端，代表下面這幾層可以改成用租的。右邊兩條是貫穿每一層的工作。點任何一塊看說明。</p>'+introMap([isel])
   +'<div class="dd"><h3>'+d[1]+' '+d[2]+'</h3><p>'+d[3]+'</p><p class="ex">生活裡的例子：'+d[4]+'</p><p class="ex">常見的角色：'+d[5]+'</p>'
   +(gs.length?'<div class="lk"><span>常聽到的名詞</span>'+gs.map(g=>'<button class="chipb" data-term="'+esc0(g[0])+'">'+esc0(g[0])+'</button>').join('')+'</div>':'')
   +(ts.length?'<div class="lk"><span>可以動手試的主題</span>'+ts.map(t=>'<button class="chipb t" data-go="'+t.id+'">'+t.ic+' '+t.t+'</button>').join('')+'</div>':'<div class="lk"><span>這一塊的技術主題還在準備中</span></div>')+'</div>';}
 else if(ich===1){const s=STORY[istep];
  h+='<p class="what">用「在手機上訂一張票」這件事，看每個領域各自做了什麼。按「下一步」，圖上亮起來的就是這一步用到的領域。</p>'+introMap(s[0])
   +'<div class="dd"><div class="stepno">第 '+(istep+1)+' 步，共 '+STORY.length+' 步</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p><p class="ex">用到的領域：'+s[0].map(id=>DOM.find(x=>x[0]===id)[2]).join('、')+'</p></div>'
   +'<div class="ctl"><button class="btn" id="ipv"'+(istep?'':' disabled')+'>上一步</button><button class="btn pri" id="inx">'+(istep+1<STORY.length?'下一步':'從頭再看')+'</button><div class="dots">'+STORY.map((x,i)=>'<i class="'+(i<=istep?'on':'')+'"></i>').join('')+'</div></div>';}
 else if(ich===2){h+='<p class="what">資訊人員不是「會修電腦的人」一種而已。下面是常見的分工，小單位裡常常一個人兼好幾個。</p><div class="gls">'+ROLES.map(r=>'<div class="gt"><b>'+r[0]+'</b><div class="d">'+r[1]+'</div></div>').join('')+'</div>';}
 else{h+='<p class="what">有了全貌之後，建議照這個順序看技術主題，每個都可以自己動手操作。遇到不懂的詞，隨時回「名詞查詢」。</p><div class="grid">'+START.map((id,i)=>{const t=T.find(x=>x.id===id);return '<button class="tp" data-go="'+id+'"><span class="ic">'+(i+1)+'</span><span><b>'+t.t+'</b><span class="s">'+t.s+'</span></span></button>';}).join('')+'</div><div class="ctl"><button class="btn" data-go="topics">看全部技術主題</button><button class="btn" data-go="terms">名詞查詢</button></div>';}
 h+='</div>';V.querySelector('#vib').innerHTML=h;
 V.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{ich=+b.dataset.ch;intro();});
 V.querySelectorAll('.dm').forEach(b=>b.onclick=()=>{if(ich!==0){ich=0;}isel=b.dataset.d;intro();});
 V.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{gq=b.dataset.term;location.hash='terms';});
 bindGo(V);const nx=$('inx');if(nx){nx.onclick=()=>{istep=istep+1<STORY.length?istep+1:0;intro();};$('ipv').onclick=()=>{istep=Math.max(0,istep-1);intro();};}
}
