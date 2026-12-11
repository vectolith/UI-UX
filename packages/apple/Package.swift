// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "VectolithUIUX",
    platforms: [
        .iOS(.v17),
        .macOS(.v14),
        .visionOS(.v1)
    ],
    products: [
        .library(name: "VectolithUIUX", targets: ["VectolithUIUX"])
    ],
    targets: [
        .target(name: "VectolithUIUX"),
        .testTarget(name: "VectolithUIUXTests", dependencies: ["VectolithUIUX"])
    ]
)
