# 検証記録（2026-12-05）

## 2026-12-05 新規220問版

- 非公開原稿`N-0001`〜`N-0220`と承認台帳をリリースゲートに通し、Release ArchiveとApple Distribution署名のApp Store向けIPAを作成した。IPA内の原稿SHA-256は非公開ソースと一致（`940bc69cc2ffa11cf0667e8eb05287d2e477050e280bf4085e19e55723111271`）。Bundle IDは`com.minetoshi.dp700dojo`、1.0 (1)、arm64。WebView、HTML、JavaScriptは同梱していない。旧原稿のIPAは提出しない。
- iPhone 17 Pro Simulator（iOS 26.4）で新原稿のSwift単体9件・XCUITest9件、全18件を一回の実行で通過。結果は`~/Library/Developer/Xcode/DerivedData/App-fhhpqwblkhsafhcfgapwyuobjxvs/Logs/Test/Test-App-2026.12.05_12-34-42-+0900.xcresult`。Computer Useで通常Release版を起動し、ホームの220問表示、コード問題の選択・採点、誤答の赤と正答の緑、解説を目視確認。初回の全件実行ではテスト用データの期待値とスクロール位置を修正したため、初回結果は失敗を含む。
- iPhone 17実機（iOS 27.2.1）で新原稿のQA用Debug構成を実行し、初回18件中17件通過。失敗した保存ボタン確認テストをスクロール・待機に修正し、同じ実機で対象1件を再実行して通過。正答・誤答、複数選択、コード、復習、結果、履歴共有・読み込み画面、外部資料への遷移を含む。新原稿版の通信遮断下の演習、履歴JSONの実ファイル保存・復元、旧版からの実機移行、TestFlightは未実施。
- 2026-12-05に新原稿版のiPhone 17実機（iOS 27.2.1）でスクリーンショット撮影UIテストを再実行し、終了コード0で通過。7枚は非公開原稿リポジトリの`screenshots/iphone17-ios27.2.1-20261205/`に保存。全画像は1206×2622ピクセル。ホーム、演習一覧、コード問題の回答前と誤答後、解説、49テーマ、最終結果を目視確認し、端末由来の「ChatGPTへ戻る」表示がないことを確認した。QA用Debug版での撮影であり、最終IPAとの表示一致は未確認。
- 同じ新原稿でQA用Release構成（`ENABLE_TESTABILITY=YES`）を実機実行し、18件中17件通過。撮影テストだけが「終了」確認ダイアログを検出できず失敗したが、別のUIテストでは同じ終了操作が通過。撮影専用テストをアプリ再起動による画面移動に変更し、実機で対象1件を再実行して通過した。Release構成の撮影画像には端末のLive Activityが写り込んだため提出素材には使用せず、上記のDebug版7枚を候補とする。
- 公開CIの旧QAデータでも`native.cjs`、`release-gate.cjs`、Web版589問の構造検査が通過し、iPhone 17 Pro SimulatorでSwift単体9件とXCUITest9件の全18件が通過。結果は`~/Library/Developer/Xcode/DerivedData/App-fhhpqwblkhsafhcfgapwyuobjxvs/Logs/Test/Test-App-2026.12.05_12-31-26-+0900.xcresult`。旧QAデータの権利問題を回避するため、このデータで作ったバイナリは提出しない。

以下は以前の公開原稿版を含む履歴記録であり、新原稿版の確認結果と混同しない。

## 2026-12-04 iPhone 17実機のRelease構成

- iPhone 17（iOS 27.2.1、UDID末尾 `401C`）にQA用ID `com.minetoshi.dp700dojo.qa` のRelease構成を署名して実行。UIテスト時だけ `ENABLE_TESTABILITY=YES` を指定し、Swift単体9件とXCUITest 8件が全件通過した。結果は `/tmp/dp700-real-release-20261204-clean.xcresult`。コード問題の解説後に「次へ」を押して2問目に進む操作、複数選択、最終スコア、保存復習、履歴JSONの共有・読み込み画面、Microsoft LearnからSafariへの遷移を含む。通常のRelease設定も別途ビルド・インストール・起動成功。QA用IDのため既存の本番IDの学習履歴は変更していない。
- 最初の実機テストでは端末のピクチャインピクチャ動画が画面上部を覆い、初級ボタン等へのタップとスクリーンショットに干渉した。動画が消えた後に全件再実行し、失敗0を確認。アプリの表示・ボタンの不具合として扱わない。
- 撮影テストを実機で通し、1206×2622ピクセルの7枚を [screenshots/iphone17-ios27-20261204](screenshots/iphone17-ios27-20261204) に保存。画面上部にOSの「ChatGPTへ戻る」が残るため、App Store Connectへアップロードする最終素材は端末ホーム画面から通常Release版を起動して再撮影する。
- 本番ID `com.minetoshi.dp700dojo` のRelease Archive `/tmp/dp700-production-20261204.xcarchive` を作成。Apple Development証明書で署名され、HTML/JS/Web資産は非同梱。App Store Connect向けのローカルIPA書き出しを再試行したが、Appleから `PLA Update available` と配布用プロファイル未取得が返り失敗。配布署名済みIPAとTestFlightは未実施。
- 旧Capacitor版からの端末内自動移行は実機未実施。オフライン演習と履歴JSONの実際の保存・復元は以前のDebug実機テストで確認済みであり、このRelease構成では未再実施。

## 2026-12-03 Release版の回答導線とコード問題

- iPhone 17 Pro Simulator（iOS 26.4）の通常Release版をComputer Useで操作。保存した3問を回答し、回答前は正解表示なし、未選択時の回答ボタン無効、誤答の赤と正答の緑、最終スコア2/3、誤答1問への復習導線、復習開始時の選択肢順変更を画面で確認。コード問題はコード欄の横スクロール、選択、採点、解説を確認した。
- コード問題の解説後に画面下の「次へ」をスクロールして押し、2問目へ進める検査をXCUITestに追加。Xcode 26.4の同シミュレーターで対象テスト1件が通過、失敗0。実機の最終Release版では未確認。

## 2026-12-03 外部資料リンクの到達性再確認

- 販売用220問の参照先を再集計すると、Microsoft LearnのURLは78件。2026-11-23の76件から、改訂した問題の参照先2件が増えていた。78件すべてをHTTP HEADで再確認し、HTTP 200、リダイレクト0件。結果は [audit/source-status-20261203.json](audit/source-status-20261203.json)。URL到達性は問題の正答や権利を保証しない。Appleへの配布用書き出しも再試行したが、`PLA Update available` と配布用プロファイル未取得が継続。
- 新たに加わった参照先2件は本文も確認。`O04-A` は[Airflow job作成・DAG実行・監視](https://learn.microsoft.com/en-us/fabric/data-factory/create-apache-airflow-jobs)を仕様照合し、ランタイムは[workspace settings](https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-jobs-workspace-settings)、接続は[Fabric item実行の手順](https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-jobs-run-fabric-item-job)で補足確認した。接続設定は実行対象に応じた操作で、すべてのDAGの必須条件とは扱わない。`O50-B` は[Copy activity性能ガイド](https://learn.microsoft.com/en-us/fabric/data-factory/copy-activity-performance-and-scalability-guide)で、並列度が単一活動内のスレッド数の上限であり、intelligent throughput optimizationと別項目であることを確認。いずれもMicrosoft Learnの製品仕様との照合であり、Microsoft公式の個別設問解答ではない。
- Xcode 26.4のiPhone 17 Pro Simulatorで通常のRelease版をComputer Use操作し、設定→サポート→戻る→プライバシーの遷移、表示、戻るボタンを目視確認。iPhone 17実機は`devicectl`でunavailableのまま。

## 2026-12-03 Release表示とサポート文言

- サポートページから、廃止したWeb版履歴移行手順とWeb演習への戻りリンクを削除。プライバシーページもWeb演習への戻りリンクを削除し、Web版終了後も各ページを独立して読めるようにした。両URLはHTTPSでHTTP 200を確認。
- 原稿の独立作成を断定できる証跡がないため、アプリ画面、説明文案、旧Web画面の検証用ビルドから「独自演習」の表示を外した。問題データと販売用件数は変更なし。2026-12-02の実機画像7枚は旧表示を含むため提出用には使わず、最終Release版で再撮影する。
- Xcode 26.4、iPhone 17 Pro Simulator（iOS 26.4）でReleaseビルドの起動とホーム表示を確認。UIテストはReleaseの通常設定では`@testable import App`用のモジュールが生成されずビルド不可。テスト実行時のみ`ENABLE_TESTABILITY=YES`を指定したRelease設定でXCUITest 8件通過、失敗0。結果は `/tmp/dp700-release-sim-ui-testable-20261203.xcresult`。その後、通常のRelease設定で再ビルドして再インストールし、新しい「演習220問」表示を目視確認した。
- 最新ソースから本番ID `com.minetoshi.dp700dojo` のRelease Archive `/tmp/dp700-production-release-20261203-final.xcarchive` を作成し、コード署名、Bundle ID、Web資産非同梱を確認。Apple Development証明書による署名であり、App Store配布用の署名済みIPAではない。Apple契約更新と配布用プロファイルが必要。
- Web画面のiPhone幅回帰テスト、Web版589問構造検査、候補296問・販売用220問・除外76問の監査、原稿固定、重複検査、ネイティブ同梱・WebView非搭載検査は通過。旧iPhone版からの実機自動移行と、変更後の最終Release版の実機確認は未実施。現在のiPhoneは`devicectl`でunavailable。

## 2026-12-03 Web版移行導線の削除

- Web版からアプリへの履歴引き継ぎは不要との指定に合わせ、設定画面の移行セクションとWeb版リンク、サポート文中の移行案内を削除。アプリのJSON保存・読み込み・復元と、旧iPhone版の端末内履歴コピーは維持した。
- iPhone 17実機（QA用Bundle ID）で、Web版移行セクションとリンクがないこと、JSON保存後も読み込み用ファイル選択画面を開けることをXCUITestで確認。1件通過、失敗0。結果は `/tmp/dp700-web-history-removal.xcresult`。
- 同じ実機で演習に回答し、解説の「Microsoft Learnで仕様を確認」からSafariが開くことをXCUITestで確認。1件通過、失敗0。結果は `/tmp/dp700-learn-link-test.xcresult`。リンク先ページの内容や到達性はこのテストの対象外。
- 同じ外部リンクのUIテストをiOS 26.4シミュレーターへ追加実行したところ、SwiftUIのLinkがアクセシビリティ上はButtonとして認識され、Link型に限定した検索で失敗した。表示ラベルで検索するよう修正し、iPhone 17 ProシミュレーターとiPhone 17実機でそれぞれ1件通過、失敗0。結果は `/tmp/dp700-sim-learn-link-retry.xcresult` と `/tmp/dp700-physical-learn-link-retry.xcresult`。
- `node mobile/scripts/audit.cjs` は候補296問・販売用220問・除外76問、`node mobile/tests/native.cjs` はSwiftUI同梱220問・49テーマ・WebView非搭載で通過。

## 2026-12-02 iPhone 17実機検証

- USB接続のiPhone 17（iOS 27.2.1）をペアリング。開発者モード有効、`devicectl` からアプリ一覧を取得できた。検証前に本番用DP-700アプリはインストールされていなかった。
- 本番用の学習履歴を守るため、`DP700_APP_BUNDLE_ID=com.minetoshi.dp700dojo.qa` を指定できるようにした。QAアプリは別の端末内領域を使う。既存の単体テストは履歴を初期化するため、本番用IDで実行しない。
- Xcode 26.4でiPhone 17宛ての署名付きDebugビルドに成功し、QAアプリをインストール・起動した。テストターゲットには実機署名に必要なInfo.plist自動生成を追加した。実機のSwift単体9件、UI5件は別々の `xcodebuild test` でそれぞれ終了コード0、失敗0。初回の一括実行ではUI5件は通過したが、続く単体ランナーの起動が一時的に失敗して全体の終了コード65となった。単体・UIを分けて再実行すると両方成功した。
- 実機のUIテストで、コード問題、回答前の送信不可、回答後の正誤表示、複数選択、結果、保存問題の再起動後の表示、49テーマ一覧を操作した。追加の撮影テストは終了コード0で通過し、7枚を [screenshots/iphone17-ios27-20261202](screenshots/iphone17-ios27-20261202) に保存。解像度は1206×2622で、Appleの[Dynamic Island中画面の指定](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)に含まれる。画像目視で結果画面の `single` / `multi` 表示に気づき、日本語へ修正して実機で再撮影した。
- 実機のQAアプリで「学習履歴を保存」→共有シート→「“ファイル”に保存」を操作。アプリ再起動後に「学習履歴を読み込む」でそのJSONを選択し、読み込み成功表示と「直前の履歴を復元」の操作をXCUITestで確認した。検証用JSONは実機の「ファイル」に残る。旧Capacitor版からの実機自動移行は未実施。
- XcodeのDevice Conditionsで実機に100% packet lossを適用。先にアプリとテストランナーを起動した状態で通信を遮断し、演習開始、選択、回答、正誤表示、終了までXCUITestが通過した。終了後に通信条件を解除。遮断状態でテストランナーを最初から起動する方法は開発証明書の信頼確認で失敗したが、アプリ操作のオフライン検査は成功した。設定画面の「Web版を開く」からSafariが開くことも実機XCUITestで確認した。
- 本番ID `com.minetoshi.dp700dojo` のRelease ArchiveをApple Development証明書で署名して作成成功。App Store Connect用のIPA書き出しはAppleの `PLA Update available` と配布用プロファイル未取得で失敗。Apple Developer Program License Agreementの更新への同意は販売者が行う。Archiveは提出可能な配布署名済みIPAではない。
- 別IDのiPhone 17 Pro Simulator（iOS 26.4）でSwift単体9件・UI5件が通過、失敗0。追加UIテストでコード問題の表示・回答、保存問題がアプリ再起動後も残ることを確認。ログは `/tmp/dp700-physical-qa-sim-test2.log`。販売用220問・除外76問とネイティブ同梱検査も通過。

## 2026-11-27 ダークモード表示の修正

- iPhone 17 Pro Simulatorをダークモードにすると、固定の白いカードにシステムの白い文字が重なり一部が読みにくいことをComputer Useで確認。現行の固定配色に合わせ、アプリの表示をライトモードに固定した。
- システムをダークモードにしたまま修正後のアプリを再インストールし、ホームと演習一覧の見出し・本文・カードが読めることをComputer Useで確認。Xcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）の単体9件・UI4件、計13件通過、失敗0。結果は `/tmp/dp700-quiz-ux-final-dd/Logs/Test/Test-App-2026.11.27_06-19-21-+0900.xcresult`。

## 2026-11-27 時間切れ模試の履歴修正

- 45問模試の時間切れ時、未回答は結果画面のスコア分母では不正解として扱うが、端末の「回答済み」件数と復習予定には記録しないよう修正。結果画面の復習ボタンは「誤答・未回答を復習」と表示する。単体テストで結果45問と実回答1問の履歴を区別して確認する。
- 変更後のXcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）で単体9件・UI4件、計13件通過、失敗0。結果は `/tmp/dp700-quiz-ux-final-dd/Logs/Test/Test-App-2026.11.27_06-16-02-+0900.xcresult`。

## 2026-11-27 上級演習の重複改訂

- `ADV-23` を `ADV-8` と重複する小ファイルの圧縮からV-orderの適用判断へ、`ADV-25` を `ADV-10` と重複する再起動時のチェックポイントから独立した2クエリのチェックポイント分離へ改訂。Microsoft Learnの仕様確認と公式個別解答確認は区別して `audit/staged-review-20261127.md` に記録。販売用220問、除外76問を維持。
- Web版589問の構造検査はエラー0。原稿固定、販売用監査、非商用由来との高類似0組、ネイティブ同梱220問・49テーマ・WebView非搭載を再確認。
- 改訂後のネイティブデータでXcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）の単体8件・UI4件、計12件通過、失敗0。結果は `/tmp/dp700-quiz-ux-final-dd/Logs/Test/Test-App-2026.11.27_06-11-04-+0900.xcresult`。

## 2026-11-27 回答操作と結果画面の追加検証

- 未選択の「回答する」は灰色で無効と分かるようにし、回答後の「次へ」で次問の先頭へ戻るよう修正。
- Swift単体テストで複数選択の必要件数、選択上限、選択取り消し、二重回答防止、演習再開始時の問題順・選択肢順の変化を確認。XCUITestで未選択・複数選択途中の回答不可、2問の回答と結果表示、ホームへ戻る操作、長文問題から次問先頭への移動を確認。Xcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）で単体8件・UI4件、計12件通過、失敗0。結果は `/tmp/dp700-quiz-ux-dd/Logs/Test/Test-App-2026.11.27_06-04-54-+0900.xcresult`。
- Computer Useで初級演習を操作。無効ボタンの灰色表示とタップ無反応、選択後の青色表示、誤答の赤・正答の緑、解説、次問先頭への移動を画面で確認。実機項目は下記のとおり未実施。

## 2026-11-27 正答文の長さによる手掛かりを低減

- 基本単一選択のうち正答文が他のすべての選択肢の2倍以上の長さだった11問を改訂。対象ID、判断する論点、Microsoft Learnの仕様確認元を `audit/core-a-review-20261127.md` に追加。改訂後、この条件に当たる基本単一選択は0問。販売用220問、除外76問は維持。
- Web版589問の構造検査はエラー0。候補296問の内容固定、ネイティブ同梱220問・49テーマ、非商用由来293問との高類似0組を確認。Xcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）の `xcodebuild test` は9件通過・失敗0。結果は `/tmp/dp700-core-a-balance-dd/Logs/Test/Test-App-2026.11.27_01-08-05-+0900.xcresult`。

## 2026-11-27 基本単一選択の誤答肢改訂

- `Oxx-A` 49問の選択肢を一覧点検し、まず `O02-A` ～ `O11-A` の10問で分野外の語や不自然な操作を、同じ製品領域内の機能を比較する誤答肢に改訂した。設問・解説・出典の更新箇所を含め、ID別の根拠は `audit/core-a-review-20261127.md` に記録。販売用220問、除外76問は維持。
- Web版589問の構造検査はエラー0。販売用296候補の内容固定、同梱220問・49テーマのネイティブ検査、非商用由来293問との高類似0組を確認。長文のO04テーマで回答後にスクロールし、「次へ」を押せることをXCUITestに追加。Xcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）の `xcodebuild test` は9件通過・失敗0。結果は `/tmp/dp700-core-a-dd/Logs/Test/Test-App-2026.11.27_00-53-40-+0900.xcresult`。

## 2026-11-27 基本問題の定型設問改訂

- `Oxx-B` 49問のうち47問が同テーマの `Oxx-A` の正答を再利用する定型問題と判明。`O01-B` から `O08-B` の8問を別の判断を問う複数選択問題へ改訂し、`O01-A` の古いSpark設定画面名と設問範囲を修正した。残る39問も各テーマの具体的な判断へ改訂。改訂後、定型文のB問題とA問題の正答使い回しは0件。Microsoft Learnの各仕様と照合し、改訂IDごとの論点は `audit/core-b-review-20261127.md` に記録。
- 販売用220問、除外76問、高類似組0件。Web版の構造検査589問でエラー0、内容固定・ネイティブ同梱検査も通過。47問すべての改訂と回答後の表示修正後、Xcode 26.4 / iPhone 17 Pro Simulator（iOS 26.4）の `xcodebuild test` は8件通過・失敗0。結果は `/tmp/dp700-core-b-ui-final-dd/Logs/Test/Test-App-2026.11.27_00-32-02-+0900.xcresult`。
- Computer Useで改訂した `O02-B` をiPhone 17 Pro Simulator上で回答した。回答前は正解表示がなく、誤答後は正答2件が緑、選択した誤答2件が赤、解説が表示される。回答済み選択肢が無効化によって薄くなる問題を修正し、再インストール後の画面で文字色と枠線の視認性を確認した。再インストール後も学習履歴は保持された。

## 2026-11-26 コード・並べ替え問題の意味監査

- 販売用のコード40問と並べ替え15問について、コード実行結果・順序・正答・解説をID別に確認し、`audit/code-order-review-20261126.md` に記録。これは独立の意味監査であり、Microsoftによる個別解答確認や権利証明ではない。
- 11問 `C-SQL-03`, `C-SQL-04`, `C-PY-01`, `C-PY-04`, `C-PY-06`, `C-PY-07`, `C-PY-09`, `C-KQL-01`, `C-KQL-02`, `C-KQL-04`, `C-KQL-06` の曖昧な前提、同時刻の扱い、重複排除・再分割・集計の誤解を招く選択肢や解説を修正。正答IDと販売用問数は維持（220問）。原稿ハッシュと販売用監査台帳を再生成し、非商用由来293問との高類似組は0。
- 追加でコード15問の分野外の明らかな誤答を、同じ言語・機能内で比較する選択肢へ変更。対象IDは `audit/code-order-review-20261126.md` に記録。正答番号とコードは維持し、販売用は220問のまま。
- 上記15問の改訂と `C-PY-09` 解説文の明確化後、Xcode 26.4のiPhone 17 Pro Simulator（iOS 26.4）で `xcodebuild test` を再実行し、8件通過・失敗0。結果は `/tmp/dp700-code-quality-final-dd/Logs/Test/Test-App-2026.11.27_00-05-28-+0900.xcresult`。
- Web版の構造検査は589問でエラー0。幅1280/390のブラウザ操作テストはそれぞれ全589問と各モードを通過。ネイティブ同梱検査は220問・49テーマ・WebView非搭載を確認。
- Xcode 26.4、iPhone 17 Pro Simulator（iOS 26.4）の `xcodebuild test` は8件通過・失敗0。Computer Useでネイティブ版のホーム（220問）、演習一覧、コード問題の回答前と誤答後の赤・緑表示、解説を目視確認。
- `devicectl` のiPhone 13とiPhone 17は今回も `unavailable`。実機操作・機内モード・実機スクリーンショットは未実施。

## 2026-11-26 重複問題の除外

- ケース49問 `Oxx-C` は同じテーマの `Oxx-A` と選択肢・正答がすべて同一で、背景は共通の定型文だった。設計26問 `Oxx-D` も `Oxx-A` と選択肢・正答がすべて同一で、設問差が実質的になかった。両群75問を販売用から除外し、Web版589問は維持。販売用は220問、除外は76問になった。
- SwiftUIの問数表示を問題データから計算するように変更。履歴に除外IDが残っていても、220問の進捗集計から除く。候補296問のハッシュ固定は維持し、除外した問題の変更も検出する。
- `dp700/tests/validate.cjs`、販売用監査、原稿固定、ネイティブ同梱、非商用由来との重複検査、Web版とiPhone幅の回帰テストが通過。iPhone 17 Pro Simulator（iOS 26.4）では問数修正後の `xcodebuild test` が8件通過・失敗0。Computer Useで「今日」「演習」「進捗」を操作し、220問、49テーマ、既存履歴3問の表示を確認。シミュレーター確認用ホーム画像を220問版へ差し替えた。実機は未実施。

## 2026-11-26 販売設計に沿った追加検証（除外前の295問版）

- 296候補の原稿ハッシュを固定。原稿変更、未監査ID追加、欠落でビルドと監査が失敗するテストを追加。販売用295問と除外済み294問の本文・選択肢・コード・解説を照合し、全体・設問・コードの最大Dice係数0.8以上は0組。これは著作権確認の代用ではない。
- 原稿固定と重複検査の追加後に `dp700/tests/validate.cjs`、`mobile/scripts/audit.cjs`、`mobile/tests/content-integrity.cjs`、`mobile/scripts/overlap-audit.cjs`、`mobile/scripts/build-native.cjs`、`mobile/tests/native.cjs` が通過。iPhone 17 Pro Simulator（iOS 26.4）で `xcodebuild test` が終了コード0で通過。

- 販売設計を `PRODUCT_DESIGN.md` に固定し、端末内の保存済み復習と49テーマ一覧をSwiftUIに追加。
- `node mobile/tests/native.cjs` 成功。販売用295問、49テーマ、WebView・Webアセット非同梱を再確認。
- Xcode 26.4、iPhone 17 Pro Simulator（iOS 26.4）の `xcodebuild test` でSwift単体テスト6件、XCUITest 2件が通過。新規テストでは回答前に保存できないこと、保存状態の永続化・旧JSON読み込み・バックアップ復元、49テーマと173問の対応、回答後の保存操作と保存済み演習、49テーマ一覧の入口を確認。
- Computer Useで「今日」の保存済み優先演習、「進捗」と49テーマ一覧の表示を目視確認。テーマ名、経験数、要復習、テーマ別入口がiPhone画面内で読めることを確認。
- `devicectl` ではiPhone 13とiPhone 17が `unavailable`。今回追加した保存済み復習と49テーマ一覧の実機操作は未実施。実機からのスクリーンショット、署名済みArchive、TestFlightも未実施。

## SwiftUI版で実施

- `node mobile/scripts/build-native.cjs` と `node mobile/tests/native.cjs`：販売用295問、49テーマ、除外IDとXcodeターゲットにWebView・HTML/JavaScriptを含まないことを確認。
- Xcode 26.4でSwiftUI版のiPhone 17 Pro Simulator向けDebugビルド成功。`xcodebuild test` でSwift単体テスト4件とXCUITest 1件が通過（複数選択、並べ替え、誤答、模試、コード、試験日、履歴読込・復元、回答前後の表示）。
- 新規iPhone 17 Pro SimulatorでComputer UseによりSwiftUIホーム、演習一覧、回答前の選択表示、回答後の緑表示と解説、コード問題と採点を操作。初回の画面余白はLaunchScreen指定を修正して再確認。
- 旧Capacitor版のシミュレーターを複製してネイティブ版を上書きインストール。旧WebKitのSQLiteから回答4件・試験日・復元用バックアップを初回起動時にネイティブJSONへコピーしたことを確認。元の旧版シミュレーターとWebKitデータは保持。
- 複製したシミュレーターで「履歴リセット」を操作し、ネイティブ履歴とバックアップの削除、旧WebKitの対象履歴キー2件の削除、再起動後も旧履歴を取り込まないこと、復元ボタンが消えることを確認。元の旧版シミュレーターは変更していない。
- SwiftUI版の署名なしRelease Archiveが `generic/platform=iOS` で成功。これは提出可能な署名済みArchiveではない。
- 旧Capacitorの起動画像を削除し、SwiftUI版のアプリ名を示す起動画面に差し替えた後もXcodeビルド成功。

## 旧Capacitor版で実施した検査（現行SwiftUI版の確認とは区別）

- `node dp700/tests/validate.cjs`：589問の構造検査、エラー0。
- `node mobile/scripts/audit.cjs`：候補296問のID別台帳、販売対象295問、除外1問、構造エラー0。
- 2026-11-23に販売対象のMicrosoft Learn参照URL 76件を再取得し、HTTP 200が76件。意味的な正答確認とは別。
- `node dp700/tests/browser.cjs`：幅1280/390の36モードケース、全問題の出題・回答・結果とWeb版589問を通過。
- `node dp700/tests/mobile.cjs`：Web版のオフライン再読み込み、販売用295問の分離、幅1280/390で正誤と資料リンクを通過。
- `node mobile/tests/release.cjs`：iPhone幅で初級～最上級、分野別、模試、コード、誤答、最終スコア、間違い復習、履歴読込・復元・リセット、読み込み済み画面のオフライン操作を通過。期限復習・間違い復習が各30問ある場合、開始ボタンが1回25問と対象総数を区別して表示し、実際に25問を出すことを確認。
- iOS同梱HTMLはWeb版のService Workerを登録せず、存在しない `sw.js` を要求しない。Web版のService Workerは維持。
- Xcode 26.4：iPhone 17 Pro Simulator向けDebugビルド成功。2026-11-24の履歴リセット・復習表示修正後も再ビルド成功。SwiftPMの公式バイナリ取得が停止したため、同じ8.6.2の公式zipをSHA-256で確認し、一時ローカル参照でビルド。マニフェストは復元済み。
- iPhone 17 Pro Simulator（iOS 26.4）：アプリ起動、295問表示、選択肢順の変化、誤答の赤・正答の緑、復習導線、再インストール後の履歴保持を画面で確認。修正後のアプリを再インストールして起動し、復習開始ボタンの件数表示も画面で確認。`screenshots/simulator-drafts/` に確認用画像を保存。
- iPhone 17 Pro Simulator（iOS 26.4）：iOS共有シートから学習履歴JSONを「ファイル」に保存し、iOSファイル選択画面から読み込み。復元確認後に回答数が2→3→2と戻ることを画面で確認。
- iPhone 17 Pro Simulator（iOS 26.4）：Microsoft公式Study GuideをSafariで開いてアプリに戻れることを確認。サポート・プライバシー画面の戻り導線と、スクロール中のステータスバー・用語集の安全領域を画面で確認。
- iPhone 17 Pro Simulator（iOS 26.4）：Computer Useでホーム、演習前後の正誤表示、結果、コード問題、用語集、分野別導線、サポート・プライバシー画面を操作。プライバシー見出しの不自然な折り返しを修正し、再ビルド・再インストール後に画面で確認。
- 2026-11-25：アプリ専用の試験日から逆算する学習目安（目安に合わせた演習数、1回最大50問）、期限・誤答・未着手の優先演習、49テーマからの演習、履歴JSONへの試験日の保存・復元をiPhone幅の自動UIテストで確認。iPhone 17 Pro Simulatorで日付ピッカー、1日あたりの目安、日本語テーマ表示、テーマ別演習をComputer Useで操作し、日付欄の横はみ出しを修正後に再確認。
- Xcode 26.4：`generic/platform=iOS` のRelease Archiveが署名なしで成功。アプリIDは `com.minetoshi.dp700dojo`。これはApp Storeに提出できる署名済みArchiveではない。

## 未実施・制限

- iPhone 17のQAアプリでは実機操作・通信遮断下の演習・履歴JSON保存/読み込み/復元・Web外部リンク・実機スクリーンショットを確認済み。旧Capacitor版からの実機自動移行は未実施（複製シミュレーターで確認済み）。
- 本番IDのRelease ArchiveはApple Development証明書で署名して作成した。App Store配布署名済みIPA、TestFlight、App Store Connectへの審査提出は未実施。IPA書き出しはApple Developer Program License Agreementの更新への所有者同意待ち。
- このMacにはJava Runtimeがなく、ローカルPySpark検査は起動できなかった。CIのUbuntuジョブでは実行する。
- Microsoft LearnのHTTP 200や既存の監査は、販売用220問のMicrosoft公式個別解答や著作権を保証しない。販売者による原稿とコードの作成経緯・権利確認が残る。
