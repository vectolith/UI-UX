import SwiftUI

/// Line scroller: a strip of vertical tick lines with one bright capsule that moves
/// along them as the content scrolls.
public struct VLScroller<Content: View>: View {
    private let content: Content
    @State private var progress: CGFloat = 0
    @State private var visible = false
    @State private var hideTask: Task<Void, Never>?
    private let ticks = 21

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
            let scrollable = max(metrics.contentHeight - metrics.visibleHeight, 1)
            progress = min(1, max(0, -metrics.offset / scrollable))
            show()
        }
        .overlay(alignment: .bottom) {
            HStack(spacing: 4) {
                ForEach(0..<ticks, id: \.self) { index in
                    let position = CGFloat(index) / CGFloat(ticks - 1)
                    let active = abs(position - progress) < 0.045
                    Capsule()
                        .fill(VLColor.white.opacity(active ? 1 : 0.35))
                        .frame(width: active ? 5 : 1.5, height: active ? 18 : 10)
                }
            }
            .frame(height: 20)
            .padding(.bottom, 10)
            .opacity(visible ? 1 : 0)
            .animation(.easeOut(duration: VLMotion.fast), value: visible)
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
