import XCTest

final class DojoUITests: XCTestCase {
    func testCaptureAppStoreScreenshots() {
        XCUIDevice.shared.press(.home)
        let app = XCUIApplication()
        app.launch()
        XCTAssertTrue(app.tabBars.buttons["今日"].waitForExistence(timeout: 10))
        capture("01-home")

        app.tabBars.buttons["演習"].tap()
        capture("02-practice")
        let codeMode = app.buttons["mode-code"]
        for _ in 0..<6 where !codeMode.isHittable { app.swipeUp() }
        XCTAssertTrue(codeMode.isHittable)
        codeMode.tap()
        XCTAssertTrue(app.staticTexts["コード"].waitForExistence(timeout: 5))
        capture("03-code-question")
        app.buttons["choice-0"].tap()
        let answer = app.buttons["answerButton"]
        for _ in 0..<5 where !answer.isHittable { app.swipeUp() }
        answer.tap()
        let feedback = app.descendants(matching: .any)["answerFeedback"]
        XCTAssertTrue(feedback.waitForExistence(timeout: 5))
        for _ in 0..<5 where !feedback.isHittable { app.swipeUp() }
        capture("04-answer-feedback")
        app.swipeUp()
        capture("04b-explanation")

        app.terminate()
        app.launch()
        XCTAssertTrue(app.tabBars.buttons["進捗"].waitForExistence(timeout: 5))
        app.tabBars.buttons["進捗"].tap()
        app.buttons["objectiveMapProgressLink"].tap()
        XCTAssertTrue(app.buttons["objective-O04"].waitForExistence(timeout: 5))
        capture("05-objective-map")
        app.buttons["objective-O04"].tap()
        for _ in 0..<2 {
            let prefixes: [String]
            if app.staticTexts["O04-B"].exists {
                prefixes = ["低頻度の開発・テストにはStarter Pool", "起動待ちを抑えたい常時運用にはCustom Pool"]
            } else if app.staticTexts["O04-A"].exists {
                prefixes = ["Apache Airflow jobのDAG"]
            } else {
                prefixes = [app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "常時稼働する実行環境")).firstMatch.exists
                    ? "Custom poolを作成" : "Starter Pool"]
            }
            for prefix in prefixes {
                let choice = app.buttons.matching(NSPredicate(format: "label CONTAINS %@", prefix)).firstMatch
                for _ in 0..<5 where !choice.isHittable { app.swipeUp() }
                XCTAssertTrue(choice.isHittable)
                choice.tap()
            }
            let answer = app.buttons["answerButton"]
            for _ in 0..<5 where !answer.isHittable { app.swipeUp() }
            answer.tap()
            let next = app.buttons["nextButton"]
            for _ in 0..<8 where !next.isHittable { app.swipeUp() }
            next.tap()
        }
        XCTAssertTrue(app.staticTexts["演習結果"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts["100%"].exists)
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "単一選択")).firstMatch.exists)
        capture("06-result")
    }

    private func capture(_ name: String) {
        let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    func testHistoryExportAndImportPicker() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["設定"].tap()
        XCTAssertFalse(app.staticTexts["Web版から引き継ぐ"].exists)
        XCTAssertFalse(app.links["Web版を開く"].exists)

        app.buttons["学習履歴を保存"].tap()
        XCTAssertTrue(app.buttons["JSONファイルを共有"].waitForExistence(timeout: 5))
        app.buttons["学習履歴を読み込む"].tap()
        XCTAssertTrue(app.buttons["キャンセル"].waitForExistence(timeout: 20))
        app.buttons["キャンセル"].tap()
        XCTAssertTrue(app.buttons["学習履歴を読み込む"].exists)
    }

    func testMicrosoftLearnOpensExternalBrowser() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["演習"].tap()
        app.buttons["mode-basic15"].tap()

        let answer = app.buttons["answerButton"]
        XCTAssertTrue(answer.waitForExistence(timeout: 5))
        for index in 0..<5 where !answer.isEnabled {
            let choice = app.buttons["choice-\(index)"]
            if choice.exists { choice.tap() }
        }
        XCTAssertTrue(answer.isEnabled)
        for _ in 0..<6 where !answer.isHittable { app.swipeUp() }
        answer.tap()

        let learn = app.descendants(matching: .any)
            .matching(NSPredicate(format: "label == %@", "Microsoft Learnで仕様を確認"))
            .firstMatch
        for _ in 0..<10 where !learn.isHittable { app.swipeUp() }
        XCTAssertTrue(learn.isHittable)
        learn.tap()
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
        XCTAssertTrue(safari.waitForExistence(timeout: 10))
    }

    func testNativeQuizShowsFeedbackOnlyAfterAnswer() {
        let app = XCUIApplication()
        app.launch()

        app.tabBars.buttons["演習"].tap()
        let start = app.buttons["mode-basic15"]
        XCTAssertTrue(start.waitForExistence(timeout: 10))
        start.tap()

        let feedback = app.descendants(matching: .any)["answerFeedback"]
        XCTAssertFalse(feedback.exists)
        let choice = app.buttons["choice-0"]
        XCTAssertTrue(choice.waitForExistence(timeout: 5))
        choice.tap()
        let answer = app.buttons["answerButton"]
        XCTAssertTrue(answer.isEnabled)
        answer.tap()

        XCTAssertTrue(feedback.waitForExistence(timeout: 5))
        XCTAssertTrue(app.buttons["nextButton"].exists)
        let save = app.buttons["saveQuestionButton"]
        XCTAssertTrue(save.exists)
        for _ in 0..<8 where !save.isHittable { app.swipeUp() }
        XCTAssertTrue(save.isHittable)
        if !save.label.contains("保存済み・解除する") { save.tap() }
        XCTAssertTrue(app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "保存済み・解除する"))
            .firstMatch.waitForExistence(timeout: 5))

        app.buttons["終了"].tap()
        app.buttons["演習を終了"].tap()
        app.terminate()
        app.launch()
        app.tabBars.buttons["演習"].tap()
        for _ in 0..<4 where !app.buttons["mode-saved"].exists { app.swipeUp() }
        XCTAssertTrue(app.buttons["mode-saved"].waitForExistence(timeout: 5))
        app.buttons["mode-saved"].tap()
        XCTAssertTrue(app.buttons["choice-0"].waitForExistence(timeout: 5))
    }

    func testCodeQuestionOpensAndShowsFeedback() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["演習"].tap()
        let codeMode = app.buttons["mode-code"]
        for _ in 0..<6 where !codeMode.isHittable { app.swipeUp() }
        XCTAssertTrue(codeMode.isHittable)
        codeMode.tap()

        XCTAssertTrue(app.staticTexts["コード"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts["コードは左右にスクロールできます。"].exists)
        let answer = app.buttons["answerButton"]
        XCTAssertFalse(answer.isEnabled)
        app.buttons["choice-0"].tap()
        for _ in 0..<5 where !answer.isHittable { app.swipeUp() }
        XCTAssertTrue(answer.isEnabled)
        answer.tap()
        XCTAssertTrue(app.descendants(matching: .any)["answerFeedback"].waitForExistence(timeout: 5))

        let next = app.buttons["nextButton"]
        XCTAssertTrue(next.waitForExistence(timeout: 5))
        for _ in 0..<10 where !next.isHittable { app.swipeUp() }
        XCTAssertTrue(next.isHittable, "コード問題の解説後に次へ進める")
        next.tap()
        XCTAssertTrue(app.staticTexts["2 / 20"].waitForExistence(timeout: 5))
    }

    func testObjectiveMapShowsAllTopics() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["進捗"].tap()
        let link = app.buttons["objectiveMapProgressLink"]
        XCTAssertTrue(link.waitForExistence(timeout: 10))
        link.tap()
        XCTAssertTrue(app.staticTexts["表示中、49 / 49テーマ"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.buttons["objective-O01"].exists)
    }

    func testLongThemeQuestionCanAdvanceAfterFeedback() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["進捗"].tap()
        app.buttons["objectiveMapProgressLink"].tap()
        let theme = app.buttons["objective-O04"]
        XCTAssertTrue(theme.waitForExistence(timeout: 5))
        theme.tap()

        let choice = app.buttons["choice-0"]
        XCTAssertTrue(choice.waitForExistence(timeout: 5))
        choice.tap()
        if app.staticTexts["複数選択"].exists {
            let second = app.buttons["choice-1"]
            for _ in 0..<5 where !second.isHittable { app.swipeUp() }
            second.tap()
        }
        let answer = app.buttons["answerButton"]
        for _ in 0..<5 where !answer.isHittable { app.swipeUp() }
        XCTAssertTrue(answer.isHittable)
        answer.tap()

        let next = app.buttons["nextButton"]
        XCTAssertTrue(next.waitForExistence(timeout: 5))
        for _ in 0..<8 where !next.isHittable { app.swipeUp() }
        XCTAssertTrue(next.isHittable)
        next.tap()
        let nextProgress = app.staticTexts["2 / 2"]
        XCTAssertTrue(nextProgress.waitForExistence(timeout: 5))
        XCTAssertTrue(nextProgress.isHittable, "次の問題では先頭に戻る")
    }

    func testThemeQuizRequiresSelectionsAndShowsFinalScore() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["進捗"].tap()
        app.buttons["objectiveMapProgressLink"].tap()
        app.buttons["objective-O04"].tap()

        for _ in 0..<2 {
            let answer = app.buttons["answerButton"]
            XCTAssertTrue(answer.waitForExistence(timeout: 5))
            XCTAssertFalse(answer.isEnabled, "回答前は送信できない")
            let first = app.buttons["choice-0"]
            for _ in 0..<5 where !first.isHittable { app.swipeUp() }
            XCTAssertTrue(first.isHittable)
            first.tap()
            if app.staticTexts["複数選択"].exists {
                XCTAssertFalse(answer.isEnabled, "複数選択の途中では送信できない")
                let second = app.buttons["choice-1"]
                for _ in 0..<5 where !second.isHittable { app.swipeUp() }
                second.tap()
            }
            for _ in 0..<5 where !answer.isHittable { app.swipeUp() }
            XCTAssertTrue(answer.isEnabled)
            answer.tap()
            XCTAssertTrue(app.descendants(matching: .any)["answerFeedback"].waitForExistence(timeout: 5))
            let next = app.buttons["nextButton"]
            for _ in 0..<8 where !next.isHittable { app.swipeUp() }
            XCTAssertTrue(next.isHittable)
            next.tap()
        }

        XCTAssertTrue(app.staticTexts["演習結果"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "/ 2 問正解")).firstMatch.exists)
        let home = app.buttons["ホームへ戻る"]
        for _ in 0..<5 where !home.isHittable { app.swipeUp() }
        XCTAssertTrue(home.isHittable)
        home.tap()
        XCTAssertTrue(app.tabBars.buttons["今日"].waitForExistence(timeout: 5))
    }

    func testMultiChoiceRequiresTwoSelections() {
        let app = XCUIApplication()
        app.launch()
        app.tabBars.buttons["進捗"].tap()
        app.buttons["objectiveMapProgressLink"].tap()
        app.buttons["objective-O04"].tap()
        let isPublishedFixture = app.staticTexts["O04-A"].exists || app.staticTexts["O04-B"].exists
        if !isPublishedFixture {
            app.buttons["終了"].tap()
            app.buttons["演習を終了"].tap()
            app.tabBars.buttons["進捗"].tap()
            let mapLink = app.buttons["objectiveMapProgressLink"]
            if mapLink.exists { mapLink.tap() }
            let theme = app.buttons["objective-O22"]
            for _ in 0..<20 where !theme.isHittable { app.swipeUp() }
            XCTAssertTrue(theme.isHittable)
            theme.tap()
        }

        var sawMulti = false
        for _ in 0..<2 {
            let answer = app.buttons["answerButton"]
            XCTAssertTrue(answer.waitForExistence(timeout: 5))
            XCTAssertFalse(answer.isEnabled)
            let first = app.buttons["choice-0"]
            for _ in 0..<5 where !first.isHittable { app.swipeUp() }
            first.tap()
            if app.staticTexts["複数選択"].exists {
                sawMulti = true
                XCTAssertFalse(answer.isEnabled, "複数選択は必要数を選ぶまで送信できない")
                let second = app.buttons["choice-1"]
                for _ in 0..<5 where !second.isHittable { app.swipeUp() }
                second.tap()
            }
            for _ in 0..<5 where !answer.isHittable { app.swipeUp() }
            XCTAssertTrue(answer.isEnabled)
            answer.tap()
            XCTAssertTrue(app.descendants(matching: .any)["answerFeedback"].waitForExistence(timeout: 5))
            let next = app.buttons["nextButton"]
            for _ in 0..<8 where !next.isHittable { app.swipeUp() }
            next.tap()
        }
        XCTAssertTrue(sawMulti)
        XCTAssertTrue(app.staticTexts["演習結果"].waitForExistence(timeout: 5))
    }
}
