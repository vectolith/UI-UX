import SwiftUI

/// Loading placeholder row: outlined glass card with a square block and two bars.
public struct VLSkeleton: View {
    private let rows: Int
    @State private var pulse = false

    public init(rows: Int = 3) {
        self.rows = rows
    }

    public var body: some View {
        VStack(spacing: 8) {
            ForEach(0..<rows, id: \.self) { _ in
                HStack(spacing: 10) {
                    RoundedRectangle(cornerRadius: 8).fill(VLColor.line).frame(width: 34, height: 34)
                    VStack(alignment: .leading, spacing: 6) {
                        Capsule().fill(VLColor.line).frame(width: 110, height: 8)
                        Capsule().fill(VLColor.line).frame(width: 64, height: 8)
                    }
                    Spacer()
                }
                .padding(8)
                .background(.thinMaterial.opacity(pulse ? 1 : 0.7), in: RoundedRectangle(cornerRadius: VLRadius.large, style: .continuous))
                .overlay { RoundedRectangle(cornerRadius: VLRadius.large, style: .continuous).strokeBorder(VLColor.line, lineWidth: 1) }
            }
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 0.9).repeatForever(autoreverses: true)) { pulse = true }
        }
        .accessibilityLabel("Loading")
    }
}
