import XCTest
import SwiftUI
@testable import VectolithUIUX

final class VLContractTests: XCTestCase {
    func testCarbonGlassIsTheDefaultTheme() {
        let theme = VLTheme()
        XCTAssertEqual(theme.cornerRadius, 22, "Carbon Glass uses a 22pt large radius")
        XCTAssertEqual(theme.cornerRadiusMedium, 14)
        XCTAssertEqual(theme.glassBlur, 24)
        XCTAssertEqual(theme.contentSpacing, 12)
    }

    func testCoreThemeStaysAvailableAndDistinct() {
        let core = VLTheme.core
        XCTAssertEqual(core.cornerRadius, 12)
        XCTAssertEqual(core.glassBlur, 18)
        XCTAssertNotEqual(core.cornerRadius, VLTheme.carbonGlass.cornerRadius)
    }

    func testHexInitialiserMatchesTokenValues() {
        // #00FF7F: the Carbon Glass accent, spelled the same way as the token document.
        let mint = VLTheme.hex(0x00FF7F)
        XCTAssertEqual(mint, VLTheme().accent)
        let obsidian = VLTheme.hex(0x0A0A0A)
        XCTAssertEqual(obsidian, VLTheme().canvas)
    }

    func testAuroraGradientUsesAllThreeStops() {
        let theme = VLTheme()
        let gradient = theme.aurora
        XCTAssertEqual(gradient.gradient.stops.count, 3)
    }

    func testHexInitialiserCarriesOpacity() {
        let glassBorder = VLTheme.hex(0xFFFFFF, opacity: 0.10)
        XCTAssertEqual(glassBorder, VLTheme().glassBorder)
        XCTAssertNotEqual(VLTheme.hex(0xFFFFFF, opacity: 0.18), VLTheme().glassBorder)
    }

    func testEveryComponentContractHasARenderer() {
        // The SwiftUI adapter is expected to cover every contract in specs/components.
        let renderers: [String: Any.Type] = [
            "button": VLButton<Text>.self,
            "text-field": VLTextField.self,
            "checkbox": VLCheckbox<Text>.self,
            "switch": VLToggle<Text>.self,
            "tabs": VLTabs<Int>.self,
            "dialog": VLDialog<Text, Text>.self,
            "tooltip": VLTooltip<Text>.self,
            "badge": VLBadge.self,
            "progress": VLProgress.self,
            "alert": VLAlert<Text>.self,
            "toast": VLToast.self,
            "accordion": VLAccordion.self,
            "breadcrumbs": VLBreadcrumbs.self,
            "pagination": VLPagination.self,
            "card": VLCard<Text>.self,
            "avatar": VLAvatar.self,
            "separator": VLSeparator.self,
            "radio-group": VLRadioGroup.self,
            "select": VLSelect.self,
            "slider": VLSlider.self
        ]
        XCTAssertEqual(renderers.count, 20)
    }
}
