import SwiftUI

/// Thin determinate progress line with a white fill on a hairline track.
public struct VLProgressLine: View {
    private let value: Double?

    /// value 0...1; nil shows the indeterminate sweep.
    public init(value: Double?) {
        self.value = value
    }

    public var body: some View {
        GeometryReader { proxy in
            ZStack(alignment: .leading) {
                Capsule().fill(VLColor.line)
                if let value {
                    Capsule()
                        .fill(VLColor.white)
                        .frame(width: max(0, min(1, value)) * proxy.size.width)
                        .animation(.easeOut(duration: VLMotion.normal), value: value)
                } else {
                    Capsule().fill(VLColor.white).frame(width: proxy.size.width * 0.3)
                        .offset(x: proxy.size.width * 0.2)
                }
            }
        }
        .frame(height: 3)
    }
}
