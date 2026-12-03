// 併入名詞查詢的課文名詞：補上英文對照和例句 [英文, 例句]
const GX={
'位元':['bit','「這條線路每秒可以傳一億個位元。」'],'位元組':['byte','「這個檔案有幾個位元組？」'],'KB、MB、GB':['kilobyte / megabyte / gigabyte','「附件超過 20MB 寄不出去。」'],
'程式':['program','「這個程式跑不起來。」'],'檔案':['file','「檔案放在共用資料夾裡。」'],'資料夾':['folder','「幫我開一個新的資料夾。」'],'副檔名':['file extension','「把副檔名顯示出來再看一次。」'],
'安裝':['install','「這個軟體要管理員權限才能安裝。」'],'執行':['run / execute','「點兩下就會執行。」'],'管理員權限':['administrator privilege','「這個動作需要管理員權限。」'],
'開機磁碟':['boot disk','「開機磁碟的順序設錯了。」'],'安全模式':['safe mode','「先進安全模式看看。」'],'工作管理員':['Task Manager','「開工作管理員看是哪個程式佔滿了。」'],'使用率':['utilization','「磁碟使用率一直是 100%。」'],'固態硬碟':['SSD','「換成固態硬碟之後開機快很多。」'],
'群組':['group','「把他加進會計部的群組。」'],'拒絕存取':['access denied','「點進去就顯示拒絕存取。」'],'列印佇列':['print queue','「列印佇列裡卡了一份。」'],'離線':['offline','「印表機顯示離線。」'],'鏡像':['mirroring','「兩顆硬碟做鏡像。」'],'重建':['rebuild','「換上新硬碟後正在重建。」'],
'電信業者':['ISP','「這要問電信業者，線路是他們的。」'],'海底電纜':['submarine cable','「海纜斷了，連國外變慢。」'],'路由':['routing','「路由設錯，封包送不到。」'],'租約':['lease','「租約到期，IP 被收回了。」'],'169.254':['APIPA','「IP 是 169.254 開頭，沒拿到位址。」'],
'共用密碼':['pre-shared key (PSK)','「Wi-Fi 的共用密碼該換了。」'],'企業版（802.1X）':['WPA-Enterprise','「公司的無線網路用企業版，要用自己的帳號登入。」'],'RADIUS':['RADIUS','「無線網路的驗證是 RADIUS 在做。」'],
'TCP':['Transmission Control Protocol','「這個服務走 TCP 443。」'],'UDP':['User Datagram Protocol','「視訊走 UDP。」'],'Mbps':['megabits per second','「我們的線路是 300 Mbps。」'],
'網段':['subnet','「這兩台不在同一個網段。」'],'子網路遮罩':['subnet mask','「遮罩設成 255.255.255.0。」'],'/24':['CIDR notation','「這個網段是 192.168.1.0/24。」'],'廣播':['broadcast','「有設備在狂發廣播。」'],
'規則':['rule / policy','「防火牆要加一條規則。」'],'預設拒絕':['default deny','「沒有列在規則裡的，預設拒絕。」'],'VPN 閘道':['VPN gateway','「VPN 閘道的韌體要更新。」'],'第二因素':['second factor','「登入時要輸入第二因素。」'],
'SMTP':['Simple Mail Transfer Protocol','「寄信走 SMTP。」'],'MX':['mail exchanger record','「MX 紀錄指到哪一台？」'],'SPF、DKIM、DMARC':['SPF / DKIM / DMARC','「我們的網域有設 SPF、DKIM、DMARC 嗎？」'],
'標籤':['tag','「這個標籤少了結尾。」'],'通訊協定':['protocol','「網址開頭的 https 是通訊協定。」'],'主機名稱':['hostname','「主機名稱打錯了。」'],'路徑':['path','「路徑後面多了一個斜線。」'],'查詢參數':['query string','「把頁數放在查詢參數裡。」'],
'DNS 查詢':['DNS lookup','「DNS 查詢失敗。」'],'建立連線':['connection establishment','「連線建立不起來。」'],'加密交握':['TLS handshake','「卡在加密交握這一步。」'],'請求和回應':['request / response','「請求送出去了，沒有回應。」'],
'代管主機':['web hosting','「網站放在代管主機上。」'],'請求':['request','「這個請求被擋掉了。」'],'方法':['HTTP method','「這支 API 只接受 POST 方法。」'],'金鑰':['API key','「金鑰不要寫在程式裡。」'],
'釣魚網站':['phishing site','「那是釣魚網站，網址差一個字。」'],'明文':['plaintext','「密碼不能用明文傳。」'],'憑證機構（CA）':['Certificate Authority','「這張憑證是哪一家 CA 發的？」'],'有效期限':['validity period','「憑證的有效期限剩三天。」'],'自簽憑證':['self-signed certificate','「測試機用自簽憑證，所以會跳警告。」'],
'健康檢查':['health check','「健康檢查沒過，被踢出去了。」'],'原生 App':['native app','「這是原生 App，不是網頁包的。」'],'應用程式商店':['app store','「新版還在商店審核。」'],
'需求':['requirement','「需求還沒確認。」'],'測試':['testing','「還沒測試不能上線。」'],'維運':['operations','「上線後由維運團隊接手。」'],
'輸出編碼':['output encoding','「顯示留言之前要做輸出編碼。」'],'HttpOnly':['HttpOnly','「登入用的 Cookie 要設 HttpOnly。」'],'CSRF':['Cross-Site Request Forgery','「這個表單沒有防 CSRF。」'],'SameSite':['SameSite','「Cookie 的 SameSite 設成 Lax。」'],'隨機權杖':['CSRF token','「表單裡要帶隨機權杖。」'],
'輪詢':['polling','「現在是每五秒輪詢一次。」'],'連線':['connection','「連線數滿了。」'],'多工':['multiplexing','「HTTP/2 支援多工。」'],'QUIC':['QUIC','「HTTP/3 底下跑的是 QUIC。」'],'外掛':['plug-in','「這個系統要裝外掛才能用。」'],'權限詢問':['permission prompt','「瀏覽器跳出權限詢問。」'],
'正規化':['normalization','「這張表沒有做正規化，資料重複很多。」'],'全表掃描':['full table scan','「這個查詢在做全表掃描。」'],'XML':['Extensible Markup Language','「對方只收 XML。」'],'UTF-8':['UTF-8','「存檔時選 UTF-8。」'],'Big5':['Big5','「舊系統匯出來的是 Big5。」'],
'FTP':['File Transfer Protocol','「還有系統在用 FTP 傳檔。」'],'SFTP':['SSH File Transfer Protocol','「改用 SFTP 交換檔案。」'],'允許清單':['allowlist','「上傳只接受允許清單上的檔案類型。」'],'離線備份':['offline backup','「至少要有一份離線備份。」'],
'間接識別':['indirect identification','「這幾個欄位合起來可以間接識別。」'],'特種個資':['sensitive personal data','「病歷是特種個資。」'],'密碼管理器':['password manager','「密碼交給密碼管理器記。」'],'自動更新':['automatic update','「自動更新不要關掉。」'],
'常見密碼清單':['common password list','「這組密碼在常見密碼清單上。」'],'帳號鎖定':['account lockout','「打錯五次，帳號鎖定了。」'],'密碼噴灑':['password spraying','「昨晚有人對 VPN 做密碼噴灑。」'],'寄件者位址':['sender address','「看一下寄件者位址，不是公司的網域。」'],'通報':['reporting','「發現異常要馬上通報。」'],
'木馬':['trojan','「那個破解程式裡夾了木馬。」'],'蠕蟲':['worm','「蠕蟲會自己找下一台。」'],'竊資程式':['infostealer','「瀏覽器存的密碼被竊資程式偷走。」'],'隔離':['isolation / containment','「那台電腦先隔離。」'],'保留現場':['evidence preservation','「不要關機，保留現場。」'],
'鹽':['salt','「密碼雜湊有加鹽嗎？」'],'遠端桌面':['Remote Desktop (RDP)','「用遠端桌面連進去看。」'],'跳板機':['jump server / bastion host','「要先登入跳板機。」'],'橫向移動':['lateral movement','「攻擊者從這台橫向移動到伺服器。」'],'雙重勒索':['double extortion','「現在的勒索集團多半是雙重勒索。」'],
'服務台':['service desk / help desk','「有問題先打給服務台。」'],'升級處理':['escalation','「這件事要升級處理。」'],'網域控制站':['domain controller (DC)','「網域控制站連不上，大家都登不進去。」'],'映像檔':['image','「用同一個映像檔部署。」'],
'門檻':['threshold','「告警的門檻設在 80%。」'],'告警疲勞':['alert fatigue','「告警太多，大家已經告警疲勞。」'],'變更申請':['change request','「改防火牆要先送變更申請。」'],'還原計畫':['rollback plan','「還原計畫寫了嗎？」'],'異地備援':['disaster recovery site','「異地備援每年要演練切換。」'],
'編譯':['compile','「編譯沒過。」'],'直譯':['interpret','「Python 是直譯式語言。」'],'推送':['push','「改完記得推送。」'],'訓練':['training','「這個模型是用什麼資料訓練的？」'],'訓練資料':['training data','「訓練資料裡沒有中文。」'],'推論':['inference','「我們只做推論，不自己訓練。」'],
'知識截止':['knowledge cutoff','「它的知識截止在去年。」'],'查證':['verification','「AI 給的條文要查證。」'],'工具':['tool','「這個代理可以用搜尋和行事曆兩種工具。」'],'人工確認':['human approval','「寄信前要人工確認。」'],'外部內容':['external content','「讓 AI 讀外部內容要小心。」']
};

Object.assign(GX,{'共用資料夾':['shared folder','「檔案放在共用資料夾，不要放桌面。」'],'雲端硬碟':['cloud drive','「連結是雲端硬碟的，要先登入。」'],'歷史版本':['version history','「從歷史版本把昨天的內容救回來。」'],'授權':['license','「這套軟體的授權買了幾套？」'],'授權條款':['license agreement','「條款寫明不能用在商業用途。」'],'訂閱制':['subscription','「這套改成訂閱制，每年要續約。」'],'商用授權':['commercial license','「公司用要買商用授權。」'],'單元測試':['unit test','「這個函式有寫單元測試嗎？」'],'整合測試':['integration test','「整合測試時才發現兩邊欄位對不上。」'],'使用者驗收':['UAT','「下週請各單位來做使用者驗收。」'],'自動化測試':['automated test','「每次修改都會跑自動化測試。」'],'重現':['reproduce','「這個問題我重現不出來。」'],'錯誤訊息':['error message','「把錯誤訊息截圖給我。」'],'背景':['context','「先把背景說清楚，它才知道要寫給誰看。」'],'範例':['example','「給它一個範例，格式就會照著寫。」']});
