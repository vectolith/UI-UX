import SwiftUI
import CoreImage.CIFilterBuiltins

/// Receive panel: QR block, short address and two glass buttons with share and copy icons.
public struct VLQRPanel: View {
    private let address: String
    private let onShare: (() -> Void)?
    private let onCopy: (() -> Void)?

    public init(address: String, onShare: (() -> Void)? = nil, onCopy: (() -> Void)? = nil) {
        self.address = address
        self.onShare = onShare
        self.onCopy = onCopy
    }

    private var short: String {
        guard address.count > 10 else { return address }
        return String(address.prefix(6)) + "…" + String(address.suffix(4))
    }

    private var qr: UIImage? {
        let filter = CIFilter.qrCodeGenerator()
        filter.message = Data(address.utf8)
        guard let output = filter.outputImage?.transformed(by: CGAffineTransform(scaleX: 8, y: 8)) else { return nil }
        return UIImage(ciImage: output)
    }

    public var body: some View {
        VStack(spacing: 12) {
            ZStack {
                RoundedRectangle(cornerRadius: 12, style: .continuous).fill(VLColor.white)
                if let qr {
                    Image(uiImage: qr).interpolation(.none).resizable().scaledToFit().padding(10)
                        .colorMultiply(VLColor.black)
                }
            }
            .frame(width: 148, height: 148)
            Text(short).font(.system(size: 11, design: .monospaced)).foregroundStyle(VLColor.mute)
            HStack(spacing: 8) {
                pill("Share", symbol: "square.and.arrow.up", action: onShare)
                pill("Copy", symbol: "doc.on.doc", action: onCopy)
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity)
        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: VLRadius.card, style: .continuous))
        .overlay { RoundedRectangle(cornerRadius: VLRadius.card, style: .continuous).strokeBorder(VLColor.line, lineWidth: 1) }
    }

    private func pill(_ title: String, symbol: String, action: (() -> Void)?) -> some View {
        Button { action?() } label: {
            HStack(spacing: 6) {
                Image(systemName: symbol).font(.system(size: 12, weight: .semibold))
                Text(title).font(.system(size: 12, weight: .semibold))
            }
            .foregroundStyle(VLColor.white)
            .padding(.horizontal, 16)
            .padding(.vertical, 9)
            .background(.thinMaterial, in: Capsule())
            .overlay { Capsule().strokeBorder(VLColor.line, lineWidth: 1) }
        }
        .buttonStyle(.plain)
    }
}
