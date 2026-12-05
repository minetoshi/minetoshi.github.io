# DP-700 問題道場 iPhone版

販売用アプリはSwiftUIで実装しています。問題・採点・復習・進捗・履歴管理はiOS上で動き、Capacitor、WebView、HTML/JavaScriptをアプリに同梱しません。公開CI用ビルドには旧原稿220問が入りますが、販売権を確認できないIDが特定できないため提出しません。販売候補は非公開リポジトリで新規作成した`N-0001`〜`N-0220`の220問です。購入時の買い切りを想定し、広告、アプリ内課金、サブスクリプション、アカウント、分析SDK、通知権限はありません。

「今日」では期限復習、保存した問題、直近の間違い、未着手の順に演習を案内します。回答後には任意の問題を保存でき、後からまとめて復習できます。49テーマの学習状況画面は、基本問題のうち98問を分類して表示します。設計と販売前の条件は [PRODUCT_DESIGN.md](PRODUCT_DESIGN.md) を参照してください。

## ビルドとテスト

Node.js 22以上とXcode 26以上を使用します。通常の `npm run build` は公開Web版の問題から**QA専用**のJSONを生成します。生成物 `ios/App/App/Resources/questions.json` はGit管理から外してあり、公開リポジトリに新しい販売専用原稿を追加しません。XcodeGenがある場合は `npm run ios:project` でプロジェクトを再生成できます。生成済みの `.xcodeproj` もコミットしています。

```sh
cd mobile
npm run build
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug -destination 'platform=iOS Simulator,name=iPhone 17 Pro' CODE_SIGNING_ALLOWED=NO test
```

実機の検証では、既存の `com.minetoshi.dp700dojo` の履歴を触らないよう、`DP700_APP_BUNDLE_ID=com.minetoshi.dp700dojo.qa` を指定して別アプリとしてビルド・テストします。XcodeのAccountsで開発チームにサインインし、接続端末をペアリングした後、端末のUDIDとチームIDを指定します。QAアプリのテストは履歴を初期化するため、本番用IDで `xcodebuild test` を実行しないでください。

```sh
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug \
  -destination 'platform=iOS,id=<iPhoneのUDID>' -allowProvisioningUpdates \
  DEVELOPMENT_TEAM=<チームID> DP700_APP_BUNDLE_ID=com.minetoshi.dp700dojo.qa test
```

`node tests/native.cjs` は220問の内訳、除外ID、出典URL、XcodeターゲットにWebViewやWebアセットが入らないことを検査します。旧Web画面の回帰確認用に `npm run web:fixture` を残していますが、生成物はiOSアプリへ組み込みません。2026-12-04に書き出した旧原稿のIPAは提出しません。新原稿を使った実機QAと本番Archiveを2026-12-05に実行済みです。

本番Archiveは `npm run release:archive` から作成します。`DP700_PRIVATE_BANK_PATH` と `DP700_RELEASE_APPROVAL_PATH` に、この公開リポジトリの外に置いた原稿JSONと問題別承認JSONの絶対パスを渡します。`DP700_ARCHIVE_PATH` と `DEVELOPMENT_TEAM` も必要です。原稿は公開済みID・設問文と重複せず、220問・49テーマである必要があります。全問の本文ハッシュ、独自作成、Microsoft Learnの仕様に照らした正答、確認者・日付を照合してからArchiveを作ります。通常のXcode Releaseビルドにも同じチェックを置いたため、現行のQA問題では本番IDのReleaseビルドは失敗します。QA用Bundle Identifier `com.minetoshi.dp700dojo.qa` のReleaseテストは可能です。新しい独自原稿は非公開リポジトリに220問を保存し、問別承認台帳とともにリリースゲートを通過済みです。

候補296問の原稿は `audit/content-lock.json` で固定しています。設問、選択肢、正答、解説、コード、参照URLなどが変わると監査とビルドが失敗します。変更時は対象IDの内容・正答・根拠・作成経緯を再確認し、対象IDのハッシュだけを更新して差分をレビューしてください。`node scripts/overlap-audit.cjs` は販売用と除外済みの問題を照合します。検査結果は [audit/overlap-report.json](audit/overlap-report.json) に残りますが、独立作成の証明にはなりません。

## 履歴と移行

履歴はApplication Support内のJSONへ保存します。旧Capacitor版と同じBundle Identifierで更新した場合、初回起動時に旧版WebKitのローカルストレージSQLiteから回答履歴、試験日、復元用バックアップを**コピー**します。旧データは削除しません。移行できない場合は画面に知らせます。シミュレーター上の旧版履歴4件、試験日、バックアップの移行を確認済みです。実機での自動移行は未確認です。

アプリの履歴は設定画面からJSONで保存・読み込みできます。読み込み前のアプリ履歴と試験日、保存した問題は自動バックアップされ、復元できます。機種変更やアプリ削除の前に履歴を保存してください。Web版からアプリへ履歴を引き継ぐ導線は設けません。

## Web版の終了

Web版589問と公開URLは、ネイティブ版の実機確認・App Store公開まで維持します。終了方法は [WEB_RETIREMENT.md](WEB_RETIREMENT.md) に記載します。公開リポジトリのGit履歴や既存クローンから問題を消すことはできません。

## 公開前ゲート

候補296問から `C-SQL-09` と定型・重複の75問を除いた220問は、**QA用のみ**です。除外IDと理由は [commercial-exclusions.json](commercial-exclusions.json) に記録しています。Microsoft LearnのURL到達性は正答や著作権の保証ではありません。iPhone 17実機でQAアプリのRelease構成を署名・起動し、単体9件・UI8件が通過しました。通常Release設定の実機インストール・起動も成功し、実機画像7枚を撮影しました。以前のDebug実機テストでは通信遮断下の演習、履歴JSON保存・読み込み・復元も確認済みです。旧版の実機移行は未確認です。Appleの有料アプリ契約と配布署名は完了しました。新原稿220問の実機スクリーンショット7枚は撮影済みです。App Store配布用IPAの書き出し、TestFlight、価格・プライバシーの最終宣言、審査提出が残っています。詳細は [TEST_REPORT.md](TEST_REPORT.md) と [APP_STORE.md](APP_STORE.md)。
