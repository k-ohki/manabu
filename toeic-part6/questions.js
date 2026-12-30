/*
 * TOEIC Part 6 形式の練習問題(すべてこの教材のための自作)
 *
 * 1セットの書き方
 *   id   : 重複しない名前。学習記録のキーになるので、公開後は変えない
 *   lv   : 600 / 730 / 860(難しさの目安)
 *   name : メニューに出す名前
 *   text : 英文。1行に1文ずつ「英文 // 訳」と書く。空行で段落が変わる
 *          [1]〜[4]      空所。文が入る空所は、その行に [3] だけを書く
 *          {1:語句}      1番の手がかり。2つの問題に使うときは {1,3:語句}
 *          行頭に >      改行して1行だけで置く(宛先や日付など)
 *   qs   : 問題を [1] から順に4つ
 *     t  : form=文の中で決まる / time=時制 / word=語彙 / link=つなぐ語 / sent=文を入れる
 *     a  : [選択肢, 理由] を4つ。先頭が正解(表示のときに並べ替える)
 */
const SETS = [
  { id: "600-renewal", lv: 600, name: "雑誌の購読更新(メール)", text: `
> To: Dana Whitfield // 宛先: ダナ・ウィットフィールド
> From: Business Insight Weekly // 差出人: ビジネス・インサイト・ウィークリー
> Date: March 3 // 日付: 3月3日

> Dear Ms. Whitfield, // ウィットフィールド様

Your subscription will end on March 31. // 定期購読は3月31日に終了します。
To keep receiving the magazine {1:without} [1], please renew before that date. // 途切れずに受け取り続けるには、その日までに更新してください。
As a returning subscriber, you are [2] {2:to a 15 percent discount}. // 継続の購読者として、15%の割引を受けられます。

{3:Your personal discount code is LOYAL15.} // お客様専用の割引コードは LOYAL15 です。
[3] // 更新フォームの最初のページで入力してください。
{3:It cannot be applied after your payment} has been completed. // 支払いが済んだあとでは適用できません。

We thank you for your support and {4:look forward to} [4] you as a reader for another year. // ご愛読に感謝し、もう1年お読みいただけることを楽しみにしています。
`, qs: [
    { t: "form", a: [["interruption", "名詞。前置詞 without の相手になり、「途切れることなく」"], ["interrupt", "動詞の原形。前置詞のあとには置けない"], ["interrupted", "過去分詞。without の相手になる名詞がないままになる"], ["interruptive", "形容詞。うしろに名詞が要る"]] },
    { t: "form", a: [["entitled", "be entitled to + 名詞 で「〜を受ける権利がある」"], ["permitted", "「許されている」。to のあとは動詞の原形が続く"], ["capable", "「能力がある」。うしろは to ではなく of"], ["possible", "「可能な」。人を主語にしてこの意味では使わない"]] },
    { t: "sent", a: [["Please enter it on the first page of the renewal form.", "it が前の文のコードを指し、次の文の It も同じコードを指す"], ["The magazine was first published in 1998.", "次の It が雑誌を指すことになり、「支払いのあとに適用」と合わない"], ["We have already received your payment.", "まだ更新を勧めている段階なので、話が食い違う"], ["Our editors welcome story ideas from readers.", "コードの話の途中に、関係のない話題が入る"]] },
    { t: "form", a: [["having", "look forward to の to は前置詞。うしろは -ing"], ["have", "to 不定詞と考えると選びたくなるが、この to は前置詞"], ["had", "過去形・過去分詞。前置詞のあとには置けない"], ["to have", "to が重なる"]] },
  ] },

  { id: "600-market", lv: 600, name: "店の改装(お知らせ)", text: `
> {1:Posted April 2} // 4月2日掲示

> Notice to Our Customers // お客様へのお知らせ

Lakeside Market [1] {1:from April 15 to April 17} while new refrigerators are installed. // レイクサイド・マーケットは、新しい冷蔵設備を取りつけるため、4月15日から17日まで休業します。
{2:Our bakery counter will also be unavailable} on those days. // この間、パン売り場も利用できません。
[2], {2:our café next door will stay open} as usual. // ただし、隣のカフェは通常どおり営業します。

When we reopen on April 18, you will find a larger fruit and vegetable section. // 4月18日の再開時には、青果売り場が広くなっています。
[3] // セルフレジも2台増やします。
{3:Both will be placed near the main entrance.} // 2台とも正面入口の近くに置かれます。

We {4:apologize for} the [4] and thank you for your patience. // ご不便をおかけすることをおわびし、ご理解に感謝します。
`, qs: [
    { t: "time", a: [["will be closed", "掲示は4月2日、休業は4月15日から。これからのこと"], ["was closed", "掲示した日より前の話になる"], ["has been closed", "掲示した日にもう休業していることになる"], ["had been closed", "過去のある時点より前の話になる"]] },
    { t: "link", a: [["However", "「使えない」と「開いている」が逆の内容"], ["Therefore", "カフェが開いているのは、売り場が休みの結果ではない"], ["For example", "カフェは「使えないもの」の例ではない"], ["Otherwise", "「そうしなければ」。前に指示や条件がない"]] },
    { t: "sent", a: [["We are also adding two self-checkout machines.", "再開後の新しい点が続き、次の Both が2台を指す"], ["Parking will cost two dollars per hour.", "two はあるが、2ドルを入口に置くことになる"], ["Our store manager will retire this spring.", "Both が指す2つのものがない"], ["The section was popular with shoppers.", "売り場は1つなので、Both につながらない"]] },
    { t: "word", a: [["inconvenience", "「不便」。休業についておわびする内容に合う"], ["improvement", "「改善」。おわびする相手にならない"], ["invitation", "「招待」。招待の話はしていない"], ["investment", "「投資」。客におわびすることではない"]] },
  ] },

  { id: "600-relocation", lv: 600, name: "部署の引っ越し(社内連絡)", text: `
> To: All department heads // 宛先: 各部門長
> From: Operations // 差出人: 業務部
> {1:Date: May 2} // 日付: 5月2日

{1:On May 10}, the customer service team [1] to the fourth floor of the Harborview Building. // 5月10日に、顧客サービスチームはハーバービュー・ビルの4階へ移ります。
The team will then be closer to {2:the sales department, with} [2] it works every day. // これで、毎日一緒に仕事をしている営業部に近くなります。

{3:Phone lines will be unavailable until noon} on the day of the move. // 移転当日は、正午まで電話が使えません。
[3], customers will be directed to our online chat. // その間、お客様にはオンラインチャットをご案内します。

{4:An outside company will carry the team's desks and boxes.} // チームの机と箱は、外部の会社が運びます。
[4] // 作業員には、どれが誰の物かわかりません。
{4:It is therefore important to label every item clearly.} // そのため、すべての物にはっきり名札をつけることが大切です。
`, qs: [
    { t: "time", a: [["will move", "連絡は5月2日、移転は5月10日。これからのこと"], ["moved", "連絡した日より前に終わった話になる"], ["has moved", "もう移り終えたことになる"], ["moving", "-ing だけでは文の動詞になれない"]] },
    { t: "form", a: [["which", "前置詞 with のあとで the sales department を指す"], ["that", "前置詞のすぐあとには置けない"], ["where", "「そこで」の意味を含むので、with とは並ばない"], ["what", "「〜するもの」。前の名詞を説明できない"]] },
    { t: "link", a: [["In the meantime", "「その間」。電話が使えない正午までの対応を述べている"], ["On the contrary", "「それどころか」。前の文を否定してはいない"], ["For instance", "チャットの案内は、電話が使えないことの例ではない"], ["In conclusion", "「結論として」。まとめの文ではない"]] },
    { t: "sent", a: [["Its workers will not know which items belong to whom.", "Its が外部の会社を指し、「だから名札を」という次の文の理由になる"], ["Several employees have asked for larger desks.", "机の話だが、「だから名札を」につながらない"], ["The team should carry everything by itself.", "外部の会社が運ぶという前の文と食い違う"], ["The company was founded ten years ago.", "会社の話だが、名札が要る理由にならない"]] },
  ] },

  { id: "730-printer", lv: 730, name: "プリンターの在庫(返信メール)", text: `
> To: James Harmon // 宛先: ジェームズ・ハーモン
> From: Sales Support // 差出人: 販売サポート

> Dear Mr. Harmon, // ハーモン様

Thank you for {1:your inquiry} [1] {1:the X-200 office printer}. // オフィス用プリンター X-200 についてお問い合わせいただき、ありがとうございます。
{2:The model is currently out of stock} at our main warehouse. // この機種は現在、中央倉庫では在庫切れです。
[2], {2:our Dayton branch has six units}, which can be shipped today. // しかし、デイトン支店に6台あり、本日発送できます。
If you order by 3:00 P.M., the printer will [3] {3:your office} tomorrow morning. // 午後3時までにご注文いただければ、明日の午前中に届きます。

{4:We are sorry that it took us a week to reply to you.} // お返事に1週間かかり、申し訳ありません。
[4] // おわびに、インクカートリッジを1つ無料でお送りしたいと思います。
{4:To receive it, simply mention this e-mail} when you place your order. // 受け取るには、ご注文の際にこのメールのことをお伝えください。
`, qs: [
    { t: "form", a: [["regarding", "「〜に関する」。前置詞として名詞をつなぐ"], ["regard", "名詞または動詞。inquiry と the X-200 をつなげない"], ["regarded", "過去分詞。うしろに the X-200 をそのまま続けられない"], ["regardless", "「それでも」。名詞を続けるには of が要り、意味も合わない"]] },
    { t: "link", a: [["However", "「中央倉庫にはない」と「支店にはある」が逆の内容"], ["Similarly", "「同様に」。在庫の有無は逆"], ["As a result", "支店に在庫があるのは、中央倉庫にない結果ではない"], ["In other words", "「言い換えると」。同じ内容の言い直しではない"]] },
    { t: "form", a: [["reach", "「〜に届く」。場所を直接続けられる"], ["arrive", "「着く」。場所の前に at が要る"], ["deliver", "「配達する」。プリンターが会社を配達することになる"], ["come", "「来る」。場所の前に to が要る"]] },
    { t: "sent", a: [["We would like to send you a free ink cartridge as an apology.", "おわびの続きで、次の文の it が指すものになる"], ["The X-200 prints forty pages per minute.", "おわびの直後に性能の話が入り、it が受け取る物を指せない"], ["Your printer was delivered yesterday.", "まだ注文していないので、話が食い違う"], ["Our Dayton branch is closed this month.", "今日発送できるという前の段落と食い違う"]] },
  ] },

  { id: "730-factory", lv: 730, name: "工場の新設(記事)", text: `
HARTWELL (June 8)—Furniture maker Oakline announced yesterday that it [1] a second factory in Hartwell. // ハートウェル(6月8日)— 家具メーカーのオークラインは昨日、ハートウェルに2つ目の工場を開くと発表した。
{1:Construction is expected to begin in September.} // 建設は9月に始まる見込みだ。
{2:The} [2] {2:will create about 120 jobs}, according to the company. // 同社によると、この施設は約120人の雇用を生む。

Oakline's president, Rita Sandoval, said {3:the company had considered three other towns}. // 社長のリタ・サンドバルさんは、ほかに3つの町を検討したと語った。
[3] // ハートウェルが選ばれたのは、地元の製材所に近いからだ。
{3:"We can have lumber at our door within an hour,"} she said. // 「1時間以内に木材が届きます」と社長は言う。

[4] {4:many residents have welcomed} the news, {4:some are worried} about increased traffic. // 多くの住民が歓迎する一方で、交通量が増えることを心配する人もいる。
`, qs: [
    { t: "time", a: [["will open", "建設が始まるのは9月。工場はまだない"], ["has opened", "もう開いたことになり、建設がこれからという次の文と合わない"], ["opened", "過去の話になり、次の文と合わない"], ["had opened", "発表より前に開いていたことになる"]] },
    { t: "word", a: [["facility", "「施設」。前の文の a second factory を言い換えている"], ["merger", "「合併」。ほかの会社と一緒になる話ではない"], ["relocation", "「移転」。2つ目をつくるので、移るわけではない"], ["survey", "「調査」。調査が120人を雇うことになる"]] },
    { t: "sent", a: [["Hartwell was chosen for its closeness to local sawmills.", "ほかの町と比べた結果を述べ、次の「木材がすぐ届く」が理由の説明になる"], ["Ms. Sandoval will step down in the fall.", "社長の話だが、木材の発言につながらない"], ["All four towns will receive new factories.", "つくるのは2つ目の工場1つなので食い違う"], ["The company plans to stop using wood.", "木材が届くという次の発言と食い違う"]] },
    { t: "form", a: [["While", "接続詞。右に主語+動詞があり、歓迎と心配を対比する"], ["Despite", "前置詞。うしろは名詞だけ"], ["However", "副詞。2つの文をつなげない"], ["Because", "接続詞だが、歓迎することは心配の理由にならない"]] },
  ] },

  { id: "730-expenses", lv: 730, name: "出張費の精算(社内規定)", text: `
> Business Travel: Getting Your Money Back // 出張費の払い戻し

Employees who travel on business may claim the cost of meals, hotels, and transportation. // 出張した社員は、食費、宿泊費、交通費を請求できます。
Submit an expense form [1] {1:ten days of your return}. // 戻ってから10日以内に精算書を提出してください。
{2:Please attach a receipt} for every item over $25. // 25ドルを超える項目には、すべて領収書を添付してください。
[2], {2:we cannot process your claim}. // そうしないと、請求を処理できません。

{3:Most costs do not need approval in advance.} // ほとんどの費用は、事前の承認が要りません。
[3] // ただし、一部は前もって許可を受ける必要があります。
{3:For example, a business-class ticket must be approved by your manager before you buy it.} // たとえばビジネスクラスの航空券は、購入前に上司の承認が必要です。

Payment is [4] made within two weeks, {4:but it may take longer in December}. // 支払いは通常2週間以内ですが、12月は長くかかることがあります。
`, qs: [
    { t: "form", a: [["within", "within + 期間 + of で「〜から…以内に」"], ["by", "期限の「時点」の前に使う。ten days は長さ"], ["until", "「〜までずっと」。提出は1回で終わる動作"], ["since", "「〜以来」。始まった時点の前に使う"]] },
    { t: "link", a: [["Otherwise", "「そうしないと」。領収書を付けない場合の結果を述べている"], ["Likewise", "「同様に」。似た内容を並べてはいない"], ["Instead", "「その代わりに」。別の方法を示してはいない"], ["As a result", "領収書を付けた結果、処理できないことになってしまう"]] },
    { t: "sent", a: [["Some, however, must be authorized beforehand.", "「ほとんどは不要」に対する例外を述べ、次の文がその例になる"], ["Business-class seats are wider than economy seats.", "航空券は出てくるが、承認の話ではない"], ["You may therefore buy anything you need.", "次の「承認が必要」という例と食い違う"], ["The forms can be found on our internal Web site.", "次の For example が、書類の場所の例にならない"]] },
    { t: "word", a: [["typically", "「通常は」。うしろの「12月は長くかかる」が例外になる"], ["previously", "「以前は」。今の手順の説明に合わない"], ["accidentally", "「誤って」。支払いの説明に合わない"], ["equally", "「等しく」。比べる相手がない"]] },
  ] },

  { id: "860-conference", lv: 860, name: "会議室の予約(手紙)", text: `
> August 22 // 8月22日

> Dear Mr. Okafor, // オカフォー様

Thank you for choosing the Grand Alder Hotel for {4:your sales conference on October 14}. // 10月14日の営業会議にグランド・アルダー・ホテルをお選びいただき、ありがとうございます。
This letter confirms that we [1] your signed agreement and deposit. // 署名済みの契約書と前金を受領したことを、本状で確認いたします。
{1:A receipt is enclosed.} // 領収書を同封します。

{2:You may change the number of guests without charge until September 30.} // 人数は、9月30日まで無料で変更できます。
[2] {2:this date, a fee of $40 per change will apply}. // この日を過ぎると、変更1回につき40ドルの手数料がかかります。

{3:You asked whether the Cedar Room could be used for the opening session.} // 開会セッションにシーダー・ルームを使えるか、お尋ねでした。
[3] // あいにく、この部屋には90人しか入りません。
{3:We have therefore reserved the Maple Hall, which holds 250.} // そのため、250人入るメープル・ホールを確保しました。
Should you wish to inspect the hall [4], we would be glad to arrange a visit. // 事前に会場をご覧になりたい場合は、喜んで見学を手配いたします。
`, qs: [
    { t: "time", a: [["have received", "領収書が同封されているので、もう受け取っている"], ["will receive", "まだ受け取っていないことになり、領収書を出せない"], ["are receiving", "受け取っている最中、または予定になる"], ["had been receiving", "過去のある時点まで、何度も受け取り続けていたことになる"]] },
    { t: "word", a: [["After", "無料なのは9月30日まで。手数料がかかるのはそのあと"], ["Before", "この日より前は無料なので逆になる"], ["During", "「〜の間」。無料で変更できる最終日と食い違う"], ["Despite", "「〜にもかかわらず」。日付とは組まない"]] },
    { t: "sent", a: [["Unfortunately, it seats only 90 people.", "質問への答えになり、「だから大きい部屋を」につながる"], ["It is free all day and large enough for your group.", "それなら別の部屋を取る理由がない"], ["The Maple Hall is under repair until November.", "10月に使う部屋として確保した、という次の文と食い違う"], ["The session was a great success.", "会議はこれから開かれる"]] },
    { t: "word", a: [["beforehand", "「前もって」。会議は10月で、見学はその前"], ["afterward", "「あとで」。会議のあとに会場を確かめても意味がない"], ["meanwhile", "「その間に」。同時に起きる別のことがない"], ["nonetheless", "「それでも」。逆の内容がない"]] },
  ] },

  { id: "860-bikeshare", lv: 860, name: "自転車の共同利用(Webページ)", text: `
> Riverton Bike Share: Our Story // リバートン・バイクシェアのあゆみ

{1,2:We started two years ago with only 80 bicycles} at ten stations. // 2年前、10か所の駐輪場と、わずか80台の自転車で始まりました。
{2:We} {1:now} [1] {2:more than 600} at 75 stations across the city. // 今では市内75か所で600台以上を運営しています。
{2:This rapid} [2] has been made possible by the support of local businesses. // この急速な拡大は、地元企業の支援で実現しました。

{3:Riders can choose from several payment plans.} // 料金プランはいくつかの中から選べます。
[3] // 毎日通勤に使う人には、月間パスが一番お得です。
{3:Those who ride only occasionally, by contrast, may prefer to pay by the hour.} // それに対し、たまにしか乗らない人は、時間払いのほうがよいかもしれません。

{4:Helmets are not provided}; we [4] recommend that riders {4:bring their own}. // ヘルメットの貸し出しはありません。そのため、ご自分のものを持参するようお勧めします。
`, qs: [
    { t: "time", a: [["operate", "now があり、今の台数を述べている"], ["operated", "過去の話になり、now と合わない"], ["had operated", "2年前よりさらに前の話になる"], ["were operating", "過去のある時点の話になり、now と合わない"]] },
    { t: "word", a: [["expansion", "「拡大」。80台から600台以上へという前の内容をまとめている"], ["decline", "「減少」。台数は増えている"], ["expense", "「費用」。前の文に費用の話はない"], ["exception", "「例外」。何かの例外を述べてはいない"]] },
    { t: "sent", a: [["A monthly pass offers the best value for daily commuters.", "「毎日乗る人」が、次の「たまに乗る人」と対比になる"], ["Hourly payment is no longer accepted.", "時間払いを勧める次の文と食い違う"], ["Occasional riders make up most of our users.", "次の文も「たまに乗る人」なので、対比にならない"], ["Every station is open around the clock.", "料金の話から外れ、by contrast の相手がない"]] },
    { t: "link", a: [["therefore", "貸し出しがないことが、持参を勧める理由"], ["seldom", "「めったに〜ない」。持参を勧めないことになる"], ["otherwise", "「そうでなければ」。条件が示されていない"], ["formerly", "「以前は」。今の案内と合わない"]] },
  ] },
];
