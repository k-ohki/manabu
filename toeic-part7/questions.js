/*
 * TOEIC Part 7 形式の練習問題(すべてこの教材のための自作)
 *
 * 1セットの書き方
 *   id   : 重複しない名前。学習記録のキーになるので、公開後は変えない
 *   lv   : 600 / 730 / 860(難しさの目安)
 *   name : メニューに出す名前
 *   docs : 文書の配列。1つなら1文書、2つ以上なら複数文書の問題になる
 *          1行に1文ずつ「英文 // 訳」と書く。空行で段落が変わる
 *          {1:語句}      1番の根拠。2つの問題に使うときは {1,3:語句}
 *          行頭に >      改行して1行だけで置く(宛先や見出しなど)
 *          行頭に @      チャットの発言者
 *          | a | b |     表。1行目が見出し
 *          - [1] -       文を入れる位置(文の挿入問題)
 *   qs   : 問題
 *     t  : aim=目的 / find=細部 / infer=推測 / not=NOT / mean=意図 / syn=語彙 / ins=文の挿入 / cross=複数文書
 *     q  : 設問
 *     a  : [選択肢, 理由] を4つ。先頭が正解(表示のときに並べ替える)
 *     ans: 並べ替えないときだけ書く。正解の位置(0から)
 */
const SETS = [
  { id: "600-elevator", lv: 600, name: "エレベーターの点検(社内連絡)", docs: [`
> To: All staff // 宛先: 全社員
> From: Facilities Management // 差出人: 施設管理部
> Date: July 27 // 日付: 7月27日

{1:The main elevator in Building A will be out of service} from Monday, August 3, through Wednesday, August 5, for its annual safety inspection. // A棟の主エレベーターは、年1回の安全点検のため、8月3日(月)から5日(水)まで停止します。
During this period, please use the stairs or the service elevator at the rear of the building. // この間は、階段か、建物の奥にある業務用エレベーターを使ってください。

Deliveries on those three days will be received at the Building B loading dock. // この3日間の配達は、B棟の搬入口で受け取ります。
{2:If you are expecting a large shipment, please let the front desk know at least one day ahead.} // 大きな荷物が届く予定の人は、少なくとも1日前に受付へ知らせてください。
`], qs: [
    { t: "aim", q: "Why was the memo sent?", a: [["To announce that an elevator will be unavailable", "out of service を unavailable と言い換えている"], ["To report that an elevator failed an inspection", "inspection はあるが、これから受ける点検で、不合格とは書いていない"], ["To ask staff to stay away from Building B", "B棟は荷物を受け取る場所として出てくるだけ"], ["To introduce a new delivery company", "配達の場所が変わるだけで、会社の話はない"]] },
    { t: "find", q: "What should employees do if they are expecting a large shipment?", a: [["Give the front desk advance notice", "let ... know を give notice、one day ahead を advance と言い換えている"], ["Meet the driver at the front desk", "受付には知らせるだけ。受け取るのはB棟"], ["Carry it up in the service elevator", "業務用エレベーターは人の移動の案内で出てくる"], ["Ask for delivery after August 5", "日を変えるようには求めていない"]] },
  ] },

  { id: "600-fitness", lv: 600, name: "ジムの開業(広告)", docs: [`
> Grand Opening: Riverside Fitness Center // 新規開業: リバーサイド・フィットネスセンター

Join us on {1:Saturday, September 12}, for our grand opening! // 9月12日(土)の開業にお越しください。
The first 50 visitors will receive a free water bottle. // 先着50名に水筒を無料で差し上げます。
{1:Everyone who signs up for an annual membership on opening day} will get 20 percent off the regular price. // 開業日に年間会員になった方は全員、通常価格から20%引きになります。

Our center has the latest exercise machines, {2:a heated indoor pool}, and {2:group classes} in yoga and dance. // 最新の運動器具、屋内温水プール、ヨガとダンスのグループレッスンがあります。
Trainers will give free 15-minute consultations throughout the day. // トレーナーが終日、15分の無料相談を行います。

Doors open at 9:00 A.M. // 午前9時に開きます。
{2:Parking is available} behind the building. // 建物の裏に駐車できます。
`], qs: [
    { t: "find", q: "Who can receive a discount?", a: [["People who join for a year on September 12", "annual membership を join for a year、opening day を日付に言い換えている"], ["The first 50 people to arrive", "先着50名がもらうのは水筒"], ["People who take a yoga class", "ヨガは設備の紹介に出てくるだけ"], ["Anyone who visits in September", "割引は開業日に会員になった人だけ"]] },
    { t: "not", q: "What is NOT mentioned as being offered at the center?", a: [["A café", "どこにも書かれていない。残りの3つは本文にある"], ["A place to swim", "a heated indoor pool の言い換えで、書かれている"], ["Dance lessons", "group classes in yoga and dance として書かれている"], ["Space for cars", "Parking の言い換えで、書かれている"]] },
  ] },

  { id: "600-projector", lv: 600, name: "プロジェクターの手配(チャット)", docs: [`
@ Aiko Mori (10:12 A.M.) // 
Hi, Ben. // こんにちは、ベン。
Do you have the projector for this afternoon's client presentation? // 今日の午後の顧客向け発表で使うプロジェクター、もう手元にある?

@ Ben Carter (10:14 A.M.) // 
I'm at the rental shop. // 今レンタル店にいるよ。
They have us down for tomorrow, {1:and nothing is available today}. // 店の記録では僕たちの予約が明日になっていて、今日は空きがないんだ。

@ Aiko Mori (10:15 A.M.) // 
Oh no. // 困ったな。
{1:I'm sure I asked for the 14th.} // 確かに14日で頼んだのに。

@ Ben Carter (10:16 A.M.) // 
Don't worry. // 大丈夫。
{2:Facilities keeps a spare one on the fifth floor.} // 施設課が5階に予備を1台置いているんだ。
Janet is already setting it up, but it has to be in Room B. // ジャネットがもう設置しているけど、場所はB会議室になる。

@ Aiko Mori (10:18 A.M.) // 
You're a lifesaver. // 助かった。
{3:I'll let the client know about the room} right away. // 部屋のこと、すぐに先方へ伝えるね。
`], qs: [
    { t: "mean", q: "At 10:14 A.M., what does Mr. Carter most likely mean when he writes, \"They have us down for tomorrow\"?", a: [["A reservation was recorded for the wrong day.", "have ... down は「記録している」。直後の「14日で頼んだ」が食い違いを示す"], ["The shop will be closed tomorrow.", "down を「止まる」と読んだ誤り。店の休みの話はない"], ["He is disappointed about the schedule.", "down を「落ち込む」と読んだ誤り"], ["The presentation has been moved to tomorrow.", "発表は今日の午後のまま"]] },
    { t: "find", q: "What is kept on the fifth floor?", a: [["Backup equipment", "a spare one(予備のプロジェクター)の言い換え"], ["Rental records", "予約の記録があるのは店"], ["Presentation handouts", "資料の話は出てこない"], ["Client files", "client は出てくるが、書類の話はない"]] },
    { t: "infer", q: "What will Ms. Mori most likely do next?", a: [["Contact a client", "let the client know を contact と言い換えている"], ["Go to the rental shop", "店にいるのはカーターさん"], ["Set up a projector", "設置しているのはジャネットさん"], ["Postpone a presentation", "予備が見つかったので、延期は要らない"]] },
  ] },

  { id: "730-coordinator", lv: 730, name: "マーケティング職(求人)", docs: [`
> Marketing Coordinator — GreenLeaf Organics // マーケティング担当 — グリーンリーフ・オーガニクス

GreenLeaf Organics, a producer of organic snacks, is seeking a full-time Marketing Coordinator for its Portland office. // 有機スナックを製造するグリーンリーフ・オーガニクスは、ポートランド事務所で常勤のマーケティング担当者を募集しています。
Duties include managing our social media accounts, planning promotional events, and preparing monthly reports. // 業務は、SNSの運用、販促イベントの企画、月次報告書の作成などです。

{1:Applicants must have} at least two years of marketing experience and {1:strong written communication skills}. // 2年以上のマーケティング経験と、高い文章力が必要です。
Experience in the food industry is preferred but not required. // 食品業界の経験があれば歓迎しますが、必須ではありません。
We offer a competitive salary, health benefits, and {2:the option to work remotely two days a week}. // 好待遇の給与、健康保険があり、週2日は在宅で勤務できます。

Send a résumé and cover letter to our personnel office by October 15. // 履歴書と送付状を、10月15日までに人事課へ送ってください。
{3:Interviews will be held during the first week of November.} // 面接は11月の第1週に行います。
`], qs: [
    { t: "find", q: "What is a requirement for the position?", a: [["The ability to write well", "strong written communication skills の言い換え"], ["A background in the food industry", "preferred but not required なので、必須ではない"], ["A degree in marketing", "求めているのは経験。学位の話はない"], ["Experience in managing employees", "managing の相手は SNS のアカウント"]] },
    { t: "infer", q: "What is indicated about the job?", a: [["Part of the work can be done from home.", "work remotely two days a week の言い換え"], ["It is a part-time position.", "full-time と書かれている"], ["It involves developing new snacks.", "スナックは会社の製品。業務は宣伝"], ["It includes regular overseas travel.", "出張の話は出てこない"]] },
    { t: "find", q: "What will happen in early November?", a: [["Candidates will meet with the company.", "Interviews will be held の言い換え"], ["Applications will be due.", "締め切りは10月15日"], ["The new employee will start work.", "勤務開始日は書かれていない"], ["A promotional event will be held.", "イベントは業務内容として出てくるだけ"]] },
  ] },

  { id: "730-bookstore", lv: 730, name: "書店の25周年(記事)", docs: [`
> A Bookstore That Kept Growing // 成長を続けた書店

Page & Vine will {2:mark its 25th anniversary} this Saturday with author readings, live music, and discounts on selected books. // ペイジ&ヴァインは今週土曜日、作家の朗読、生演奏、一部書籍の割引で25周年を祝う。
- [1] - // 

Owner Marta Reyes {1:opened the store in 2001 with one room} and a small collection of used novels. // 店主のマルタ・レイエスさんは2001年、1部屋と少しの古本の小説で店を開いた。
- [2] - // 
{1:Today it fills three floors} and hosts more than 60 community events a year. // 今では3つの階を占め、年に60回以上の地域イベントを開く。
"We survived online retail by becoming more than a bookstore," Ms. Reyes said. // 「書店以上のものになることで、ネット通販の時代を生き延びました」とレイエスさんは語る。
- [3] - // 
"People come here to meet, work, and share ideas." // 「人々はここへ、会い、働き、考えを交わしに来るのです」

{3:The store will open a second location in Fairview next spring.} // 来春には、フェアビューに2号店を開く。
- [4] - // 
`], qs: [
    { t: "infer", q: "What is suggested about Page & Vine?", a: [["It is much larger than it used to be.", "one room から three floors への変化をまとめている"], ["It sells only used books.", "古本は開店当時の話"], ["It is moving to Fairview.", "2号店を開くのであって、移転ではない"], ["It makes most of its money online.", "ネット通販は競争相手として出てくる"]] },
    { t: "syn", q: "In paragraph 1, the word \"mark\" is closest in meaning to", a: [["celebrate", "記念日が相手なので「祝う」"], ["grade", "「採点する」。答案などが相手のときの意味"], ["label", "「印をつける」。物が相手のときの意味"], ["notice", "「気づく」。朗読や演奏で気づくことはできない"]] },
    { t: "ins", q: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"It will be about half the size of the original.\"", ans: 3, a: [["[1]", "It が指す新しい店が、まだ出てきていない"], ["[2]", "前後は店の昔と今の話。will と合わない"], ["[3]", "発言の途中に割り込み、It の相手もない"], ["[4]", "It が直前の a second location を、the original が今の店を指す"]] },
  ] },

  { id: "730-library", lv: 730, name: "図書館の会議室(Webページ)", docs: [`
> Westbrook City Library: Meeting Rooms // ウェストブルック市立図書館: 会議室

Community groups and local businesses may reserve our meeting rooms free of charge, up to 60 days in advance. // 地域の団体と地元企業は、60日前から無料で会議室を予約できます。

| Room | Seats | Equipment | Available |
| A | 12 | Whiteboard | Every day |
| B | 30 | Whiteboard | Every day |
| {1:C} | 80 | Projector, sound system | {1:Saturday and Sunday} |

{2:All rooms must be empty 15 minutes before the library closes.} // どの部屋も、閉館の15分前までに退室してください。
{2:Closing time is 8:00 P.M. on weekdays} and 6:00 P.M. on weekends. // 閉館時刻は、平日は午後8時、週末は午後6時です。
Food and drinks are allowed in Rooms A and B only. // 飲食できるのはA室とB室だけです。
{3:Groups that cancel less than 24 hours before their reservation may not be allowed to book again.} // 予約の24時間前を過ぎて取り消した団体は、今後の予約をお断りすることがあります。
`], qs: [
    { t: "find", q: "What is true about Room C?", a: [["It cannot be used on weekdays.", "表の Saturday and Sunday を裏返して述べている"], ["Snacks may be served in it.", "飲食できるのはAとBだけ"], ["It has no audio equipment.", "表に sound system がある"], ["It can be booked 80 days ahead.", "80は席の数。予約は60日前から"]] },
    { t: "find", q: "By what time must a group leave Room B on a Wednesday?", a: [["7:45 P.M.", "平日の閉館は8時。その15分前"], ["8:00 P.M.", "閉館の時刻。退室はその15分前"], ["5:45 P.M.", "週末の場合の時刻"], ["6:00 P.M.", "週末の閉館時刻"]] },
    { t: "find", q: "What may happen to groups that cancel late?", a: [["They may be refused a room in the future.", "may not be allowed to book again の言い換え"], ["They may be charged a fee.", "利用は無料で、取り消し料の話はない"], ["They may be moved to a smaller room.", "部屋の変更の話はない"], ["They may have to wait 24 hours.", "24時間は取り消しの期限"]] },
  ] },

  { id: "860-invoice", lv: 860, name: "請求書の間違い(メール)", docs: [`
> To: Elena Fuchs // 宛先: エレナ・フックス
> From: Tomás Rivera // 差出人: トマス・リベラ
> Date: November 4 // 日付: 11月4日
> Subject: Invoice 3381 // 件名: 請求書 3381

> Dear Ms. Fuchs, // フックス様

Thank you for the prompt delivery of the chairs we ordered for our reception area. // 受付用に注文した椅子を早速お届けいただき、ありがとうございます。
They arrived in perfect condition, and visitors have already told us how comfortable they are. // 完全な状態で届き、来客からも座り心地がよいと言われています。

However, {1:the invoice that came with them lists twelve chairs}. // ただ、同封の請求書には12脚と記載されています。
{1:We ordered ten, and ten were delivered.} // 注文は10脚で、届いたのも10脚です。
{1:Could you send us a corrected version?} // 訂正したものを送っていただけますか。
Our accounting department {2:closes its books} for the month on the 25th, so we would need it before then in order to pay you on time. // 経理部が25日に当月の帳簿を締めるため、期日どおりにお支払いするには、それまでに必要です。

On a separate note, {3:we are furnishing a second office in January and would like desks from the same series}. // 別件ですが、1月に2つ目の事務所の家具をそろえる予定で、同じシリーズの机を希望しています。
{3:If you have a price list for large orders, I would be glad to see it.} // 大口注文の価格表があれば、ぜひ拝見したいです。
`], qs: [
    { t: "aim", q: "What is the main purpose of the e-mail?", a: [["To point out a billing error", "お礼は前置き。However のあとが本題"], ["To thank a supplier for good service", "お礼は最初の段落だけで、頼みごとは別にある"], ["To return two extra chairs", "12は請求書の数字。届いたのは10脚"], ["To complain about a late delivery", "prompt delivery と、早さに感謝している"]] },
    { t: "syn", q: "In paragraph 2, the word \"closes\" is closest in meaning to", a: [["finalizes", "帳簿を締める、つまりその月の分を確定させること"], ["shuts", "一番よく知られた意味だが、本を閉じるわけではない"], ["approaches", "「近づく」。close の別の意味からの連想"], ["blocks", "「ふさぐ」。道などが相手のときの意味"]] },
    { t: "infer", q: "What is suggested about Mr. Rivera's company?", a: [["It may buy more furniture.", "机を希望し、価格表を求めていることからわかる"], ["It will move to a new building in January.", "2つ目の事務所が増えるのであって、移転ではない"], ["It sells office furniture.", "売っているのはフックスさんの会社"], ["It usually pays its bills late.", "期日どおりに払いたいと書いている"]] },
  ] },

  { id: "860-quiet", lv: 860, name: "会議のない午前(社内報)", docs: [`
> Two Quiet Hours // 静かな2時間

{3:Since March, the design team has kept its calendar empty from 9:00 to 11:00 every morning.} // デザインチームは3月から、毎朝9時から11時まで予定を空けている。
No meetings are held, and messages may go unanswered until 11:00. // 会議はなく、連絡への返事も11時まで来ないことがある。
- [1] - // 

The idea came from team leader Noor Haddad, who noticed that designers were doing their most difficult work in the evening, after everyone else had left. // 発案したのはチームリーダーのヌール・ハダドさんだ。デザイナーが一番難しい仕事を、ほかの人が帰った夜にしていることに気づいた。
- [2] - // 
{1:"They had enough hours," she said. "They just never had two in a row."} // 「時間は足りていました。ただ、2時間続けて取れることがなかったのです」とハダドさんは言う。

The results are encouraging: projects are finished four days sooner on average, and overtime has fallen by a third. // 結果は心強い。企画は平均で4日早く終わり、残業は3分の1減った。
- [3] - // 
{4:The sales team, which depends on quick answers, found the wait frustrating.} // すばやい返事が頼りの営業チームは、待たされることに不満を感じた。
A telephone line for urgent questions has since {2:addressed most of their concerns}. // その後、緊急の質問用の電話を設けたことで、心配はほぼ解消した。
- [4] - // 

{3:Two other departments will begin similar trials in September.} // 9月には、ほかの2部門も同じような試みを始める。
{3:Management will study all three before deciding whether to introduce the practice company-wide.} // 経営陣は3つすべてを調べたうえで、全社に広げるかどうかを決める。
`], qs: [
    { t: "infer", q: "What problem did Ms. Haddad notice?", a: [["Designers could not concentrate for long during the day.", "「2時間続けて取れなかった」を言い換えている"], ["Designers did not have enough working hours.", "時間は足りていたと本人が言っている"], ["Designers were missing important meetings.", "会議の欠席の話はない"], ["Designers were slow to answer the sales team.", "返事の遅れは、始めたあとに出た不満"]] },
    { t: "syn", q: "In paragraph 3, the word \"addressed\" is closest in meaning to", a: [["resolved", "concerns(心配)が相手なので「対処して解消した」"], ["mailed", "「宛名を書く」からの連想。心配は郵送できない"], ["spoke to", "人や聴衆が相手のときの意味"], ["increased", "since のあとに改善を述べる流れと逆"]] },
    { t: "infer", q: "What is indicated about the practice?", a: [["It has not been adopted by the whole company.", "全社に広げるかは、これから決める"], ["It ended in September.", "9月は、ほかの2部門が始める時期"], ["It has caused projects to take longer.", "平均で4日早く終わっている"], ["It was suggested by the sales team.", "発案はデザインチームのリーダー"]] },
    { t: "ins", q: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Not everyone was pleased at first, however.\"", ans: 2, a: [["[1]", "まだ良い結果が出てこないので、however の相手がない"], ["[2]", "前後は発案のきっかけの話で、始めたあとの反応ではない"], ["[3]", "前が良い結果、次が営業チームの不満。向きが変わる場所"], ["[4]", "不満はもう解消したあとなので、順番が逆になる"]] },
  ] },

  { id: "730-workshop", lv: 730, name: "週末の講座(案内+メール)", docs: [`
> Harlow College: Workshops for Small Businesses // ハーロウ大学: 小規模事業者向け講座
> Saturday, May 16 // 5月16日(土)

| Workshop | Time | Room | Fee |
| Basic Bookkeeping | 9:00–11:00 | 204 | $30 |
| {2:Photos That Sell} | 9:00–10:30 | 118 | {3:$25} |
| {3:Writing for the Web} | {3:1:00–3:00} | 204 | {3:$30} |
| Talking to the Press | 1:30–3:00 | 120 | $20 |

{1:Fees include printed materials.} // 料金には印刷教材が含まれます。
{3:Register by May 8 and receive $5 off each workshop.} // 5月8日までに申し込むと、各講座が5ドル引きになります。
Workshops with fewer than six participants will be canceled, and fees will be returned in full. // 参加者が6名に満たない講座は中止し、料金を全額お返しします。
`, `
> To: Registration Office // 宛先: 受付係
> From: Owen Price // 差出人: オーウェン・プライス
> {3:Date: May 6} // 日付: 5月6日

I run a small pottery studio, and {3:please sign me up for two of your workshops} on May 16. // 小さな陶芸工房を営んでいます。5月16日の講座を2つ申し込みます。
{2,5:My bowls look dull in my online shop, so I would first like to learn how to take better pictures of them.} // ネットショップで器がぱっとしないので、まずは上手な写真の撮り方を学びたいです。
{3:In the afternoon, I will take the one that starts at 1:00.} // 午後は1時に始まる講座を受けます。
I have to leave by 3:15 to open my studio for the evening. // 夕方の営業のため、3時15分には出なければなりません。

{4:Could I pay by card when I arrive?} // 当日、着いてからカードで払えますか。
`], qs: [
    { t: "find", q: "What is included in the workshop fees?", a: [["Handouts", "printed materials の言い換え"], ["Lunch", "昼食の話は出てこない"], ["Parking", "駐車の話は出てこない"], ["A certificate", "修了証の話は出てこない"]] },
    { t: "cross", q: "Which workshop will Mr. Price most likely attend first?", a: [["Photos That Sell", "メールの「上手な写真を」を、案内の講座名と結びつける"], ["Basic Bookkeeping", "同じ9時開始だが、帳簿の話はしていない"], ["Writing for the Web", "ネットショップの話につられやすいが、これは午後1時の講座"], ["Talking to the Press", "午後1時30分の講座"]] },
    { t: "cross", q: "How much will Mr. Price most likely pay in total?", a: [["$45", "$25+$30。5月8日より前の申し込みなので、2講座で$10引き"], ["$55", "早い申し込みの割引を引いていない"], ["$50", "割引は1講座ごと。1回しか引いていない"], ["$40", "1時30分の講座($20)を選んで割引を1回だけ引いた額"]] },
    { t: "find", q: "What does Mr. Price ask about?", a: [["A method of payment", "pay by card の言い換え"], ["The location of a room", "部屋の質問はしていない"], ["The cancellation of a workshop", "中止の話は案内にあるだけ"], ["The number of participants", "人数の話は案内にあるだけ"]] },
    { t: "infer", q: "What is indicated about Mr. Price?", a: [["He sells his work on the Internet.", "my online shop の言い換え"], ["He teaches at Harlow College.", "受講する側"], ["His studio is closed on Saturdays.", "土曜の夕方に工房を開けると書いている"], ["He is a professional photographer.", "写真は習いたい側"]] },
  ] },

  { id: "730-catering", lv: 730, name: "昼食の配達(案内+メール+口コミ)", docs: [`
> Brightleaf Catering: Office Packages // ブライトリーフ・ケータリング: オフィス向けセット

| Package | Includes | Per person |
| Morning | Pastries, fruit, coffee | $9 |
| Classic | Chicken sandwiches, salad | $14 |
| {1:Garden} | {1:Vegetable sandwiches, soup} | $15 |
| Banquet | Roast beef, two side dishes | $26 |

Please order at least three business days ahead. // 3営業日前までにご注文ください。
{2:Delivery is free within 10 kilometers of our kitchen and $25 to all other addresses.} // 配達は、厨房から10キロ以内は無料、それ以外は25ドルです。
`, `
> To: Brightleaf Catering // 宛先: ブライトリーフ・ケータリング
> From: Priya Nair // 差出人: プリヤ・ナイール
> Date: Monday, June 1 // 日付: 6月1日(月)

{1:I would like to order lunch} for a training day on Friday, June 5. // 6月5日(金)の研修日の昼食を注文したいです。
There will be 20 of us, {1:and none of us eat meat}. // 人数は20人で、全員が肉を食べません。
{2:Our office is on Quarry Road, about 14 kilometers from your kitchen.} // 事務所はクォーリー通りにあり、そちらの厨房から約14キロです。
Please deliver by 11:45, as {4:our break begins at noon}. // 休憩が正午に始まるので、11時45分までに届けてください。
`, `
> Customer Reviews: Brightleaf Catering // お客様の声: ブライトリーフ・ケータリング
> Posted by Priya Nair, June 8 // 投稿者: プリヤ・ナイール、6月8日

We used Brightleaf for the first time last week. // 先週、初めてブライトリーフを利用しました。
{3:The portions were generous}, and the soup was still hot. // 量はたっぷりで、スープも温かいままでした。
{4:The food did not reach us until 12:20}, but there had been an accident on the highway, and the driver called to warn us. // 届いたのは12時20分でしたが、幹線道路で事故があり、運転手は電話で知らせてくれました。
The next day, the manager {2:returned our delivery charge} without being asked. // 翌日、こちらから言わないのに、店長が配達料を返してくれました。
{5:We have already booked them for September.} // もう9月の分も予約しました。
`], qs: [
    { t: "cross", q: "Which package did Ms. Nair most likely order?", a: [["Garden", "メールの「誰も肉を食べない」に合う昼食はこれだけ"], ["Morning", "肉はないが、朝食の内容。注文は昼食"], ["Classic", "鶏肉のサンドイッチが入っている"], ["Banquet", "牛肉が入っている"]] },
    { t: "cross", q: "How much money was returned to Ms. Nair?", a: [["$25", "返ったのは配達料。14キロは10キロを超えるので$25"], ["$15", "1人分の料金"], ["$300", "20人分の食事代。返ったのは配達料だけ"], ["Nothing, because delivery was free", "無料なのは10キロ以内。事務所は約14キロ"]] },
    { t: "syn", q: "In the review, the word \"generous\" is closest in meaning to", a: [["large", "量(portions)が相手なので「たっぷりの」"], ["kind", "人が相手のときの意味"], ["expensive", "値段の話はしていない"], ["unselfish", "人の性格を述べるときの意味"]] },
    { t: "cross", q: "What problem occurred on June 5?", a: [["Lunch arrived after the break had started.", "メールの「正午に休憩」と、口コミの「12時20分」を合わせる"], ["The driver could not be reached.", "運転手のほうから電話してきた"], ["The soup had become cold.", "まだ温かかったと書いている"], ["Too little food was delivered.", "量はたっぷりだった"]] },
    { t: "infer", q: "What is indicated about Ms. Nair?", a: [["She will use Brightleaf again.", "9月の分をもう予約している"], ["She asked for her money back.", "頼まないのに返ってきたと書いている"], ["She had ordered from Brightleaf many times before.", "利用は今回が初めて"], ["She works near Brightleaf's kitchen.", "約14キロ離れ、配達が無料になる範囲の外"]] },
  ] },

  { id: "860-lease", lv: 860, name: "事務所探し(一覧+メール2通)", docs: [`
> Kessler Property: Offices for Rent // ケスラー不動産: 貸事務所

| Suite | Size | Monthly rent | Meeting room |
| 110 | 60 m² | $1,900 | None |
| 240 | 85 m² | $2,300 | Shared |
| {1:310} | {1:90 m²} | {1:$2,700} | {1:Private} |
| 420 | 120 m² | $3,400 | Private |

{5:Heating and Internet service are included in the rent.} // 賃料には暖房とインターネットが含まれます。
The standard lease is two years. // 標準の契約期間は2年です。
{3:Tenants who sign for three years or more pay nothing for the first month.} // 3年以上の契約なら、最初の月は無料です。
`, `
> To: Luis Kessler // 宛先: ルイス・ケスラー
> From: Hana Brandt // 差出人: ハナ・ブラント
> Date: February 9 // 日付: 2月9日

My accounting firm needs a new office from April 1. // 当会計事務所は、4月1日から使える新しい事務所を必要としています。
There are nine of us, so {1:we need at least 80 square meters}. // 9人いるので、少なくとも80平方メートルは必要です。
Because we discuss our clients' finances, {1:we cannot share a meeting room with other companies}. // お客様の財務について話すので、会議室をほかの会社と共用することはできません。
{1:Our limit is $3,000 a month.} // 上限は月3,000ドルです。
{2:I can visit any afternoon next week except Thursday.} // 来週は、木曜以外なら午後はいつでも見に行けます。
If the space is right, {3,4:we are prepared to commit for three years}. // 条件が合えば、3年契約を結ぶ用意があります。
`, `
> To: Hana Brandt // 宛先: ハナ・ブラント
> From: Luis Kessler // 差出人: ルイス・ケスラー
> Date: February 10 // 日付: 2月10日

One of our suites matches your needs exactly. // ご希望にぴったり合う部屋が1つあります。
It is still occupied, but the tenant will leave on March 20, which gives us time to paint it before you move in. // まだ入居中ですが、3月20日に退去するので、入居される前に塗装する時間があります。
{2:The tenant has agreed to a visit next Tuesday or Thursday at 2:00 P.M.} // 来週の火曜か木曜の午後2時なら、見学してよいと入居者から了承を得ています。

I should add that our list is out of date. // なお、一覧の内容は古くなっています。
{5:Since January, electricity has also been covered by the rent.} // 1月から、電気代も賃料に含まれています。
`], qs: [
    { t: "cross", q: "Which suite does Mr. Kessler most likely have in mind?", a: [["Suite 310", "80m²以上、専用の会議室、3,000ドル以下の3つに合うのはこれだけ"], ["Suite 240", "広さと賃料は合うが、会議室が共用"], ["Suite 420", "広さと会議室は合うが、上限の3,000ドルを超える"], ["Suite 110", "60m²で狭く、会議室もない"]] },
    { t: "cross", q: "When will Ms. Brandt most likely visit the suite?", a: [["On Tuesday", "入居者は火曜か木曜。ブラントさんは木曜が不可"], ["On Thursday", "入居者はよいが、ブラントさんの都合が悪い"], ["On Wednesday", "ブラントさんはよいが、入居者が了承した日ではない"], ["On Friday", "ブラントさんはよいが、入居者が了承した日ではない"]] },
    { t: "cross", q: "What will Ms. Brandt receive if she signs the lease she describes?", a: [["A month without rent", "3年契約の用意があり、一覧の「3年以上は最初の月が無料」に当たる"], ["A lower rent for three years", "毎月の賃料が下がるとは書いていない"], ["A free meeting room for one month", "無料になるのは1か月分の賃料"], ["A choice of paint colors", "塗装はするが、色を選べるとは書いていない"]] },
    { t: "syn", q: "In the first e-mail, the word \"commit\" is closest in meaning to", a: [["make an agreement", "「3年間」が続くので「契約を約束する」"], ["carry out", "「(罪などを)犯す、行う」の意味からの連想"], ["hand over", "「引き渡す」。渡す物が書かれていない"], ["remember", "commit ... to memory からの連想"]] },
    { t: "cross", q: "What is suggested about the list of offices?", a: [["It does not mention a service that is now included.", "一覧は暖房とネットだけ。電気代は2通目のメールで加わる"], ["It shows rents that are too low.", "賃料の訂正はしていない"], ["It includes a suite that has been sold.", "まだ入居中の部屋はあるが、売却の話はない"], ["It gives the wrong size for a suite.", "広さの訂正はしていない"]] },
  ] },
];
