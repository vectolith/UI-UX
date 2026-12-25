import SwiftUI

/// Line loader: a row of dots that brighten in sequence, the leading dot drawn as a short capsule.
public struct VLLineLoader: View {
    private let count: Int
    private let height: CGFloat

    public init(count: Int = 12, height: CGFloat = 8) {
        self.count = count
        self.height = height
    }

    public var body: some View {
        TimelineView(.animation(minimumInterval: 1.0 / 30.0)) { timeline in
            let t = timeline.date.timeIntervalSinceReferenceDate
            HStack(spacing: 4) {
                ForEach(0..<count, id: \.self) { index in
                    let wave = 0.5 + 0.5 * sin(t * 4 - Double(index) * 0.5)
                    Capsule()
                        .fill(VLColor.white.opacity(0.18 + 0.82 * wave))
                        .frame(width: index == 0 ? 12 : 3, height: 3)
                }
            }
            .frame(height: height)
        }
        .accessibilityLabel("Loading")
    }
}
