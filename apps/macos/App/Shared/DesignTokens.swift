import SwiftUI

enum Design {
    static let accent = Color("AppAccent")
    static let cardRadius: CGFloat = 12
    static let gridSpacing: CGFloat = 4
    static let contentInset: CGFloat = 24
    static let cardFill = Color(nsColor: .quaternarySystemFill)
    static let contentBackground = Color(nsColor: .textBackgroundColor)
}

struct FloatingChrome<Surface: InsettableShape>: ViewModifier {
    let shape: Surface
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency
    @Environment(\.colorSchemeContrast) private var contrast

    @ViewBuilder func body(content: Content) -> some View {
        if reduceTransparency || contrast == .increased {
            content
                .background(Color(nsColor: .windowBackgroundColor), in: shape)
                .overlay(shape.strokeBorder(.primary.opacity(contrast == .increased ? 0.5 : 0.2)))
        } else {
            content.glassEffect(.regular, in: shape)
        }
    }
}
