export interface SectionItem {
  id: string;
  num: string;
  label: string;
  fullTitle: string;
}

export const SECTIONS: SectionItem[] = [
  { id: 'intro', num: '1', label: '趣旨', fullTitle: '1. ご提案の趣旨' },
  { id: 'current-flow', num: '2', label: '現状フロー', fullTitle: '2. 現状業務フローの可視化' },
  { id: 'perspectives', num: '3', label: '見直しの観点', fullTitle: '3. 見直しの3つの観点' },
  { id: 'improvements', num: '4', label: '改善イメージ', fullTitle: '4. 改善イメージ' },
  { id: 'integration', num: '5', label: '統合の利点', fullTitle: '5. 統合のメリット' },
  { id: 'roadmap', num: '6', label: '進め方', fullTitle: '6. 段階導入の進め方' },
  { id: 'closing', num: '7', label: '確認事項', fullTitle: '7. 本日ご確認いただきたいこと' },
];

export interface WorkflowStep {
  stepNo: number;
  title: string;
  owner: string;
  summary: string;
  note?: string;
  isCandidate: boolean;
  manualDetail: string;
  hypothesis: string;
  direction: string;
}

export const WORKFLOW_INVOICE: WorkflowStep[] = [
  {
    stepNo: 1,
    title: '請求書受領',
    owner: '経理・各部署',
    summary: '紙・メール（経理宛）',
    note: 'メールは3日以内転送ルール／保険対応は写真・事故状況添付／代表取締役の直接受領は振込手続き直行',
    isCandidate: true,
    manualDetail:
      '紙・メール（経理部宛）で随時届く請求書を受け取ります。メール受領分は3日以内の転送ルール、保険対応分は写真や事故状況資料の添付が必要で、代表取締役が直接受け取った分は確認工程を省き振込手続きへ直行する運用と伺っております。',
    hypothesis:
      '受領経路が紙・メール・直接受領と複数あることで、転送忘れや二重受領の確認、保険資料の添付漏れに気を配る負担が生じているケースはありませんか？',
    direction:
      'メールを自動監視し、請求書メールの「3日以内転送漏れ」をAIが自動検知・直接取り込みます。紙の読取窓口も一本化し、「保険対応」の記載がある場合の添付確認も自動で促します。',
  },
  {
    stepNo: 2,
    title: 'PDF化・ファイルボックス格納',
    owner: '経理部',
    summary: 'スキャン・重複確認',
    note: '重複登録の確認',
    isCandidate: true,
    manualDetail:
      '紙の請求書をスキャンしてPDF化し、freee会計のファイルボックスへ格納します。あわせて、同じ請求書がすでに登録されていないかを都度確認する手順となっています。',
    hypothesis:
      '件数が増える時期には、スキャン・ファイル名確認・過去登録分との目視照合が積み重なり、経理ご担当者様の日常作業が圧迫されるケースはありませんか？',
    direction:
      '取り込んだ請求書PDFをfreee会計「ファイルボックス」へAPIで自動格納します。あわせてAIが取引先・日付・金額から重複登録の候補を自動検知して警告します。',
  },
  {
    stepNo: 3,
    title: '承認申請の作成・送信',
    owner: '経理部',
    summary: '科目入力・ルート選択',
    note: '勘定科目・内容入力・承認ルート選択',
    isCandidate: true,
    manualDetail:
      'freee会計上で勘定科目・摘要内容・金額等を入力し、担当部署に応じた承認ルートを選択して承認申請を作成・送信します。',
    hypothesis:
      '毎回手入力で申請を作成しているため、科目や承認ルートの選択ミスを防ぐ確認に神経を使う場面はありませんか？',
    direction:
      'アプリ上で「未申請・確認中・差戻し・承認済」の承認申請ステータスを一覧確認できます。過去の傾向から科目・承認ルート候補も自動提示し、確認中心で申請を進められます。',
  },
  {
    stepNo: 4,
    title: '通知受領・内容確認',
    owner: '営業・施工管理・総務',
    summary: '担当部署による確認待ち',
    isCandidate: false,
    manualDetail:
      '承認申請の通知を受けた担当部署（営業・施工管理・総務）が、対象請求書を開いて内容確認に着手します。',
    hypothesis:
      '外出や現場対応が多い担当者の場合、通知に気づきにくく確認が滞って支払期日直前になってしまうケースはありませんか？',
    direction:
      '支払期日が近い未確認分だけを一覧で把握でき、必要な案件だけ手短に確認できる画面構成が適しています。',
  },
  {
    stepNo: 5,
    title: '内容確認・コメント入力',
    owner: '営業・施工管理・総務',
    summary: '金額・取引先・期限・費目',
    note: '複数現場は「工事NO：F-26XX-XX 現場住所 金額」記入必須／不備差戻し時は経理へ戻る',
    isCandidate: true,
    manualDetail:
      '金額・取引先・支払期限・費目を確認し、複数現場にまたがる請求書は「工事NO：F-26XX-XX 現場住所 金額」の形式でコメント記入を行います。不備や修正点が見つかった場合は差戻しとなり、経理部へ戻る流れです。',
    hypothesis:
      '改ざん防止仕様により申請者（経理部）へ差し戻す必要が生じるため、現場と経理の間で修正・再申請の往復が発生しやすいケースはありませんか？また、コメント書式が人によって揺れることはありませんか？',
    direction:
      'freee会計へ申請する前の画面内で担当部署と確認・修正を完結させ、工事NO付きの定型コメントも自動整形してから確定連携する流れにできます。',
  },
  {
    stepNo: 6,
    title: '振込情報の確認・準備',
    owner: '経理部',
    summary: 'IB入力・支払期日前',
    isCandidate: true,
    manualDetail:
      '承認が完了した請求書について、支払期日前にインターネットバンキング（IB）で振込先・金額・振込予定日を確認し、振込手続きを準備します。',
    hypothesis:
      '承認済み案件ごとに金額や口座を改めて確認・入力する手間や、期日漏れがないかの再確認に負担がかかる場面はありませんか？',
    direction:
      '承認完了データを自動集計し、インターネットバンキング（IB）へそのまま取り込める「全銀データ（総合振込データ）」をボタン1つで出力。口座番号・金額の手入力ミスをなくします。',
  },
  {
    stepNo: 7,
    title: '振込実行・取引登録／消込',
    owner: '経理部',
    summary: '振込完了・freee会計記帳',
    isCandidate: false,
    manualDetail:
      '支払期日に合わせて振込を実行し、freee会計上で取引登録および消込処理を行って一連の流れが完了します。',
    hypothesis:
      '振込作業とfreee会計への取引登録が別工程になっていることで、月末や支払日近くに処理が集中するケースはありませんか？',
    direction:
      '確定データをもとに取引登録・消込用の情報を整理して連携することで、二重入力を減らす運用が目指せます。',
  },
];

export const WORKFLOW_CLOSING10: WorkflowStep[] = [
  {
    stepNo: 1,
    title: '発注書・サラ紙の作成・送付',
    owner: '施工管理部',
    summary: '赤ボックスへ控え格納',
    note: '経理対象外・施工管理部が作成し赤ボックスへ保管',
    isCandidate: false,
    manualDetail:
      '施工管理部が協力業者向けの発注書・サラ紙（作業確認用の社内控え）を作成・送付し、控えを赤ボックスへ格納します。この工程自体は経理ご担当者様の対象外と伺っております。',
    hypothesis:
      '紙ベースで赤ボックスに集約されるため、経理側が照合を開始するタイミングで必要なサラ紙が揃っているかの確認が必要になるケースはありませんか？',
    direction:
      '既存の施工管理部の作成手順は大きく変えず、照合時に紙をスキャン・自動読取して突合に活用する現実的な導入も検討できます。',
  },
  {
    stepNo: 2,
    title: '押印済み請求書の受領・確認',
    owner: '経理部',
    summary: 'FAX・郵送受領／社判確認',
    note: '締め日・現場名・社判の有無を確認／締切超過の請求書にも柔軟対応',
    isCandidate: true,
    manualDetail:
      '協力業者からFAXまたは郵送で届く押印済み請求書を受け取り、月末締めの日付・現場名・社判（押印）の有無を1件ずつ確認します。',
    hypothesis:
      '月末〜月初に請求書が集中するため、FAXの見切れや社判の押し忘れ、現場名の記載漏れを目視で拾い上げる負担が大きくなるケースはありませんか？',
    direction:
      '自動読取で金額・締め日・現場名・押印有無を事前判定し、要確認項目のみハイライトします。締切を過ぎた請求書もアプリ上で「当月追加振込／翌月繰越」をステータス管理し、漏れを防ぎます。',
  },
  {
    stepNo: 3,
    title: 'サラ紙 × 請求書の照合・保管',
    owner: '経理部',
    summary: '突合・クリップ・ファイル保管',
    note: 'クリアファイルで業者別に管理',
    isCandidate: true,
    manualDetail:
      '赤ボックスのサラ紙と押印済み請求書を突き合わせ、一致を確認したうえでクリップ留めし、クリアファイルへまとめて保管します。',
    hypothesis:
      '取引業者数が多い月ほど、全件を目視で付き合わせて金額差異や書類の抜け漏れを探す作業にまとまった時間が取られるケースはありませんか？',
    direction:
      '自動照合によって「金額一致かつ押印あり」はそのまま確認済候補に回し、差異や押印漏れがある業者だけを確認する運用に見直せます。',
  },
  {
    stepNo: 4,
    title: '支払明細書の作成',
    owner: '経理部',
    summary: '業者別シート・処分場相殺反映',
    note: 'Excel業者別シートへ転記・相殺分確認',
    isCandidate: true,
    manualDetail:
      '業者別のシートへ請求金額を入力して支払明細書を作成します。処分場利用明細がある場合は、該当業者ごとの相殺分を抜き出して集計し、明細へ反映します。',
    hypothesis:
      '業者別の転記作業や処分場明細からの名寄せ・相殺額の手集計において、見落としや転記ミスのリスクを常に意識する必要があるケースはありませんか？',
    direction:
      'Excelでの業者別シート作成を不要にし、アプリ上で支払明細書を自動生成します。処分場利用明細の相殺分も自動で集計・反映され、差引支払額まで一気通貫で確定できます。',
  },
  {
    stepNo: 5,
    title: '支払明細書のFAX送信',
    owner: '経理部',
    summary: '支払日の約1週間前に送信',
    note: '宛先番号・送信漏れ・金額を確認',
    isCandidate: true,
    manualDetail:
      '翌月10日の支払日の約1週間前を目安に、作成した支払明細書を協力業者ごとにFAX送信します。誤送信を防ぐため、宛先・漏れ・金額の事前確認を行います。',
    hypothesis:
      '件数が重なるタイミングで1社ずつ宛先番号を確認して送信するため、誤FAX送信や送信漏れへの緊張感が続く工程ではありませんか？',
    direction:
      'クラウドFAXサービスと連携し、アプリ上からインターネット経由で一括FAX送信が可能です。業者マスタの宛先と紐づけて誤送信を防ぎ、送信完了・エラー履歴も一覧で管理できます。',
  },
  {
    stepNo: 6,
    title: '支払一覧表作成・IB振込予約',
    owner: '経理部・代表取締役',
    summary: '支払日の約3日前に予約・確認',
    note: '代表取締役による最終確認',
    isCandidate: true,
    manualDetail:
      '支払日の約3日前を目安に支払一覧表を作成し、代表取締役の確認を得たうえで、インターネットバンキング（IB）に振込予約を登録します。',
    hypothesis:
      '一覧表とIB入力内容をそれぞれ確認し直す手間や、承認を待つ間の直前変更への対応が慌ただしくなるケースはありませんか？',
    direction:
      '確定した差引支払額から支払一覧表を自動作成し、代表取締役の確認後、IB取込用の「全銀データ」をワンクリックで出力できます。締切超過の当月追加分も自動で合算されます。',
  },
  {
    stepNo: 7,
    title: '郵送同封・電子保管・紙1年保管',
    owner: '経理部',
    summary: 'マーカー付明細同封・スキャン保管',
    note: '支払明細書＋マーカー付処分場明細を郵送／紙は1年保管',
    isCandidate: true,
    manualDetail:
      '支払明細書に、該当業者分へ蛍光マーカーを引いた処分場利用明細を同封して郵送します。あわせてスキャンして電子保管し、紙原本は1年間保管するルールと伺っております。',
    hypothesis:
      '処分場明細の該当行を探して1枚ずつ蛍光ペンで線を引き、誤って別業者の明細を同封しないよう確認する作業に手間がかかるケースはありませんか？',
    direction:
      '業者ごとに「支払明細書＋自動マーカー済み処分場利用明細」を1つのPDFとして一括出力でき、印刷してそのまま封筒に入れるだけで発送準備が完了します。あわせてfreee会計への取引登録もAPI連携によりボタン1つで完結します。',
  },
];

export interface MatchRow {
  id: string;
  vendor: string;
  siteNo: string;
  slipAmount: number;
  invoiceAmount: number;
  hasSeal: boolean;
  result: 'ok' | 'amount_diff' | 'no_seal';
  resultLabel: string;
  detailText: string;
}

export const MATCH_DEMO_ROWS: MatchRow[] = [
  {
    id: 'yamashiro',
    vendor: '株式会社山城解体工業',
    siteNo: 'F-2601-04',
    slipAmount: 680000,
    invoiceAmount: 680000,
    hasSeal: true,
    result: 'ok',
    resultLabel: '自動OK（確認不要）',
    detailText: '金額一致・社判検出済',
  },
  {
    id: 'kanto',
    vendor: '関東重機リース株式会社',
    siteNo: 'F-2601-09',
    slipAmount: 390000,
    invoiceAmount: 390000,
    hasSeal: true,
    result: 'ok',
    resultLabel: '自動OK（確認不要）',
    detailText: '金額一致・社判検出済',
  },
  {
    id: 'aoba',
    vendor: '有限会社青葉運輸',
    siteNo: 'F-2602-02',
    slipAmount: 450000,
    invoiceAmount: 480000,
    hasSeal: true,
    result: 'amount_diff',
    resultLabel: '金額差異 +¥30,000（要確認）',
    detailText: 'サラ紙との差額あり',
  },
  {
    id: 'midori',
    vendor: 'みどり設備株式会社',
    siteNo: 'F-2602-07',
    slipAmount: 310000,
    invoiceAmount: 310000,
    hasSeal: false,
    result: 'no_seal',
    resultLabel: '社判未検出（要確認）',
    detailText: '押印欄の確認が必要',
  },
];

export type DisposalVendorId = 'yamashiro' | 'aoba' | 'towa';

export interface DisposalVendorInfo {
  id: DisposalVendorId;
  shortName: string;
  fullName: string;
  confirmedBilling: number;
  siteSummary: string;
}

export interface DisposalLineItem {
  id: string;
  date: string;
  vendorId: DisposalVendorId;
  vendorLabel: string;
  siteNo: string;
  item: string;
  quantity: string;
  amount: number;
}

export const DISPOSAL_VENDORS: DisposalVendorInfo[] = [
  {
    id: 'yamashiro',
    shortName: '山城解体工業',
    fullName: '株式会社山城解体工業',
    confirmedBilling: 680000,
    siteSummary: 'F-2601-04（港南地区解体工事）ほか',
  },
  {
    id: 'aoba',
    shortName: '青葉運輸',
    fullName: '有限会社青葉運輸',
    confirmedBilling: 450000,
    siteSummary: 'F-2602-02（中央通り改修工事）ほか',
  },
  {
    id: 'towa',
    shortName: '東和産廃サービス',
    fullName: '株式会社東和産廃サービス',
    confirmedBilling: 520000,
    siteSummary: 'F-2602-11（西ヶ丘整地工事）ほか',
  },
];

export const DISPOSAL_LINES: DisposalLineItem[] = [
  {
    id: 'd1',
    date: '02/03',
    vendorId: 'yamashiro',
    vendorLabel: '山城解体工業',
    siteNo: 'F-2601-04',
    item: 'コンクリートがら（有筋）',
    quantity: '4.5 t',
    amount: 27000,
  },
  {
    id: 'd2',
    date: '02/06',
    vendorId: 'aoba',
    vendorLabel: '青葉運輸',
    siteNo: 'F-2602-02',
    item: '木くず（解体材）',
    quantity: '2.8 t',
    amount: 19600,
  },
  {
    id: 'd3',
    date: '02/10',
    vendorId: 'towa',
    vendorLabel: '東和産廃サービス',
    siteNo: 'F-2602-11',
    item: '混合廃棄物（分別前）',
    quantity: '3.2 t',
    amount: 38400,
  },
  {
    id: 'd4',
    date: '02/14',
    vendorId: 'yamashiro',
    vendorLabel: '山城解体工業',
    siteNo: 'F-2601-04',
    item: '石膏ボード・廃プラ類',
    quantity: '1.6 t',
    amount: 16000,
  },
  {
    id: 'd5',
    date: '02/19',
    vendorId: 'aoba',
    vendorLabel: '青葉運輸',
    siteNo: 'F-2602-02',
    item: 'アスファルトがら',
    quantity: '3.0 t',
    amount: 15000,
  },
  {
    id: 'd6',
    date: '02/21',
    vendorId: 'yamashiro',
    vendorLabel: '山城解体工業',
    siteNo: 'F-2601-09',
    item: '残土受入（ダンプ搬入）',
    quantity: '2.0 台',
    amount: 14000,
  },
  {
    id: 'd7',
    date: '02/24',
    vendorId: 'towa',
    vendorLabel: '東和産廃サービス',
    siteNo: 'F-2602-11',
    item: '金属くず・雑品搬出',
    quantity: '1.4 t',
    amount: 12600,
  },
];

export const DISCUSSION_POINTS = [
  {
    num: '01',
    title: '現状フローの確認',
    prompt: '整理した2業務の手順について、実態と異なる点や抜けている例外対応はありませんか？',
    detail: '特に「社長直接受領分」「保険対応」「赤ボックス運用」まわりの実運用をすり合わせさせてください。',
  },
  {
    num: '02',
    title: '負担・懸念箇所の優先度',
    prompt: '今回「確認候補」として挙げた中で、特に手間やリスクを感じられている工程はありますか？',
    detail: 'マニュアル上の記載と実際の体感負担は異なる場合があるため、現場の実感を優先してお伺いしたいと考えております。',
  },
  {
    num: '03',
    title: 'もし始めるとしたら',
    prompt: '仮に小さく見直す場合、「① 随時請求書」と「② 10日締め支払」のどちらから着手するのが良さそうでしょうか？',
    detail: '両方を一度に変える前提ではなく、負担が大きい方や合意形成しやすい方からの段階着手を想定しております。',
  },
];
