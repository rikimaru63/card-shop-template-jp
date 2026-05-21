# Phase 1 (env feature-flags 移植) — 引き継ぎメモ

最終更新: 2026-05-21
ステータス: **PR 提出済、マージ待ち**

## 進行状況

- ブランチ: `feature/feature-flags-migration`
- PR: https://github.com/rikimaru63/card-shop-template-jp/pull/1
- コミット数: 19
- 変更ファイル: 19 ファイル (+633/-226 行)
- TypeScript 型チェック: パス (`npx tsc --noEmit`)
- Next.js ビルド: 成功 (38/38 ページ生成)
- /ccg クロスレビュー: Codex + Gemini を実施し、必修正 4 件 + 修正推奨 5 件すべて反映済

## やったこと

env (`NEXT_PUBLIC_ENABLE_BOX` / `NEXT_PUBLIC_ENABLE_OTHER` / `NEXT_PUBLIC_ENABLE_GRADING`) で BOX 商品 / OTHER カテゴリ / PSA グレーディング機能を on/off 切り替え可能化。EN 版 `card-shop-template` から移植。

多重防御:
- UI 隠蔽 (商品登録/編集、カート、チェックアウト、検索、ヘッダー、フッター、ヒーロー)
- API サーバ側ガード (管理画面 POST/PUT、CSV import)
- 公開商品 API の常時 where 除外 (`buildFeatureFlagWhere()`)
- checkout server action の DB 再検証

## 次の一手 (再開時に読む)

1. **PR レビュー & マージ**: GitHub PR #1 を見て問題なければ "Merge pull request" を押す
2. **Coolify 再ビルド確認**: マージ後に Coolify が自動再ビルドするか観察。動かない場合は手動トリガー
3. **動作確認**: 仮ドメイン `fg00kgco0gg0k4cccsgw80c0.162.43.50.163.sslip.io` で BOX/PSA 機能の表示確認、env を一時的に "false" 設定してテスト
4. **Phase 2 着手**: DB トグル機構の設計と実装 ([Phase 2 の予定](#phase-2-以降の予定) 参照)

## Phase 2 以降の予定

- **Phase 2**: 顧客サイト DB に `feature_flags_runtime` テーブル追加、`feature-flags.ts` を「env優先・DB上書き」読み取りに改修
- **Phase 3**: wego-shop 側に購入完了 webhook + 顧客/ライセンス管理、ベース EC サイト販売の商品も wego-shop に追加
- **Phase 4**: form.logence.co.jp (onboarding-form-v2) の回答 → env マッピング → Coolify 自動デプロイ

## 関連リポジトリ

- 参考 (移植元): `rikimaru63/card-shop-template` (EN版、運用実績あり)
- 派生先 (販売サイト本体): `rikimaru63/wego-shop` (構築中)

## 関連 memory ファイル

- `C:/Users/admin/.claude/projects/C--Users-admin-Desktop-dev-VPS-clean/memory/memory/project_wego_ecosystem.md`
- `C:/Users/admin/.claude/projects/C--Users-admin-Desktop-dev-VPS-clean/memory/memory/project_wego_feature_flags_migration.md`
