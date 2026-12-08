// PA復習だけの教材編集。正解インデックス・採点保留状態・学習履歴IDは維持する。
(() => {
  'use strict';
  const revisions = {
    1: ['対話操作を止めたNotebook1のSparkセッションが、一定時間後に終了します。他のNotebookには影響させず、Notebook1の待機可能時間を長くするには、どこを変更しますか。1つ選んでください。',
      ['Notebook1のリソースプロファイルを変更する','ワークスペースのSpark設定でセッションの既定値を変更する','Notebookを起動するPipeline Activityのタイムアウトを変更する','Notebook1のSession readyメニューからセッションのタイムアウトを変更する']],
    2: ['Lookupの出力が0件だった場合だけ、実行履歴に独自のエラーコードとメッセージを残してPipelineを失敗させます。If Conditionでは0件側への分岐を設定済みです。その分岐で必要な操作を2つ選んでください。',
      ['Failアクティビティを配置する','Lookupアクティビティの再試行回数を増やす','Set Variableにエラーコードを格納する','Failアクティビティのコードとメッセージを設定する','If Conditionのfalse側にWaitを配置する']],
    3: ['Deltaテーブルへの少量の追記が毎分あり、小さなファイルが増え続けています。定期的な手動保守ジョブを追加せず、今後の書き込み時にファイルの大きさを整えたい場合、どの組み合わせを設定しますか。1つ選んでください。',
      ['V-OrderとZ-Order','定期的なOPTIMIZEとVACUUM','VACUUMと保持期間の短縮','Optimize WriteとAuto Compaction']],
    4: ['Warehouseの表にアプリから少量ずつINSERTしており、ファイルの断片化と読み取り遅延が起きています。取り込み方法と列設計の見直しとして適切な2つを選んでください。',
      ['同じ行数を維持したままINSERTの同時実行数を増やす','小さなINSERTをまとめてバッチ処理する','文字列列を余裕のあるVARCHAR(MAX)へ統一する','値域と長さを満たす適切な小さいデータ型を選ぶ']],
    5: ['子PipelineのForEachは配列をItemsに要求します。親から渡されたTableListは `[["Sales","Orders"]]` ではなく `["Sales","Orders"]` というJSONテキストです。子のItems式で、要素を2件として反復するにはどうしますか。1つ選んでください。',
      ['split(TableList, ",")で区切る','json(TableList)でJSONテキストを配列に変換する','createArray(TableList)で引数を包む','string(TableList)で文字列に変換する']],
    6: ['複数のFabric PipelineでLakehouseへの取り込みを実行しています。ワークスペースをまたぐ失敗した実行を探し、個々の実行履歴を開く場合、どの画面を使いますか。1つ選んでください。',
      ['Monitoring hub','Capacity Metricsアプリ','Real-Time hub','Spark History Server']],
    7: ['Fabric Sparkの対応Runtimeで、既存のSpark SQLバッチの結合と集計がCPU負荷の中心です。AQEは有効で、実行コードとノード数を維持したまま、対応演算の実行エンジンを切り替えて改善するにはどの機能を有効にしますか。1つ選んでください。',
      ['Adaptive Query Execution','Executor Dynamic Allocation','High Concurrency Mode','Native Execution Engine']],
    8: ['LakehouseのDeltaテーブルでは小ファイルが増え、Direct Lakeからの広範囲の読み取りが遅くなっています。既存ファイルの物理配置を改善する操作を2つ選んでください。',
      ['V-Orderを適用する','特定キーの選択的なフィルター向けにZ-Orderを適用する','VACUUMで参照されなくなった古いファイルを削除する','OPTIMIZEで小ファイルを統合する']],
    9: ['Spark Notebookでの変換が断続的に遅くなります。どのステージやタスクで処理時間と失敗が増えたかを調べるとき、最も直接的な情報源はどれですか。1つ選んでください。',
      ['Monitoring hubの実行一覧','Spark UIのステージ・タスク指標と実行ログ','Capacity Metricsの容量全体の使用率','Dataflow Gen2の更新履歴'],
      'Spark UIのステージ・タスク指標と実行ログから遅い処理を特定する。Monitoring hubの実行一覧は入口として有用だが、タスクごとの内訳を直接示すものではない。'],
    10: ['Fabricの複数Pipelineで時々失敗が起きます。開始時刻と実行状態を使って該当の実行を絞り込み、実行詳細へ進むにはどの画面を使いますか。1つ選んでください。',
      ['ワークスペース設定の監査ログ','Real-Time hubのストリーム一覧','Capacity Metricsアプリのアイテム別消費量','Monitoring hubの実行一覧']],
    11: ['オンプレミスデータゲートウェイ経由のDataflow Gen2更新が、一定時間経過した後に失敗します。現時点ではエラーコードと認証方式が不明です。原因調査の最初の候補として挙げられるものはどれですか。1つ選んでください。',
      ['容量のスロットリング履歴','接続の認証方式と資格情報の有効期限','更新実行の診断ログと失敗時刻','データゲートウェイのバージョン'],
      '認証方式、実行ログ、ゲートウェイ構成などを調べる必要がある。現状の条件では特定の一つを最初に確認すべきと決められないため判定保留。'],
    12: ['親PipelineのtablesはArray型で、子PipelineのForEachで文字列として扱われます。Execute Pipelineで渡す式と子側の型設定がまだ示されていません。親側の修正候補を1つ選んでください。',
      ['親のArrayパラメーターを式として子のArrayパラメーターへ直接渡す','親の値にstring()を適用して渡す','親の値をcreateArray()で包んで渡す','子側でjson()を使い文字列を配列に戻す'],
      '既に配列の値をcreateArray()で包むと入れ子配列になり得る。親子の実際の式と型を確認できず、AとCを一意に判定できないため判定保留。'],
    13: ['IoTイベントをFabric LakehouseのDeltaテーブルへ継続的に取り込みます。変換の複雑さやコード利用の要否は未指定です。適切な処理方式を1つ選んでください。',
      ['EventstreamからLakehouse宛先へ送信する','Dataflow Gen2で定期的に更新する','Copy jobで増分コピーを実行する','Spark Structured Streamingで処理する'],
      'EventstreamからLakehouseへの取り込みとSpark Structured Streamingの両方が要件を満たし得る。処理方式を選ぶ追加条件がないため判定保留。'],
    14: ['Azure Blob Storageの同じコンテナーに複数のCSVファイルがあります。Fabric WarehouseへSQL文で一括ロードし、ファイル名のパターンで対象を指定したい場合、どの方法を選びますか。1つ選んでください。',
      ['PipelineのCopyでいったんLakehouseへ取り込み、そこからWarehouseへ移す','OPENROWSETで外部CSVを参照する','COPY INTOのFROMにワイルドカード付きパスを指定する','Warehouseへ外部テーブルを作成してからSELECTする']],
    15: ['頻繁に更新されるDeltaテーブルを、Direct Lakeで繰り返し読み取ります。小ファイルの統合、読み取り向けの配置、保持期間を過ぎた不要ファイルの削除に対応する定期保守を3つ選んでください。',
      ['V-Orderを適用する','Sparkのシャッフルパーティション数を変更する','OPTIMIZEを実行する','Deltaテーブルの保持期間プロパティを変更する','保持要件を満たした古いファイルにVACUUMを実行する']],
    16: ['Azure Stream Analytics互換のSQLでInputをTollIdごとに集計します。EntryTimeをイベント時刻に使い、1分の固定窓と、1分ずつ進む15・30・60分の重なりのある窓を同時に集計します。System.Window().Idに各窓の識別子を出すため、コードの空欄①に入れる式を1つ選んでください。',
      null],
    17: ['EventhouseのKQLデータベースで、取り込んだ元テーブルから更新ポリシーによって別テーブルへ行を加工して格納します。その変換関数に使う言語はどれですか。1つ選んでください。',
      ['Dataflow Gen2のPower Query M','KQL','PySpark Notebook','WarehouseのT-SQL']],
    18: ['外部クラウドストレージにあるファイルを、LakehouseのFiles領域から参照したいと考えています。外部側のデータを移動・複製せず、OneLakeのパスで利用するにはどうしますか。1つ選んでください。',
      ['外部ストレージを指すOneLakeショートカットを作る','CopyアクティビティでFiles領域へ取り込む','ミラーリングで外部データを同期する','Notebookで読み取ってLakehouseへ書き出す']],
    19: ['Event Hubs由来のデータに既存のPython変換関数を継続適用し、チェックポイントを使ってLakehouseのDeltaテーブルに書き込みます。Fabric内の処理方式として適切なのはどれですか。1つ選んでください。',
      ['PipelineのCopyアクティビティ','Eventstreamの画面上の変換','Dataflow Gen2の更新','Spark Structured StreamingのDelta出力']],
    20: ['Sparkによる継続処理でイベントをLakehouseへ書き込む前に、NULLの行を除外して計算列を付けます。同じストリーミングジョブ内で必要な操作を3つ選んでください。',
      ['Spark SQL式で計算列を作る','重要列がNULLの行をフィルターする','Eventstreamのルーティングで宛先を選択する','DeltaテーブルにVACUUMを実行する','Structured Streamingでストリームを読み取る']],
    21: ['温度・湿度イベントをKusto系の言語でほぼリアルタイムに調べます。Fabricのアイテムを使うという条件は示されていません。保存・照会先として最も適切なものを1つ選んでください。',
      ['SparkのDeltaテーブル','Fabric Eventhouse内のKQLデータベース','Azure Data Explorerのデータベース','Azure Stream Analyticsの出力'],
      'BとCはいずれもKusto系の保存・照会先になり得る。Fabric内かAzure Data Explorerかを指定する条件がないため判定保留。'],
    22: ['複数地域の売上データをLakehouseへ増分で取り込み、品質を整えます。実行環境や変換方式の制約は示されていません。設計として妥当な2つを選んでください。',
      ['Bronze/Silver/Goldで段階を分離する','品質確認前の行を分析用Goldテーブルへ直接追加する','Data Factory Pipelineで取り込みと変換をオーケストレーションする','Dataflow Gen2でデータをクレンジングする'],
      'A、C、Dはいずれも設計の一部として妥当。選択数を2つに絞る追加条件がないため判定保留。'],
    23: ['LakehouseのFiles領域にはCSVが定期追加されます。ファイルの最終更新時刻などを使って新規分を取り込み、画面上で取り込み手順を構成してSalesテーブルへロードしたい場合、どの仕組みを選びますか。1つ選んでください。',
      ['Notebookでファイル一覧を走査して書き込む','Data Factory Pipelineで増分コピーを構成する','WarehouseのストアドプロシージャからFilesを直接読み込む','DatabricksのAuto LoaderをFabricのPipeline Activityとして使う']],
    24: ['Lakehouseの大容量Deltaデータに対し、PySparkで特徴量加工を試行錯誤し、その場で結果を表示したい場合、どのFabricアイテムを使いますか。1つ選んでください。',
      ['Notebook','Spark Job Definition','Dataflow Gen2','SQL analytics endpoint']],
    25: ['Event Hubsから届くJSONイベントの列を選び直して名称を変更し、加工後の結果をEventhouseのKQLテーブルへ送ります。取り込み前に画面上で変換を構成するにはどれを使いますか。1つ選んでください。',
      ['Eventstreamの処理エディター','KQL更新ポリシーによる取込み後のテーブル間変換','Activatorによるイベント条件の監視','Real-Time hubでのストリーム検索']],
    26: ['Pythonによるストリーミング処理をSpark Job Definitionとして実行し、IoTイベントをDeltaテーブルへ継続的に書き込みます。障害後に処理位置を復元できる構成として必要な3つを選んでください。',
      ['Structured StreamingのPythonジョブを定義する','ストリームのチェックポイント保存先を指定する','イベントをJSONファイルに変換してから手動アップロードする','定時実行のCopy jobへ置き換える','Deltaテーブルを出力先に指定する']],
    27: ['対応するソースデータベースからFabric Warehouseへ追加・更新・削除を反映します。更新の中間履歴と変更時の列値も必要で、アプリケーションへのトリガー追加や毎回の全表比較は避けます。どの変更取得方式を利用しますか。1つ選んでください。',
      ['SQL Change Trackingで変更キーとバージョンを取得する','System-versioned Temporal Tableの現在行を定期取得する','更新日時の列を増分抽出条件に使う','変更データキャプチャ（CDC）を使う']],
    28: ['日々数TBを取り込み、Fact/DimensionをT-SQLで管理します。多人数の同時分析クエリとストアドプロシージャも必要です。Fabricの保存先として適切なものを1つ選んでください。',
      ['Fabric Warehouse','EventhouseのKQLデータベース','LakehouseのSQL analytics endpoint','Fabric SQL Database']],
    29: ['IoTイベントの継続処理で、ウィンドウ集計と任意の変換を行います。既存のSparkコードを再利用する必要があるかは示されていません。候補を1つ選んでください。',
      ['Data Factory Pipelineでイベントを順序制御する','Eventstreamでイベントを取り込み変換する','Azure Stream Analyticsでウィンドウ処理する','Spark Structured Streamingで処理する'],
      'B、C、Dは構成次第で連続ストリームの変換候補となる。実装言語、Fabric内での完結、宛先などの制約がないため判定保留。'],
    30: ['Event Hubsから届くイベントの不要なフィールドを除き、計算フィールドを追加してからEventhouseのKQLテーブルへ送ります。コードを書かずに取り込み前の変換を画面で設定するFabricアイテムはどれですか。1つ選んでください。',
      ['PipelineのCopyアクティビティ','Copy job','Eventstream','取込み後のKQL更新ポリシー']],
    31: ['Sparkバッチの繁閑差が大きく、ピーク時はStarter Poolの計算資源では足りません。プールのノードと実行中ジョブのExecutorを、それぞれ負荷に応じて調整する構成を2つ選んでください。',
      ['AutoScaleを設定したCustom Spark Pool','Starter Poolの起動時間を短縮する設定','ExecutorのDynamic Allocation','NotebookのHigh Concurrency Mode','Sparkのシャッフルパーティション数の調整']],
    32: ['Git連携したFabric Notebookで、直近の変更が実行結果を壊しました。Git上で確認済みの以前の状態を再びワークスペースに反映する場合、どの操作が適切ですか。1つ選んでください。',
      ['NotebookエディターのUndoでGit履歴も戻す','Deployment Pipelineで本番からテストへ配備する','Notebookを新しいアイテムIDで複製する','Gitで変更を戻してからワークスペースと同期する']],
    33: ['開発・テスト・本番を別ワークスペースで管理しています。テスト済みのNotebookだけを本番へ反映し、同じステージにある他のアイテムは配備対象に含めたくありません。どの機能を利用しますか。1つ選んでください。',
      ['テストと本番を同じワークスペースに割り当てる','Deployment Rulesで接続先を切り替える','ステージ全体をデプロイする','Selective Deploymentで対象アイテムを選ぶ']],
    34: ['FabricのCustom Spark Poolで、同時に走るジョブの数に応じてプールのノード数を指定した範囲内で増減させます。どの設定を利用しますか。1つ選んでください。',
      ['PoolのAutoscale','ExecutorのDynamic Allocation','High Concurrency Mode','Starter Poolの事前起動']],
    35: ['ADLS Gen2から取得したCSVをLakehouseに読み込む処理を、PySparkコードを書き換えながらその場で試し、同僚と編集したい場合、どのFabricアイテムを利用しますか。1つ選んでください。',
      ['Data Pipeline','Dataflow Gen2','Notebook','Spark Job Definition']],
    36: ['Pipeline内でAzure Blob StorageのCSVをLakehouseのFiles領域へ取り込みます。Sparkでの変換やSQLの実行は不要です。どのアクティビティを追加しますか。1つ選んでください。',
      ['Notebook','Copy Data','Script','Dataflow Gen2']],
    37: ['同じPipeline定義を異なる地域のデータに適用し、実行ごとにソースのパスと対象テーブルを切り替えます。定義を複製せずに実現する設定を2つ選んでください。',
      ['地域別にPipelineを複製する','Pipeline Parametersで実行時の値を受け取る','Dynamic Expressionsでパスやテーブル名を構成する','Scheduleトリガーに地域別の実行時刻を設定する','実行前にソースのファイル名を手作業で変更する']],
    38: ['VS CodeにFabric Warehouseへの接続プロファイルがあります。Warehouseの現在のスキーマからローカルのSQL Database Projectを生成し、作成時にはWarehouseを変更しません。次に行う操作を1つ選んでください。',
      ['Warehouse接続からNew Queryを開いてスキーマを表示する','Database ProjectsペインのCreate Project From Databaseで接続先を選ぶ','空のSQL Database Projectを新規作成する','WarehouseをDeployment Pipelineの別ステージに配置する']],
    39: ['Fabricで複数部門をDomainとして管理しています。部門管理者に、委任可能なテナント設定の管理を割り当てる場合、何を構成しますか。1つ選んでください。',
      ['部門別ワークスペースのメンバー権限','Domainの感度ラベルの既定値','全ワークスペースに共通のSpark設定','Domainへのテナント設定の委任']],
    40: ['Deployment PipelineのDevelopmentには2つのアイテムがあり、Testには新しく作成した空のWorkspace2を割り当てました。まだ配備は実行していません。この直後のWorkspace2の状態はどうなりますか。1つ選んでください。',
      ['DevelopmentのアイテムがTestにコピーされる','Developmentの2アイテムについて配備前の対応レコードが作られる','DevelopmentのWorkspace名がTestの名前に変わる','Workspace2にアイテムはない']],
    41: ['Custom Spark Poolのジョブ数が時間帯で大きく変わり、ピーク時には待機が起きています。設定した上限までプールの計算ノードを追加し、閑散時には減らすにはどれを設定しますか。1つ選んでください。',
      ['PoolのAutoscaleと最大ノード数','ExecutorのDynamic Allocationと最大Executor数','High Concurrency Modeの最大セッション数','AQEのシャッフルパーティション数']],
    42: ['異なるデータセットに同じPipelineを使います。実行時に受け取った地域コードをファイルパスに組み込むため、必要な2つを選んでください。',
      ['地域コードごとにPipelineを複製する','地域コードをPipeline Parameterとして定義する','ファイルパスを固定のDataset値として保存する','String InterpolationでParameterをパス文字列に埋め込む']],
    43: ['Fabric SQL Databaseの給与列に動的データマスクを設定済みです。一般の閲覧者には伏せた値を返し、承認された利用者には同じSELECTで元の値を表示するには、追加でどの権限を与えますか。1つ選んでください。',
      ['VIEW DEFINITION','SELECT','UNMASK','ALTER']],
    44: ['Fabric Pipelineを毎日同じ時刻に自動で開始します。外部イベントの発生やファイル作成は条件にしません。どのスケジュール方式を使いますか。1つ選んでください。',
      ['Custom Event','Schedule','Storage Event','Tumbling Window']],
    45: ['Fabric SQL Databaseの2列に動的データマスクを設定します。権限のない利用者にはカード番号の末尾4桁を残し、メールアドレスは専用のメール形式のマスクで表示します。設定する2つの関数を選んでください。',
      ['CreditCardNumberにdefault()を適用する','Emailにpartial()で末尾4文字を残す','CreditCardNumberにpartial()を適用する','Emailにemail()を適用する']],
    46: ['Deployment PipelineのTestステージで検証した複数アイテムのうち、1つのNotebookだけをProductionへ配備します。依存アイテムはProductionに存在します。どの操作を行いますか。1つ選んでください。',
      ['ステージ全体を配備してから不要なアイテムを戻す','Deployment Ruleを本番用に変更する','配備しないアイテムをTestから削除する','Selective DeploymentでNotebookを選択する']],
    47: ['Fabric Sparkプールのノード数は十分ですが、1つのジョブに割り当てるExecutorの数を処理量に応じて指定範囲で変えたいと考えています。どの設定を使いますか。1つ選んでください。',
      ['ExecutorのDynamic Allocation','Custom PoolのAutoscale','Adaptive Query Execution','High Concurrency Mode']],
    48: ['VS CodeでFabric Warehouseの既存スキーマを接続先から抽出し、ビルド可能なSQL Database Projectを作成します。DACファイルを中間生成しない場合、どの手順が適切ですか。1つ選んでください。',
      ['空のProjectを作成して接続先を登録する','旧形式のProjectにDACを読み込む','Create Project From DatabaseでWarehouseの接続を選びSDK-styleで作る','SDK-styleの空Projectを作りWarehouseへ直ちにPublishする']],
    49: ['1つのFabric Pipelineから複数ソースと複数テーブルを扱います。実行ごとの入力値でソースと保存先を切り替え、同じ処理の複製を減らす構成はどれですか。1つ選んでください。',
      ['ソースごとにPipelineを複製し固定接続にする','Pipeline ParametersとDynamic Expressionsで入出力を指定する','Notebookのコードに接続先とテーブル名を直接記述する','各実行前に手作業でDatasetを編集する']],
    50: ['Fabric SQL Databaseのカード番号列に動的データマスクを設定します。利用者には末尾4桁を表示し、それより前の桁を指定した固定文字で伏せる式はどれですか。1つ選んでください。',
      ['partial(4,"XXXX-XXXX-XXXX-",0)','partial(0,"XXXX-XXXX-XXXX-",0)','partial(0,"XXXX-XXXX-XXXX-",4)','partial(4,"XXXX-XXXX-XXXX-",4)']]
  };
  const bank = window.DP700_PA_20261114 || [];
  for (const [key, [question, choices, explanation]] of Object.entries(revisions)) {
    const number = Number(key);
    const q = bank.find(item => item.id === `PA-20261114-${String(number).padStart(2, '0')}`);
    if (!q) throw new Error(`Missing PA review question ${number}`);
    q.question = question;
    if (choices) {
      if (choices.length !== q.choices.length) throw new Error(`Choice count changed for ${q.id}`);
      q.choices = choices;
      delete q.choiceNotes;
    }
    if (explanation) q.explanation = explanation;
    if (number === 1) q.explanation = 'Notebook1のSession readyメニューでセッションの待機時間を変更する。ワークスペースの既定値は他のNotebookにも影響し、Pipeline Activityのタイムアウトは対話中のSparkセッションの待機時間とは異なる。';
    if (number === 17) q.explanation = 'EventhouseのKQL更新ポリシーはKQLの変換関数を使い、元テーブルへ取り込まれたデータを別テーブルに反映する。Power Query M、PySpark、Warehouse T-SQLの関数をそのまま更新ポリシーへ指定するものではない。';
    if (number === 27) q.explanation = 'CDCはINSERT、UPDATE、DELETEの変更行と操作情報を追跡できる。Change Trackingは変更キーとバージョンの確認向けで、中間の列値を保持しない。現在行の定期取得や更新時刻による抽出では削除と中間変更を直接追跡できない。';
    if (number === 34) q.explanation = 'PoolのAutoscaleはプールのノード数を指定範囲で増減する。Dynamic Allocationはジョブ内のExecutor数を調整する別設定。';
    if (number === 36) q.explanation = 'Copy Dataアクティビティは対応するソースから宛先へデータを移す。NotebookはSpark処理、ScriptはSQL実行、Dataflow Gen2はデータ変換のフローに使う。';
    if (number === 38) q.explanation = 'Database ProjectsペインのCreate Project From Databaseから既存のWarehouse接続を選ぶとスキーマを抽出できる。New Queryはクエリ編集、空のProject作成では既存スキーマを取り込まない。抽出時に元のWarehouseは変更しない。';
    if (number === 45) q.explanation = 'カード番号ではpartial()で残す桁を指定し、メールアドレスはemail()を使う。default()はカード末尾4桁を保たず、メール列へpartial()で末尾4文字を残してもメール専用のマスクとは表示が異なる。';
    if (number === 50) q.explanation = 'partial(prefix, padding, suffix)の第1引数は先頭を残す文字数、第3引数は末尾を残す文字数。先頭0文字・末尾4文字を残すCが条件に合う。';
    if (number === 9) q.source = 'https://learn.microsoft.com/en-us/fabric/data-engineering/spark-monitoring-best-practices';
    if (number === 14) q.source = 'https://learn.microsoft.com/en-us/sql/t-sql/statements/copy-into-transact-sql?view=fabric';
    if (number === 27) q.source = 'https://learn.microsoft.com/en-us/fabric/data-factory/cdc-copy-job';
    if ([43, 45, 50].includes(number)) q.source = 'https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking?view=sql-server-ver17';
    q.qualityRevision = '2026-12-09';
  }
  if (bank.length !== 50) throw new Error(`PA review bank has ${bank.length} questions`);
})();
