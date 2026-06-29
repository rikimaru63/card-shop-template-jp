/**
 * 機能フラグ カタログ (72 件)
 *
 * enhanced-catalog.json から生成した静的データ。
 * admin/features ページで一覧表示・説明文表示に使用する。
 * FLAG_KEYS のキーと 1:1 対応している。
 */

export interface FeatureCatalogEntry {
  /** 短縮 ID 例: "A-01" */
  id: string
  /** DB キー 例: "addon.A-01" */
  flagKey: string
  /** カテゴリ表示名 例: "A. 集客・見栄え" */
  category: string
  /** カテゴリプレフィックス 例: "A" */
  categoryPrefix: string
  /** 機能名 */
  name: string
  /** 利用シーン (一行説明) */
  scene: string
  /** Lucide アイコン名 */
  icon: string
}

export const FEATURE_CATALOG: FeatureCatalogEntry[] = [
  // A. 集客・見栄え (9件)
  { id: "A-01", flagKey: "addon.A-01", category: "A. 集客・見栄え", categoryPrefix: "A", name: "お客様の声カルーセル", scene: "購入者のレビューを写真付きでトップに流し、信頼感アップ", icon: "MessageCircle" },
  { id: "A-02", flagKey: "addon.A-02", category: "A. 集客・見栄え", categoryPrefix: "A", name: "お知らせバナー", scene: "「GWセール中」「年末休業のお知らせ」を上部に表示", icon: "Bell" },
  { id: "A-03", flagKey: "addon.A-03", category: "A. 集客・見栄え", categoryPrefix: "A", name: "コンディションガイド", scene: "PSA・Grade・Sealed の違いを図解するポップアップ", icon: "Info" },
  { id: "A-04", flagKey: "addon.A-04", category: "A. 集客・見栄え", categoryPrefix: "A", name: "スクロールアニメ", scene: "サイトを下に進むと要素がふわっと出現する演出", icon: "Sparkles" },
  { id: "A-05", flagKey: "addon.A-05", category: "A. 集客・見栄え", categoryPrefix: "A", name: "ヒーロー画像セクション", scene: "トップ最上部の大型ビジュアル枠（複数画像切替）", icon: "Image" },
  { id: "A-06", flagKey: "addon.A-06", category: "A. 集客・見栄え", categoryPrefix: "A", name: "カテゴリーグリッド", scene: "「ポケモン／ワンピース」などジャンル別の入口を整列表示", icon: "LayoutGrid" },
  { id: "A-07", flagKey: "addon.A-07", category: "A. 集客・見栄え", categoryPrefix: "A", name: "おすすめ／新着ピックアップ", scene: "トップに「注目商品」「新着商品」欄を表示、管理画面で指定", icon: "Sparkles" },
  { id: "A-08", flagKey: "addon.A-08", category: "A. 集客・見栄え", categoryPrefix: "A", name: "SEO強化（構造化データ）", scene: "Google検索で商品画像・価格・レビューが表示されやすく", icon: "Search" },
  { id: "A-09", flagKey: "addon.A-09", category: "A. 集客・見栄え", categoryPrefix: "A", name: "SNSシェア画像最適化", scene: "InstagramやLINEでURL共有時のサムネ画像がきれいに", icon: "Share2" },

  // B. 購買体験 (7件)
  { id: "B-01", flagKey: "addon.B-01", category: "B. 購買体験", categoryPrefix: "B", name: "ウィッシュリスト", scene: "「欲しいものリスト」に追加→後で買える、まとめ買い誘導", icon: "Heart" },
  { id: "B-02", flagKey: "addon.B-02", category: "B. 購買体験", categoryPrefix: "B", name: "送料無料プログレスバー", scene: "カート追加時「あと3,000円で送料無料」と案内し単価アップ", icon: "Truck" },
  { id: "B-03", flagKey: "addon.B-03", category: "B. 購買体験", categoryPrefix: "B", name: "初回購入お祝いモーダル", scene: "5万円以上の初回購入者に特別な演出でリピーター化", icon: "Gift" },
  { id: "B-04", flagKey: "addon.B-04", category: "B. 購買体験", categoryPrefix: "B", name: "アクセスランキング表示", scene: "「今週の人気商品」ランキングで売れ筋を訴求", icon: "TrendingUp" },
  { id: "B-05", flagKey: "addon.B-05", category: "B. 購買体験", categoryPrefix: "B", name: "商品レビュー投稿", scene: "購入者が星評価＋コメント投稿、次の購入者の判断材料に", icon: "Star" },
  { id: "B-06", flagKey: "addon.B-06", category: "B. 購買体験", categoryPrefix: "B", name: "ゲスト購入", scene: "会員登録せず購入可能（離脱率ダウン）", icon: "UserX" },
  { id: "B-07", flagKey: "addon.B-07", category: "B. 購買体験", categoryPrefix: "B", name: "関連商品表示", scene: "商品詳細ページに「この商品を見た人は…」セクション", icon: "Package" },

  // BOX (5件)
  { id: "BOX-01", flagKey: "addon.BOX-01", category: "BOX商品", categoryPrefix: "BOX", name: "BOX商品タイプ有効化", scene: "商品タイプに「BOX・パック」を追加（シングル専門店は不要）", icon: "Package" },
  { id: "BOX-02", flagKey: "addon.BOX-02", category: "BOX商品", categoryPrefix: "BOX", name: "BOX最低注文数制約", scene: "「BOXは5個以上から」など最低数量を設定", icon: "Hash" },
  { id: "BOX-03", flagKey: "addon.BOX-03", category: "BOX商品", categoryPrefix: "BOX", name: "BOX用独立送料", scene: "BOXは重量物のため別送料を設定", icon: "Truck" },
  { id: "BOX-04", flagKey: "addon.BOX-04", category: "BOX商品", categoryPrefix: "BOX", name: "BOXナビゲーション", scene: "ヘッダーメニューに「Booster Box」リンク追加", icon: "LayoutGrid" },
  { id: "BOX-05", flagKey: "addon.BOX-05", category: "BOX商品", categoryPrefix: "BOX", name: "BOXフィルター", scene: "商品一覧で「BOX商品のみ」の絞り込み", icon: "Filter" },

  // C. 商品表示・検索 (8件)
  { id: "C-01", flagKey: "addon.C-01", category: "C. 商品表示・検索", categoryPrefix: "C", name: "全文検索", scene: "商品名・説明文のキーワード検索", icon: "Search" },
  { id: "C-02", flagKey: "addon.C-02", category: "C. 商品表示・検索", categoryPrefix: "C", name: "基本フィルター", scene: "ジャンル・商品タイプ・コンディションで絞り込み", icon: "Filter" },
  { id: "C-03", flagKey: "addon.C-03", category: "C. 商品表示・検索", categoryPrefix: "C", name: "上級フィルター", scene: "カードセット・レアリティ・PSAグレードなど詳細絞り込み", icon: "SlidersHorizontal" },
  { id: "C-05", flagKey: "addon.C-05", category: "C. 商品表示・検索", categoryPrefix: "C", name: "フィルター表示設定UI", scene: "ショップ不要な絞り込み項目を管理画面で非表示に設定", icon: "LayoutGrid" },
  { id: "C-06", flagKey: "addon.C-06", category: "C. 商品表示・検索", categoryPrefix: "C", name: "カードセット管理", scene: "「バトルパートナーズ」等のセット名をまとめて登録・管理", icon: "List" },
  { id: "C-07", flagKey: "addon.C-07", category: "C. 商品表示・検索", categoryPrefix: "C", name: "コンディションソート", scene: "PSA>Sealed>Grade順の独自並び順で状態良品を上位表示", icon: "ArrowUpDown" },
  { id: "C-08", flagKey: "addon.C-08", category: "C. 商品表示・検索", categoryPrefix: "C", name: "在庫切れ末尾表示", scene: "売り切れ商品を一覧の最後に並べ、在庫ありを優先表示", icon: "EyeOff" },
  { id: "C-09", flagKey: "addon.C-09", category: "C. 商品表示・検索", categoryPrefix: "C", name: "商品並び順ドラッグ管理", scene: "管理画面で商品の表示順をドラッグ＆ドロップで調整", icon: "Move" },

  // D. 商品管理 (7件)
  { id: "D-01", flagKey: "addon.D-01", category: "D. 商品管理", categoryPrefix: "D", name: "CSV一括インポート", scene: "Excelで作った商品リストを一括登録、事前プレビューで確認", icon: "Upload" },
  { id: "D-02", flagKey: "addon.D-02", category: "D. 商品管理", categoryPrefix: "D", name: "商品画像複数アップロード", scene: "1商品に複数画像、順序指定可", icon: "ImagePlus" },
  { id: "D-03", flagKey: "addon.D-03", category: "D. 商品管理", categoryPrefix: "D", name: "商品タグ管理", scene: "「セール対象」「限定品」など自由ラベル付与", icon: "Tag" },
  { id: "D-04", flagKey: "addon.D-04", category: "D. 商品管理", categoryPrefix: "D", name: "下書き保存", scene: "商品を非公開状態で登録→後日一斉公開", icon: "FileText" },
  { id: "D-05", flagKey: "addon.D-05", category: "D. 商品管理", categoryPrefix: "D", name: "低在庫しきい値カスタム", scene: "商品ごとに在庫アラート閾値を設定可", icon: "AlertTriangle" },
  { id: "D-06", flagKey: "addon.D-06", category: "D. 商品管理", categoryPrefix: "D", name: "レアリティ自動判定", scene: "既存商品のレアリティを一括自動補完", icon: "Wand2" },
  { id: "D-07", flagKey: "addon.D-07", category: "D. 商品管理", categoryPrefix: "D", name: "注目商品フラグ管理", scene: "「注目」「新着」「おすすめ」の3種類のピックアップ指定", icon: "Star" },

  // E. 注文管理 (5件)
  { id: "E-01", flagKey: "addon.E-01", category: "E. 注文管理", categoryPrefix: "E", name: "追跡番号・メモ管理", scene: "注文に配送追跡番号と内部メモを記録", icon: "ClipboardList" },
  { id: "E-02", flagKey: "addon.E-02", category: "E. 注文管理", categoryPrefix: "E", name: "在庫解放ボタン", scene: "注文キャンセル時、1クリックで商品を再販可能に", icon: "RotateCcw" },
  { id: "E-03", flagKey: "addon.E-03", category: "E. 注文管理", categoryPrefix: "E", name: "商品情報スナップショット", scene: "注文時点の商品情報を永続保存（価格変更後も注文記録は残る）", icon: "Camera" },
  { id: "E-04", flagKey: "addon.E-04", category: "E. 注文管理", categoryPrefix: "E", name: "ステータス更新メール", scene: "発送時・到着時にお客様へ自動メール送信", icon: "Mail" },
  { id: "E-05", flagKey: "addon.E-05", category: "E. 注文管理", categoryPrefix: "E", name: "注文一覧の条件ソート", scene: "管理画面注文一覧をPSA優先などで並べ替え", icon: "ArrowUpDown" },

  // F. 決済 (1件)
  { id: "F-01", flagKey: "addon.F-01", category: "F. 決済", categoryPrefix: "F", name: "Wise代替決済導線", scene: "メイン口座とは別の予備Wise口座案内", icon: "CreditCard" },

  // G. 配送・関税・地域 (6件)
  { id: "G-02", flagKey: "addon.G-02", category: "G. 配送・関税・地域", categoryPrefix: "G", name: "国別送料マトリクス", scene: "国ごとに異なる送料を設定（欧州はXX円、北米はYY円）", icon: "Globe" },
  { id: "G-03", flagKey: "addon.G-03", category: "G. 配送・関税・地域", categoryPrefix: "G", name: "関税表示", scene: "購入画面で関税額を自動計算・提示", icon: "Calculator" },
  { id: "G-04", flagKey: "addon.G-04", category: "G. 配送・関税・地域", categoryPrefix: "G", name: "US/EU国リスト切替", scene: "地域に応じた配送可能国リストの自動切替", icon: "Map" },
  { id: "G-05", flagKey: "addon.G-05", category: "G. 配送・関税・地域", categoryPrefix: "G", name: "DHL発送案内", scene: "DHL使用時の特別注意書き表示", icon: "Truck" },
  { id: "G-06", flagKey: "addon.G-06", category: "G. 配送・関税・地域", categoryPrefix: "G", name: "FedEx形式住所入力", scene: "会社名・3行住所・住居/事務所区分に対応", icon: "MapPin" },
  { id: "G-07", flagKey: "addon.G-07", category: "G. 配送・関税・地域", categoryPrefix: "G", name: "複数住所帳", scene: "お客様が複数の配送先を保存しておける", icon: "BookOpen" },

  // H. 計測・マーケティング (4件)
  { id: "H-01", flagKey: "addon.H-01", category: "H. 計測・マーケティング", categoryPrefix: "H", name: "Google Analytics連携", scene: "GoogleのアクセスIDで訪問者・滞在時間・離脱率を計測", icon: "BarChart3" },
  { id: "H-02", flagKey: "addon.H-02", category: "H. 計測・マーケティング", categoryPrefix: "H", name: "Meta Pixel連携", scene: "Facebook/Instagram広告を出す場合のトラッキング", icon: "Activity" },
  { id: "H-03", flagKey: "addon.H-03", category: "H. 計測・マーケティング", categoryPrefix: "H", name: "独自アクセスカウンター", scene: "Googleに依存しない内蔵PV計測（商品別集計）", icon: "TrendingUp" },
  { id: "H-04", flagKey: "addon.H-04", category: "H. 計測・マーケティング", categoryPrefix: "H", name: "管理画面アクセス集計UI", scene: "管理画面で人気ページランキングを確認", icon: "Target" },

  // I. アカウント・認証 (3件)
  { id: "I-01", flagKey: "addon.I-01", category: "I. アカウント・認証", categoryPrefix: "I", name: "Googleログイン", scene: "Googleアカウントで会員登録・ログイン可能に", icon: "LogIn" },
  { id: "I-02", flagKey: "addon.I-02", category: "I. アカウント・認証", categoryPrefix: "I", name: "メール認証", scene: "登録時に認証メール送信で本人確認（なりすまし防止）", icon: "MailCheck" },
  { id: "I-04", flagKey: "addon.I-04", category: "I. アカウント・認証", categoryPrefix: "I", name: "注文履歴詳細画面", scene: "お客様側で過去注文の明細を確認できる", icon: "FileText" },

  // J. インフラ・技術オプション (5件)
  { id: "J-01", flagKey: "addon.J-01", category: "J. インフラ・技術オプション", categoryPrefix: "J", name: "VPS画像サーバー", scene: "Cloudinary月額費用の代替、長期運用で費用削減", icon: "Server" },
  { id: "J-02", flagKey: "addon.J-02", category: "J. インフラ・技術オプション", categoryPrefix: "J", name: "Cloudinary自動フォールバック", scene: "VPS障害時にCloudinaryへ自動切替（可用性向上）", icon: "Shuffle" },
  { id: "J-03", flagKey: "addon.J-03", category: "J. インフラ・技術オプション", categoryPrefix: "J", name: "外部監視連携（Health API）", scene: "UptimeRobot等でサイト稼働を24時間監視", icon: "HeartPulse" },
  { id: "J-04", flagKey: "addon.J-04", category: "J. インフラ・技術オプション", categoryPrefix: "J", name: "在庫予約自動クリーンアップ", scene: "期限切れ在庫予約を自動削除（運用フリー化）", icon: "Trash2" },
  { id: "J-06", flagKey: "addon.J-06", category: "J. インフラ・技術オプション", categoryPrefix: "J", name: "マルチリージョン展開", scene: "1コード基盤でUS版・EU版を同時運営", icon: "Globe" },

  // K. 管理ダッシュボード (7件)
  { id: "K-01", flagKey: "addon.K-01", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "売上統計（月比較）", scene: "今月の売上と先月比のパーセント表示", icon: "TrendingUp" },
  { id: "K-02", flagKey: "addon.K-02", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "注文数統計", scene: "注文件数の前月比推移", icon: "BarChart3" },
  { id: "K-03", flagKey: "addon.K-03", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "在庫アラートパネル", scene: "残り在庫3個以下の商品一覧を一目で確認", icon: "AlertTriangle" },
  { id: "K-04", flagKey: "addon.K-04", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "最近の注文5件表示", scene: "ダッシュボードで最新注文を即確認", icon: "ShoppingCart" },
  { id: "K-05", flagKey: "addon.K-05", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "アクセス数表示", scene: "今日/昨日のアクセス数比較（US/EU別）", icon: "Users" },
  { id: "K-06", flagKey: "addon.K-06", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "アクセスランキング", scene: "人気ページTOP表示", icon: "Trophy" },
  { id: "K-07", flagKey: "addon.K-07", category: "K. 管理ダッシュボード", categoryPrefix: "K", name: "クイックアクション", scene: "よく使う操作へのワンクリックショートカット", icon: "Zap" },

  // L. ジャンル・商品データ構造 (5件)
  { id: "L-01", flagKey: "addon.L-01", category: "L. ジャンル・商品データ構造", categoryPrefix: "L", name: "ジャンル追加枠", scene: "基本プランは2ジャンル、3つ目以降は追加料金（例：ポケモン＋ワンピース＋遊戯王）", icon: "Layers" },
  { id: "L-03", flagKey: "addon.L-03", category: "L. ジャンル・商品データ構造", categoryPrefix: "L", name: "カスタムコンディション", scene: "お店独自の状態分類（「極美品」「やや傷」等）追加", icon: "BadgeCheck" },
  { id: "L-04", flagKey: "addon.L-04", category: "L. ジャンル・商品データ構造", categoryPrefix: "L", name: "カスタム鑑定会社", scene: "PSA以外（BGS/CGC/ARS等）への対応", icon: "Award" },
  { id: "L-05", flagKey: "addon.L-05", category: "L. ジャンル・商品データ構造", categoryPrefix: "L", name: "カスタム言語リスト", scene: "取扱言語の自由設定（EN/JP/CN/KR等）", icon: "Tags" },
  { id: "L-06", flagKey: "addon.L-06", category: "L. ジャンル・商品データ構造", categoryPrefix: "L", name: "カスタムレアリティ", scene: "ゲーム別の独自レアリティ（SAR/UR/SR等）追加", icon: "Gem" },
]

/** カテゴリ順（タブ表示順） */
export const CATEGORY_ORDER = ["A", "B", "BOX", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"] as const

/** カテゴリプレフィックス → 表示名のマップ */
export const CATEGORY_LABELS: Record<string, string> = {
  A: "A. 集客・見栄え",
  B: "B. 購買体験",
  BOX: "BOX商品",
  C: "C. 商品表示・検索",
  D: "D. 商品管理",
  E: "E. 注文管理",
  F: "F. 決済",
  G: "G. 配送・関税・地域",
  H: "H. 計測・マーケティング",
  I: "I. アカウント・認証",
  J: "J. インフラ・技術オプション",
  K: "K. 管理ダッシュボード",
  L: "L. ジャンル・商品データ構造",
}
