# PA復習50問 選択肢と問題文の改稿（2026-12-09）

対象はWeb版の `PA復習50問（2026/11/14）` のみ。ID `PA-20261114-01` から `50` の問題文を全件改稿し、49問の選択肢を変更した。Q16はコードと式の比較が既に近接していたため、選択肢を維持して問題文のみ修正した。既存ID、選択数、正解インデックス、採点・復習履歴への対応は維持している。

## 改稿の観点

- Q01–10：設定場所・監視情報・書き込みと読取最適化の区別。極端な断定や、問題文からの単純な語句一致を削除。
- Q11–13：条件不足を問題文と解説で明示し、判定保留を継続。
- Q14–20：COPY、Delta保守、ストリーム処理、KQL更新ポリシーの選択肢を近い機能へ変更。Q16のコード空欄を維持。
- Q21–22、Q29：複数の方式が条件を満たすことを明示し、判定保留を継続。
- Q23–30：増分ファイル取込み、PySpark、Eventstream、CDC、Warehouseの用途を具体的なケースで問う。
- Q31–41：プールのAutoscaleとExecutorのDynamic Allocation、Git同期、Selective Deployment、プロジェクト抽出を区別。
- Q42–50：パラメーター化、動的マスキング、実行スケジュール、`partial(prefix,padding,suffix)` の引数を具体化。

判定保留はQ11、Q12、Q13、Q21、Q22、Q29の6問。公式Practice Assessmentの個別解答を確認したことは意味しない。その他の正解も既存の想定解を維持したもので、個別の公式採点結果ではない。

## 主要な仕様根拠

- Delta保守とファイルサイズ：https://learn.microsoft.com/en-us/fabric/data-engineering/spark-monitoring-best-practices
- WarehouseのINSERTバッチ化：https://learn.microsoft.com/en-us/fabric/data-warehouse/guidelines-warehouse-performance
- PipelineのFailと監視：https://learn.microsoft.com/en-us/fabric/data-factory/fail-activity 、https://learn.microsoft.com/en-us/fabric/data-factory/monitoring-hub-pipeline-runs
- WarehouseのCOPY構文：https://learn.microsoft.com/en-us/sql/t-sql/statements/copy-into-transact-sql?view=fabric
- VS CodeのWarehouseプロジェクト：https://learn.microsoft.com/en-us/fabric/data-warehouse/develop-warehouse-project
- Deployment Pipeline：https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/deploy-content
- 動的データマスキング：https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking?view=sql-server-ver17

`node dp700/tests/pa-review.cjs` が他のバンクの不変、全50問の改稿、正解・保留状態の維持、極端な選択肢表現の混入を検査する。
