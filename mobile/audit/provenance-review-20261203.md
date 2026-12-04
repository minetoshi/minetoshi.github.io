# 販売用220問の作成経緯の再確認（2026-12-03）

対象IDの全文、選択肢、正解、解説、コード、参照URL、採否、権利上の制約は [commercial-questions.json](commercial-questions.json) に1件ずつ記録している。この文書は、リポジトリから確認できる作成経緯の範囲を明確にする。

| 現行バンク | 販売用件数 | リポジトリで確認した初期追加 |
| --- | ---: | --- |
| `DP700_QUESTIONS` | 142 | `dp700/questions.js` は `9406736` で追加。現行の技能テーマと派生設問は `99213f4` 以降の改訂を含む。 |
| `DP700_BASICS` | 15 | `dp700/beginner.js` は `78afd06` で追加。 |
| `DP700_INTERMEDIATE` | 15 | `dp700/intermediate.js` は `2c233e9` で追加。 |
| `DP700_ADVANCED` | 30 | `dp700/advanced.js` は `6aa664c` で15問を追加し、`21b4fec` で15問を追加。 |
| `DP700_BRIDGE` | 18 | `dp700/bridge.js` は `1f9c971` で9問を追加し、`21b4fec` で追加。 |

これらのコミットはリポジトリでの初出と改訂を示す。コミットの著者名や `questions.js` 冒頭の「Original practice questions」という記述だけでは、第三者の原稿を参照していないことや販売権を証明できない。

- 販売用220問は `origin` / `pdfPage` の付いた問題、公式Practice Assessment由来、採点保留問題を同梱していない。Xcodeターゲットにも第三者の問題画像は含まない。
- [overlap-report.json](overlap-report.json) は、販売用220問と非商用由来293問の本文・設問・コードを比較し、Dice係数0.8以上を0組と記録する。最も近い `O06-A` と `PA50-06` は0.6796で、両者ともWarehouseのデータベースプロジェクトを扱うが、前者はスキーマのビルド・公開、後者は既存Warehouseからの抽出開始を問う。`O42-A` と `PDF-M1-28` は0.5217で、失敗Activityの調査という一般的な題材が共通する。いずれも文章・選択肢は一致しないが、低い類似度は独立作成の証明ではない。
- 220問の参照先はMicrosoft Learnの仕様ページであり、個別問題の公式解答ではない。2026-12-03に `O06-A` の参照先 [Develop warehouse projects in Visual Studio Code](https://learn.microsoft.com/en-us/fabric/data-warehouse/develop-warehouse-project) を再確認し、Warehouse projectの作成・ビルド・公開とプレビュー表示が現行ページにあることを確認した。これは1問の仕様照合であり、全問の正答保証ではない。

**未確定**：各原稿・コードの元資料、作成時の下書き、引用・翻案の許諾をリポジトリだけから確定できない。販売者の作成経緯確認、または第三者資料に依存するIDの除外・独自再作成が必要。権利が確定したとみなしてApp Storeへ提出しない。

2026-12-04に販売者は「販売権を確認できない問題がある」と回答し、対象IDは「わからん」と回答した。問題単位の除外はできないため、現行220問全件を販売対象から外す。新たな独自原稿を作成し、各問の作成経緯・正答根拠・権利を確認した後で販売用ビルドを作り直す。
