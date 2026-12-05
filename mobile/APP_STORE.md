# App Store提出メモ（2026-12-05）

## 現在の販売候補

- 新しく作成した220問（`N-0001`〜`N-0220`）と49テーマを非公開の原稿リポジトリで管理する。旧公開原稿の220問は販売権を確認できないIDが特定できないため、全件を販売候補から除外した。新原稿と問別承認台帳のハッシュ一致、出典URL、構成を公開側のリリースゲートで検査する。
- 2026-12-05に新原稿のRelease ArchiveとApp Store Connect向けの配布署名済みIPAを書き出し、Appleのアップロード結果で`Upload succeeded`を確認した。IPA内の`questions.json`は非公開の`bank.json`とSHA-256が一致し、`940bc69cc2ffa11cf0667e8eb05287d2e477050e280bf4085e19e55723111271`。`N-0001`〜`N-0220`の220問、Bundle ID `com.minetoshi.dp700dojo`、1.0 (1)、arm64、SwiftUIのみで、HTML・JavaScriptは含まない。旧原稿のIPA（SHA-256 `76d19932…`）は提出しない。App Store Connectでビルド1.0 (1)が選択候補に表示されたが、審査バージョンへの紐付け保存・TestFlight・審査提出は未完了。
- 2026-12-05に新原稿版のiPhone 17実機（iOS 27.2.1）でQA用UIテストの撮影ケースが通過し、ホーム・演習・コード問題・回答後の正誤表示と解説・進捗・結果の7枚を非公開原稿リポジトリに保存した。1206×2622ピクセルで、端末由来の「ChatGPTへ戻る」表示は写っていない。これはQA用Debug版の画面であり、提出前に最終IPAの画面との一致を確認する。
- 新原稿の技術監査はMicrosoft Learnの製品仕様との照合であり、Microsoftによる個別設問の公式解答ではない。類似度検査と原稿作成記録は第三者権利の網羅的な証明ではない。新原稿の監査範囲は非公開リポジトリの`AUDIT.md`と`approvals.json`を参照する。
- 有料アプリ契約、税務フォーム、銀行口座が有効なため、販売方式は買い切りのまま進める。広告・AdMob・課金SDKは入れない。販売者は日本での初期価格を480円と指定し、App Privacyの「データ収集なし」を公開する法的宣言を承認した。App Store Connectへの反映はログイン期限切れのため未完了。
- 公開リポジトリのPR [#50](https://github.com/minetoshi/minetoshi.github.io/pull/50)はmainへマージ済みで、`quality`と`ios-native`の両CIが成功した。App Store ConnectにはiPhone 17実機から撮影した7枚を登録し、配信国を日本のみに設定した。Mac向け自動配信は解除した。審査連絡先・自動公開の設定、ビルド選択、価格、プライバシー申告は再ログイン後に保存結果を確認する。

以下の旧原稿に関する検証記録は履歴として残す。旧原稿のIPAと実機画像は提出素材に使用しない。

## 商品と表示

- 名称：DP-700 問題道場
- サブタイトル案：Fabricデータエンジニア演習
- 販売方式：アプリ購入時の買い切り。広告、サブスクリプション、アプリ内課金なし。価格はApp Store Connectで販売者が設定する。
- 説明文案：Microsoft Fabricのデータエンジニアリングを学ぶ日本語iPhoneアプリ。220問の演習を端末に収録し、通信なしでも解けます。任意の試験日から1日あたりの未着手問題数を示し、期限復習・保存した問題・間違い・未着手の順に今日の演習を案内します。初級から最上級、分野別、模試、コード問題に対応。回答後に正誤と解説を表示し、必要に応じてMicrosoft Learnで仕様を確認できます。履歴と試験日は端末内に保存し、JSONで持ち出せます。学習目標は合格を保証しません。本アプリはMicrosoftの公式アプリではなく、実試験問題や公式Practice Assessmentの解答は収録しません。
- キーワード案：DP-700,Fabric,データエンジニア,資格,演習,学習
- サポートURL：https://minetoshi.github.io/dp700/mobile-support.html
- プライバシーURL：https://minetoshi.github.io/dp700/mobile-privacy.html
- 問い合わせ：fitmo.app@gmail.com

## スクリーンショット案

1. SwiftUIホーム：試験日、今日の優先演習、進捗
2. 49テーマの学習状況とテーマ別演習入口
3. 複数選択またはコード問題の回答画面
4. 回答後の緑・赤の正誤表示、解説、保存操作
5. 最終スコアと分野別結果、間違い復習

2026-12-04にiPhone 17実機（iOS 27.2.1、SwiftUI QA用Release構成）で撮影テストを通し、7枚を [screenshots/iphone17-ios27-20261204](screenshots/iphone17-ios27-20261204) に保存した。1206×2622ピクセルはAppleの[Dynamic Island中画面の指定](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)に含まれる。画面上部に端末由来の「ChatGPTへ戻る」が表示されているため、この7枚は実機検証資料として扱い、App Store Connectへアップロードする前に同じRelease版をホーム画面から手動起動して再撮影する。2026-12-02の[旧画像](screenshots/iphone17-ios27-20261202)は変更前の「独自演習」を含むため提出に使わない。旧Capacitor画面の画像も混ぜない。

## App Privacyの回答根拠

回答履歴と試験日は端末のApplication Support内のJSONに保存し、運営者サーバーへ送信しない。旧版からの移行時は端末内のWebKitローカルストレージSQLiteを読み、旧データは削除しない。JSONの共有先は利用者が選ぶ。外部資料を開くと各サイトの取り扱いが適用される。アプリに広告・分析SDK、アカウント、通知権限はない。購入・決済はAppleが処理する。App Store Connectの質問票は最終バイナリに照らして回答する。

## 実施済みと残るゲート

- SwiftUIのQA版に旧220問を収録。販売用には独自原稿へ全件差し替える。XcodeターゲットにCapacitor、WebView、HTML/JavaScript、Webアセットは含めない。無料Web版589問は現時点で公開を維持する。購入者向けの設計は [PRODUCT_DESIGN.md](PRODUCT_DESIGN.md) を参照。
- 候補296問をID別台帳化し、販売対象220問、除外76問。`C-SQL-09` はUNMASK構文の確証不足で保留。49件のケース問題と26件の設計問題は、設問Aと選択肢・正答が同一で有意な違いがなかったため除外。全IDと理由は [commercial-exclusions.json](commercial-exclusions.json) を参照。
- 販売用220問が参照する78件のLearn URLは2026-12-03にHTTP 200を確認（[到達性記録](audit/source-status-20261203.json)）。これは意味的な正答検証ではない。個別公式解答確認は0件。販売者による原稿・コードの作成経緯と著作権の最終確認は未完了。
- 296候補の全文をSHA-256で固定し、変更・未監査ID・欠落をCIで検出する。販売用220問と非商用由来293問の本文・選択肢・コード・解説を比較した重複検査では、全体・設問・コードの最大Dice係数0.8以上の組み合わせは0件。題材の重なりはあり、この検査は独立作成や権利許諾を証明しない。[作成経緯の再確認](audit/provenance-review-20261203.md)でも確証は得られず、販売者の確認は引き続き提出前の必須条件。
- Xcode 26.4でシミュレーター向けDebugビルド、Swift単体9件、XCUITest 5件が成功。iPhone 17実機ではQA用の署名付きDebugビルド・インストール・起動、Swift単体9件、XCUITest 5件、通信遮断下の演習、履歴JSONのファイル保存・読み込み・復元、Microsoft LearnリンクからSafariを開く操作が成功し、実機画像7枚を取得した。Web版からの移行案内・リンクを削除した後も設定画面の履歴操作を再確認した。旧版のシミュレーターを複製し、履歴・試験日・バックアップの自動移行を確認。旧版自動移行の実機確認は未実施。2026-12-03に通常のReleaseビルドのシミュレーター表示と、テスト用設定を有効にしたReleaseのXCUITest 8件を確認。最新ソースの本番ID Release Archiveは開発用証明書で署名できたが、App Store用IPAの書き出しはAppleの `PLA Update available` と配布用プロファイル未取得で停止。TestFlightは未実施。
- 2026-12-04、iPhone 17実機でQA用Release構成（テスト時のみ `ENABLE_TESTABILITY=YES`）のSwift単体9件・XCUITest 8件が全件通過。コード問題の次問、複数選択、最終スコア、保存復習、履歴JSONの共有・読み込み画面、Microsoft LearnからSafariへの遷移を確認。通常のRelease設定でも署名付きビルド・インストール・起動が成功。実機画像7枚を取得した。過去のDebug実機テストでは通信遮断下の演習と履歴JSONの保存・読み込み・復元が成功。旧版のシミュレーターを複製し、履歴・試験日・バックアップの自動移行を確認したが、旧版自動移行の実機確認は未実施。
- 2026-12-04にApple Developer Program License Agreementへの同意日をアカウント画面で確認。Apple Distribution証明書とApp Store用プロファイルを作成し、本番Bundle Identifier `com.minetoshi.dp700dojo`、バージョン1.0 (1) のIPAを書き出した。IPA内は220問（ID重複なし）で、Webアセットは含まない。SHA-256は `76d19932bcae408798b354b51ca1ea462985a2104efa48dcba7dcc8fbba3e509`。このIPAは権利未確認の問題を含むため、提出しない。TestFlight・最終審査提出は未実施。
- App Store Connectで更新版の有料アプリ契約、税務フォーム、銀行口座がいずれも有効と確認。Apple ID `6842979712`、SKU `dp700-dojo-ios-2026` の非公開アプリ登録を作成した。名前・サブタイトル・教育カテゴリ・年齢制限4+、バージョン1.0のサポートURL・キーワード・著作権表示・アカウント不要・審査後の手動リリースを保存。プライバシーURLと「データの収集なし」は下書き保存済みで、公開確認の法的同意が必要な最終操作は未実施。価格・ビルドアップロード・TestFlight・審査提出も未実施。
- 販売者から220問のうち販売権を確認できない問題があるが、該当IDは分からないとの回答を受けた。現行220問すべてを販売用として扱わず、独自原稿への差し替えと全件の正答・根拠・権利確認が公開前の必須条件。現行IPAをアップロードしない。
- 新しい問題ごとに非公開側の `approvals.json` へ本文ハッシュ、独自作成の根拠、Microsoft Learnとの正答照合結果、確認者、日付を記録し、`npm run release:check` が通過してから本番Archiveを作り直す。現行220問の承認は0件で、この検査は失敗する。記録の自己申告だけで権利を証明できるわけではない。
- 2026-12-05から新しい原稿と承認台帳は非公開の [dp700-dojo-commercial-content](https://github.com/minetoshi/dp700-dojo-commercial-content) で管理する。独自原稿は作成中で、販売に必要な220問は未完成。本番Archiveのスクリプトは外部原稿と承認台帳を要求し、公開済みのID・設問文を拒否する。生成される `questions.json` はGit管理外。Xcodeの本番ID Releaseビルドにも同じ検査を加えた。現行のQA用220問で作ったIPAは提出不可であり、次の本番Archiveは独自原稿の完成後に作る。

## Web版の扱い

Web版の終了は [WEB_RETIREMENT.md](WEB_RETIREMENT.md) の順序で進める。公開GitHubリポジトリとGitHub Pagesには問題文・答えが既に存在し、`noindex` やPagesの終了はアクセス制限にならない。既に公開された220問はGit履歴と既存クローンから消せない。新規の販売専用問題は非公開リポジトリで管理し、公開CIやPagesへ出さない。

参照：[Microsoft Learn利用規約](https://learn.microsoft.com/en-us/legal/termsofuse)、[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)。
