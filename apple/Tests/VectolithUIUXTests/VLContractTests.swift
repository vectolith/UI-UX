import XCTest
@testable import VectolithUIUX

final class VLContractTests: XCTestCase {
    func testPaletteIsBlackAndWhite() {
        XCTAssertNotEqual(VLColor.black, VLColor.white)
    }

    func testRadiiMatchSpec() {
        XCTAssertEqual(VLRadius.card, 16)
    }
}
