import SwiftUI

/// Immersive lined loading: a row of vertical lines breathing in sequence.
public struct VLLineLoader: View {
    private let lines: Int
    private let height: CGFloat
    @State private var phase = false

    public init(lines: Int = 5, height: CGFloat = 24) {
        self.lines = lines
        self.height = height
    }

    public var body: some View {
        HStack(alignment: .center, spacing: 4) {
            ForEach(0..<lines, id: \.self) { index in
                Capsule()
                    .fill(VLColor.white)
                    .frame(width: 3, height: height * (phase ? 1 : 0.35))
                    .animation(
                        .easeInOut(duration: VLMotion.normal)
                        .repeatForever(autoreverses: true)
                        .delay(Double(index) * 0.08),
                        value: phase
                    )
            }
        }
        .frame(height: height)
        .onAppear { phase = true }
        .accessibilityLabel("Loading")
    }
}
