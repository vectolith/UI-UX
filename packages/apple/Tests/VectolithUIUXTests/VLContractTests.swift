import XCTest
@testable import VectolithUIUX

final class VLContractTests: XCTestCase {
    func testButtonVariantsCoverSharedContract() {
        XCTAssertEqual(Set(VLButtonVariant.allCases.map(\.rawValue)), ["primary", "secondary", "tertiary", "destructive"])
    }

    func testCardMaterialsCoverSharedContract() {
        XCTAssertEqual(Set(VLCardMaterial.allCases.map(\.rawValue)), ["solid", "elevated", "glass"])
    }

    func testDialogSizeCasesAreDefined() {
        _ = VLDialogSize.small
        _ = VLDialogSize.medium
        _ = VLDialogSize.large
        _ = VLDialogSize.fullscreen
    }

    func testChoiceAndSliderTypesAreAvailable() {
        let choice = VLChoiceOption(id: "a", title: "A", value: "a")
        XCTAssertEqual(choice.value, "a")
    }

    func testThemeDefaultsAreUsable() {
        let theme = VLTheme()
        XCTAssertEqual(theme.cornerRadius, 12)
        XCTAssertEqual(theme.contentSpacing, 12)
    }
}
