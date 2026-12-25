import SwiftUI

/// Immersive thin scroll indicator: a slim equal-width line that appears while scrolling
/// and fades out after it stops, like the Apple scroll indicator.
public struct VLScroller<Content: View>: View {
    private let content: Content
    @State private var progress: CGFloat = 0
    @State private var thumb: CGFloat = 0.2
    @State private var visible = false
    @State private var hideTask: Task<Void, Never>?

    public init(@ViewBuilder content: () -> Content) {
        self.content = content()
    }

    public var body: some View {
        ScrollView {
            content
                .background(
                    GeometryReader { inner in
                        Color.clear.preference(
                            key: VLScrollMetrics.self,
                            value: VLScrollMetrics(
                                offset: inner.frame(in: .named("vl-scroller")).minY,
                                contentHeight: inner.size.height,
                                visibleHeight: inner.frame(in: .named("vl-scroller")).size.height
                            )
                        )
                    }
                )
        }
        .coordinateSpace(name: "vl-scroller")
        .onPreferenceChange(VLScrollMetrics.self) { metrics in
            thumb = max(0.08, min(1, metrics.visibleHeight / max(metrics.contentHeight, 1)))
            let scrollable = max(metrics.contentHeight - metrics.visibleHeight, 1)
            progress = min(1, max(0, -metrics.offset / scrollable))
            show()
        }
        .overlay(alignment: .trailing) {
            GeometryReader { proxy in
                let height = max(proxy.size.height * thumb, 24)
                Capsule()
                    .fill(VLColor.white.opacity(0.55))
                    .frame(width: 3, height: height)
                    .offset(y: (proxy.size.height - height) * progress)
                    .opacity(visible ? 1 : 0)
                    .animation(.easeOut(duration: VLMotion.fast), value: visible)
            }
            .padding(.vertical, 4)
            .padding(.trailing, 2)
            .frame(width: 6)
            .allowsHitTesting(false)
        }
    }

    private func show() {
        visible = true
        hideTask?.cancel()
        hideTask = Task {
            try? await Task.sleep(nanoseconds: 900_000_000)
            if !Task.isCancelled { await MainActor.run { visible = false } }
        }
    }
}

struct VLScrollMetrics: Equatable {
    var offset: CGFloat = 0
    var contentHeight: CGFloat = 1
    var visibleHeight: CGFloat = 1

    static func reduce(value: inout VLScrollMetrics, nextValue: () -> VLScrollMetrics) {
        value = nextValue()
    }
}
