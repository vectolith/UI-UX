import SwiftUI

/// Pixel-mosaic avatar: a circle holding a blocky letter built from 5x5 cells.
public struct VLAvatar: View {
    private let initial: String
    private let size: CGFloat

    public init(initial: String, size: CGFloat = 32) {
        self.initial = initial
        self.size = size
    }

    public var body: some View {
        let letter = String(initial.prefix(1)).uppercased()
        let code = Int(letter.unicodeScalars.first?.value ?? 65)
        let cell = size * 0.12

        ZStack {
            Circle().fill(VLColor.surface2)
            VStack(spacing: cell * 0.25) {
                ForEach(0..<5, id: \.self) { row in
                    HStack(spacing: cell * 0.25) {
                        ForEach(0..<5, id: \.self) { col in
                            let on = row == 0 || row == 4 || col == 0 || col == 4 || ((code >> ((row * 5 + col) % 7)) & 1) == 1
                            Rectangle()
                                .fill(on ? VLColor.white.opacity(0.9) : Color.clear)
                                .frame(width: cell, height: cell)
                        }
                    }
                }
            }
            Text(letter)
                .font(.system(size: size * 0.42, weight: .bold, design: .monospaced))
                .foregroundStyle(VLColor.white)
        }
        .frame(width: size, height: size)
        .clipShape(Circle())
        .overlay { Circle().strokeBorder(VLColor.line, lineWidth: 1) }
        .accessibilityLabel("Avatar \(letter)")
    }
}
