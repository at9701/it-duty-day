// 實景圖：左邊是可以操作的瀏覽器視窗，右邊是 API、後端程式、資料庫。
// 每一步的畫面 = 前面所有步驟的 st 疊起來；fx 是只在這一步播放的動作。
const DB0=[[1001,42,'2026-11','鍵盤',1200],[1002,17,'2026-11','滑鼠',450],[1003,42,'2026-11','螢幕',5900],[1004,42,'2026-10','耳機',990],[1005,8,'2026-11','網路線',150]];
const ROUTES=[['GET','/api/orders','查訂單清單（回 JSON）'],['GET','/orders/:id','訂單頁面（回 HTML）'],['POST','/api/orders','新增訂單']];
const LN={br:'前端',api:'API',be:'後端程式',db:'資料庫'};
let PLAY={db:DB0.map(r=>r.slice())};
const money=n=>n.toLocaleString('en-US');
const C1='從 Cookie 查出你是誰：sid=abc123 → 會員 42';
const HDR='Host: shop.example\nCookie: sid=abc123\n';
const FLOW={
 query(m){const rows=PLAY.db.filter(r=>r[1]===42&&r[2]===m),n=rows.length;
  return [
  {st:{load:1,msg:'',res:[],searched:0,hit:null,be:[],done:0,bad:null,route:null,wt:'前端送出的請求',wire:'GET /api/orders?month='+m+' HTTP/1.1\n'+HDR+'Accept: application/json'},fx:{act:'br',press:'go'},x:'按下「查詢」。前端的 JavaScript 先檢查格式，然後組出一個 HTTP 請求。登入時拿到的 Cookie，瀏覽器會自動附上。畫面先顯示「查詢中」。'},
  {st:{route:0},fx:{pk:['br','api','GET /api/orders?month='+m]},x:'請求先到 API。API 是後端對外開的窗口：清單上寫明了哪些路徑、哪種方法可以用，各會回什麼。這個請求對到第一條。不在清單上的路徑一律回 404。'},
  {st:{be:[C1,'檢查權限：會員只能看自己的訂單','檢查參數：month 是合法的年月'],done:3},fx:{act:'be',tick:1},x:'後端程式接手，先做三項檢查。這些一定要在後端做：前端的程式在使用者手上，按 F12 就能改，請求也可以不經過網頁直接偽造。'},
  {st:{be:[C1,'檢查權限：會員只能看自己的訂單','檢查參數：month 是合法的年月','向資料庫查詢'],done:4,wt:'後端送給資料庫的查詢',wire:"SELECT id, item, amount\nFROM orders\nWHERE member_id = ? AND month = ?\n\n參數：42, '"+m+"'"},fx:{pk:['be','db','SQL 查詢']},x:'檢查通過，後端用 SQL 向資料庫要資料。「會員 42」是後端自己從登入狀態查出來的，不是前端傳來的，所以沒辦法靠改參數去查別人的訂單。查詢條件用參數另外帶入，不直接拼進 SQL。'},
  {st:{hit:rows.map(r=>r[0])},fx:{act:'db',scan:1},x:'資料庫在 orders 資料表裡比對條件：會員是 42，而且月份是 '+m+'。'+(n?'有 '+n+' 筆符合。':'沒有任何一筆符合。這不算錯誤，只是結果是空的。')+'資料量大的時候靠索引直接定位，不用整張表從頭翻。'},
  {st:{be:[C1,'檢查權限：會員只能看自己的訂單','檢查參數：month 是合法的年月','向資料庫查詢','把結果轉成 JSON'],done:4},fx:{pk:['db','be',n+' 筆資料']},x:'資料庫把結果回給後端。資料庫只跟後端說話，不會直接對外開放。'},
  {st:{done:5,wt:'後端回給前端的回應',wire:'HTTP/1.1 200 OK\nContent-Type: application/json\n\n'+(n?'[\n'+rows.map(r=>'  {"id":'+r[0]+',"item":"'+r[3]+'","amount":'+r[4]+'}').join(',\n')+'\n]':'[]')},fx:{pk:['be','br','200 OK ＋ JSON']},x:'後端只挑出畫面需要的欄位，整理成 JSON 回傳，並附上狀態碼 200（成功）。回應裡只有資料，沒有任何版面。'},
  {st:{load:0,searched:1,res:rows.map(r=>[r[0],r[3],money(r[4])])},fx:{act:'br',rows:1},x:'前端收到 JSON，把它畫成表格，「查詢中」消失。網址沒有變、整頁也沒有重新載入，只更新了這一塊。這種「背景要資料、局部更新」是現在網站的主流做法。'}];},
 link(id){const r=PLAY.db.find(x=>x[0]===id);
  return [
  {st:{url:'shop.example/orders/'+id,pg:'blank',link:null,msg:'',hit:null,be:[],done:0,bad:null,route:null,wt:'瀏覽器送出的請求',wire:'GET /orders/'+id+' HTTP/1.1\n'+HDR+'Accept: text/html'},fx:{act:'br'},x:'點連結的意思是「請瀏覽器去拿另一個網址的整個頁面」。網址列馬上換了，原本的頁面被丟掉，畫面先變空白。'},
  {st:{route:1},fx:{pk:['br','api','GET /orders/'+id]},x:'請求到了 API，對到第二條。跟查詢很像，差別在 Accept：這次要的是一整頁 HTML，不是 JSON。'},
  {st:{be:[C1,'檢查：訂單 '+id+' 是會員 42 的嗎？'],done:2},fx:{act:'be',tick:1},x:'後端一樣先檢查。第二項特別重要：如果只檢查「有沒有登入」，沒檢查「這張訂單是不是你的」，那麼把網址的編號改掉，就能看到別人的訂單。'},
  {st:{be:[C1,'檢查：訂單 '+id+' 是會員 42 的嗎？','向資料庫查詢'],done:3,wt:'後端送給資料庫的查詢',wire:'SELECT id, item, amount, month\nFROM orders\nWHERE id = ? AND member_id = ?\n\n參數：'+id+', 42'},fx:{pk:['be','db','SQL 查詢']},x:'查詢條件同時帶上訂單編號和會員編號，不是你的訂單就查不到。'},
  {st:{hit:[id]},fx:{act:'db',scan:1},x:'資料庫找到這一筆。'},
  {st:{be:[C1,'檢查：訂單 '+id+' 是會員 42 的嗎？','向資料庫查詢','把資料套進 HTML 範本'],done:3},fx:{pk:['db','be','1 筆資料']},x:'資料回到後端。'},
  {st:{done:4,wt:'後端回給瀏覽器的回應',wire:'HTTP/1.1 200 OK\nContent-Type: text/html\n\n<!doctype html>\n<title>訂單 '+id+'</title>\n<h1>訂單 '+id+'</h1>\n<p>品項：'+r[3]+'</p>\n<p>金額：'+money(r[4])+' 元</p>\n…'},fx:{pk:['be','br','200 OK ＋ HTML']},x:'這次後端把資料套進 HTML 範本，回傳一整頁已經排好的 HTML。'},
  {st:{pg:'detail',detail:[id,r[3],money(r[4]),r[2]]},fx:{act:'br'},x:'瀏覽器讀 HTML，整頁重新畫出來。兩種做法比一比：這種是「後端組好整頁」，簡單直接；查詢那種是「後端只給資料、前端自己畫」，操作起來比較順。實際的網站常常兩種混著用。'}];},
 tamper(){return [
  {st:{url:'shop.example/orders/1002',pg:'blank',link:null,msg:'',hit:null,be:[],done:0,bad:null,route:null,wt:'瀏覽器送出的請求',wire:'GET /orders/1002 HTTP/1.1\n'+HDR+'Accept: text/html'},fx:{act:'br'},x:'你直接把網址列的編號改成 1002。這張訂單是別人（會員 17）的。網址本來就是使用者想怎麼改就怎麼改的東西。'},
  {st:{route:1},fx:{pk:['br','api','GET /orders/1002']},x:'對 API 來說，這是一個格式完全正確的請求，照樣收下。'},
  {st:{be:[C1,'檢查：訂單 1002 是會員 42 的嗎？'],done:1,bad:1},fx:{act:'be',tick:1},x:'關鍵在這裡。後端查到訂單 1002 屬於會員 17，不是你，檢查不通過。少了這項檢查的網站，就會把別人的資料交出去；這是實務上非常常見的漏洞。'},
  {st:{wt:'後端回給瀏覽器的回應',wire:'HTTP/1.1 403 Forbidden\nContent-Type: text/html\n\n<h1>沒有權限</h1>'},fx:{pk:['be','br','403 Forbidden','bad']},x:'後端直接回 403（知道你是誰，但你沒有權限）。訂單的內容完全沒有離開後端。'},
  {st:{pg:'err',err:[403,'你沒有權限查看這筆訂單']},fx:{act:'br'},x:'瀏覽器顯示錯誤頁。保護資料的是後端的檢查，不是「畫面上沒有那個連結」。'}];},
 add(item){const id=Math.max(...PLAY.db.map(r=>r[0]))+1,price=300,db2=PLAY.db.concat([[id,42,'2026-12',item,price]]);
  const body='{"item":"'+item.replace(/["\\]/g,'')+'"}';
  return [
  {st:{load:1,msg:'',hit:null,be:[],done:0,bad:null,route:null,wt:'前端送出的請求',wire:'POST /api/orders HTTP/1.1\n'+HDR+'Content-Type: application/json\n\n'+body},fx:{act:'br',press:'add'},x:'按下「新增」。要後端新增或修改資料時用 POST，資料放在請求的內容裡，不放在網址上。'},
  {st:{route:2},fx:{pk:['br','api','POST /api/orders']},x:'請求到了 API，對到第三條。同一個路徑 /api/orders，GET 是查、POST 是新增，方法不同，做的事就不同。'},
  {st:{be:[C1,'檢查內容：品項不是空的、長度合理','金額由後端依價目表決定'],done:3},fx:{act:'be',tick:1},x:'後端檢查送來的內容。注意第三項：價格是後端自己決定的，不採用前端傳來的數字。只要是前端送來的東西，都要當成可能被改過。'},
  {st:{be:[C1,'檢查內容：品項不是空的、長度合理','金額由後端依價目表決定','寫入資料庫'],done:4,wt:'後端送給資料庫的指令',wire:"INSERT INTO orders (member_id, month, item, amount)\nVALUES (?, ?, ?, ?)\n\n參數：42, '2026-12', '"+item+"', "+price},fx:{pk:['be','db','SQL 寫入']},x:'後端用 INSERT 指令請資料庫新增一筆。'},
  {st:{db:db2,hit:[id]},fx:{act:'db',ins:id},x:'資料庫寫入新的一列，並自動配發下一個編號 '+id+'。看右下角的資料表，多了一筆。'},
  {st:{},fx:{pk:['db','be','新編號 '+id]},x:'資料庫回報成功和新的編號。'},
  {st:{wt:'後端回給前端的回應',wire:'HTTP/1.1 201 Created\nLocation: /api/orders/'+id+'\nContent-Type: application/json\n\n{"id":'+id+',"item":"'+item.replace(/["\\]/g,'')+'","amount":'+price+'}'},fx:{pk:['be','br','201 Created']},x:'後端回 201（已建立），並告訴前端新資料的位置和內容。'},
  {st:{load:0,inp:'2026-12',searched:1,res:db2.filter(r=>r[1]===42&&r[2]==='2026-12').map(r=>[r[0],r[3],money(r[4])])},fx:{act:'br',rows:1},x:'前端把新的一筆顯示出來。重點是：畫面上看到的只是結果，資料真正存在的地方是資料庫。重新整理頁面、換一台電腦登入，它都還在。',commit:db2}];}
};
const HOME={url:'shop.example/orders',pg:'app',inp:'',res:[],searched:0,msg:'',load:0,link:null,hit:null,be:[],done:0,bad:null,route:null,wire:null,db:null};
const LABS={
 play(){PLAY={db:DB0.map(r=>r.slice())};return [{st:Object.assign({},HOME),fx:{act:'br'},x:'左邊的視窗可以真的操作。試試看：在月份輸入 2026-11 再按「查詢」；查到之後點訂單編號；在下面新增一筆訂單；或是按視窗下方的按鈕偷改網址。每做一個動作，右邊就會播放後端怎麼處理。'}];},
 q(){PLAY={db:DB0.map(r=>r.slice())};return [
  {st:Object.assign({},HOME),fx:{act:'br'},x:'這是一個「我的訂單」頁面。頁面本身（HTML、CSS、JavaScript）已經下載到你的瀏覽器裡，這些就是前端。右邊的 API、後端程式和資料庫都在遠端的機房，你看不到。'},
  {st:{inp:'2026-11'},fx:{act:'br',type:1},x:'你在月份欄位輸入資料。這時候所有事情都只發生在你的瀏覽器裡，後端完全不知道你打了什麼。'}].concat(FLOW.query('2026-11'));},
 l(){PLAY={db:DB0.map(r=>r.slice())};return [
  {st:Object.assign({},HOME,{inp:'2026-11',searched:1,res:[[1001,'鍵盤','1,200'],[1003,'螢幕','5,900']],link:1001}),fx:{act:'br'},x:'訂單編號是一個連結，它背後就是一個網址：/orders/1001。接下來看點下去會發生什麼。'}].concat(FLOW.link(1001));}
};
const cum=(sc,n)=>Object.assign({},...sc.steps.slice(0,n+1).map(s=>s.st||{}));
function playRun(steps){const sc=S(),base=cum(sc,sc.steps.length-1);const last=sc.steps[sc.steps.length-1];if(last.commit)PLAY.db=last.commit;
 steps[0].st=Object.assign({},base,steps[0].st);sc.steps=steps;$('dots').innerHTML=steps.map(()=>'<i></i>').join('');setAuto(true);go(0);}
function labRender(sc,n){
 const st=cum(sc,n),pv=n?cum(sc,n-1):{},fx=sc.steps[n].fx||{},an=!still,ready=sc.lab==='play'&&n===sc.steps.length-1,dis=ready?'':' disabled';
 if(ready&&sc.steps[n].commit)PLAY.db=sc.steps[n].commit;
 const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const u=$('L-url');u.textContent='🔒 '+st.url;u.className='url'+(pv.url&&pv.url!==st.url?' chg':'');
 const res=st.res||[];let h='';
 if(st.pg==='blank')h='<div class="blank">載入中…</div>';
 else if(st.pg==='detail')h='<h4>訂單 '+st.detail[0]+'</h4><div>品項：'+esc(st.detail[1])+'</div><div>金額：'+st.detail[2]+' 元</div><div>月份：'+st.detail[3]+'</div><div><button class="lk" id="L-back"'+dis+'>← 回訂單列表</button></div>';
 else if(st.pg==='err')h='<div class="errp"><b>'+st.err[0]+'</b><span>'+st.err[1]+'</span><button class="lk" id="L-back"'+dis+'>← 回訂單列表</button></div>';
 else{h='<h4>我的訂單</h4><div class="f">月份 <input class="inp" id="L-in" maxlength="7" placeholder="2026-11" value="'+(fx.type&&an?'':esc(st.inp||''))+'"'+dis+'><button class="bt'+(fx.press==='go'&&an?' press':'')+'" id="L-go"'+dis+'>查詢</button></div>';
  if(st.msg)h+='<div class="msg">'+st.msg+'</div>';
  if(st.load)h+='<div class="ld">處理中…</div>';
  if(res.length)h+='<table><tr><th>編號</th><th>品項</th><th>金額</th></tr>'+res.map((r,i)=>'<tr'+(fx.rows&&an?' class="in" style="animation-delay:'+(i*.3)+'s"':'')+'><td><button class="lk'+(st.link===r[0]?' hl':'')+'" data-id="'+r[0]+'"'+dis+'>'+r[0]+'</button></td><td>'+esc(r[1])+'</td><td>'+r[2]+'</td></tr>').join('')+'</table>';
  else if(!st.load)h+='<div class="hint">'+(st.searched?'這個月份沒有訂單。':'輸入月份後按查詢（示範資料在 2026-10 和 2026-11）。')+'</div>';
  if(sc.lab==='play')h+='<div class="f add">新增訂單 <input class="inp" id="L-it" maxlength="10" placeholder="品項，例如 滑鼠墊"'+dis+'><button class="bt'+(fx.press==='add'&&an?' press':'')+'" id="L-add"'+dis+'>新增</button></div>';}
 $('L-pg').innerHTML=h;
 const tam=$('L-tam');tam.hidden=sc.lab!=='play';tam.disabled=!ready;
 if(fx.type&&an){const e=$('L-in'),t=st.inp;let i=0;const iv=setInterval(()=>{e.value=t.slice(0,++i);if(i>=t.length)clearInterval(iv);},170);labT.push(iv);}
 $('L-rt').innerHTML=ROUTES.map((r,i)=>'<li class="'+(st.route===i?'on':'')+'"><code>'+r[0]+' '+r[1]+'</code><span>'+r[2]+'</span></li>').join('');
 const be=st.be||[],d0=fx.tick?(pv.done||0):st.done,nb=st.bad==null?st.done:st.bad+1;
 $('L-ck').innerHTML=be.length?'<ol>'+be.map((x,i)=>'<li class="'+(st.bad===i?'bad':i<st.done?'ok':'')+(fx.tick&&an&&i>=d0&&i<nb?' pop" style="animation-delay:'+((i-d0)*.6)+'s':'')+'">'+esc(x)+'</li>').join('')+'</ol>':'<div class="idle">等待請求…</div>';
 const hit=st.hit||null,rows=st.db||PLAY.db;
 $('L-tb').innerHTML='<table><tr><th>編號</th><th>會員</th><th>月份</th><th>品項</th></tr>'+rows.map((r,i)=>'<tr class="'+(hit&&!(fx.scan&&an)?(hit.includes(r[0])?'hit':'dim'):'')+(fx.scan&&an?' scan" style="animation-delay:'+(i*.22)+'s':'')+(fx.ins===r[0]&&an?' in':'')+'"><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+esc(r[3])+'</td></tr>').join('')+'</table>';
 if(fx.scan&&an)labT.push(setTimeout(()=>{$('L-tb').querySelectorAll('tr').forEach((tr,i)=>{if(i)tr.className=hit.includes(rows[i-1][0])?'hit':'dim';});},1500));
 $('L-wire').hidden=!st.wire;if(st.wire){$('L-wt').textContent=st.wt;$('L-wx').textContent=st.wire;}
 const pk=fx.pk,P=$('L-pk');
 ['br','api','be','db'].forEach(k=>$('L-'+k).className='lb '+k+((fx.act===k||(pk&&pk[0]===k))?' act':''));
 $('ch').innerHTML=pk?'<span class="chip '+(pk[3]||'')+'">'+LN[pk[0]]+' → '+LN[pk[1]]+'：'+esc(pk[2])+'</span>':'';
 P.style.transition='none';P.style.opacity=0;P.className='lpk '+((pk&&pk[3])||'');
 if(pk&&an){const L=$('lab').getBoundingClientRect(),c=k=>{const r=$('L-'+k).getBoundingClientRect();return [r.left-L.left+r.width/2,r.top-L.top+r.height/2];};
  P.textContent=pk[2];const a=c(pk[0]),b=c(pk[1]),w=P.offsetWidth/2,hh=P.offsetHeight/2,cl=x=>Math.max(4,Math.min(L.width-w*2-4,x-w));
  P.style.transform='translate('+cl(a[0])+'px,'+(a[1]-hh)+'px)';P.style.opacity=1;P.getBoundingClientRect();
  P.style.transition='transform 1.3s cubic-bezier(.45,0,.3,1),opacity .35s';P.style.transform='translate('+cl(b[0])+'px,'+(b[1]-hh)+'px)';
  labT.push(setTimeout(()=>{P.style.opacity=0;$('L-'+pk[0]).classList.remove('act');$('L-'+pk[1]).classList.add('act');},1500));}
 else if(pk){$('L-'+pk[0]).classList.remove('act');$('L-'+pk[1]).classList.add('act');}
 if(!ready)return;
 // 可以操作的狀態：接上真的事件
 const one=(x,extra)=>playRun([{st:Object.assign({load:0},extra),fx:{act:'br'},x}]);
 const q=()=>{const m=$('L-in').value.trim();if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(m))return one('前端自己就擋下來了：格式不對，沒有送出任何請求，右邊完全沒有動靜。這就是前端檢查的用途，省掉一趟來回。但有心人可以繞過網頁直接送請求，所以後端還是會再檢查一次。',{inp:m,msg:'月份格式要像 2026-11',route:null,be:[],hit:null,wire:null});
  const s=FLOW.query(m);s[0].st.inp=m;playRun(s);};
 const g=$('L-go');if(g){g.onclick=q;$('L-in').onkeydown=e=>{if(e.key==='Enter')q();e.stopPropagation();};
  $('L-it').onkeydown=e=>{if(e.key==='Enter')$('L-add').click();e.stopPropagation();};
  $('L-add').onclick=()=>{const it=$('L-it').value.trim(),m=$('L-in').value.trim();
   if(!it)return one('品項是空的，前端直接提醒，沒有送出請求。',{inp:m,msg:'請先輸入品項',route:null,be:[],hit:null,wire:null});
   if(PLAY.db.length>=8)return one('示範用的資料表先放到這裡。切換上面的分頁再回來，就會重新開始。',{inp:m,msg:'示範資料表已經放滿了',route:null,be:[],hit:null,wire:null});
   const s=FLOW.add(it);s[0].st.inp=m;playRun(s);};}
 $('L-pg').querySelectorAll('button[data-id]').forEach(b=>b.onclick=()=>playRun(FLOW.link(+b.dataset.id)));
 const bk=$('L-back');if(bk)bk.onclick=()=>one('回到訂單列表。',Object.assign({},HOME));
 tam.onclick=()=>playRun(FLOW.tamper());
}
