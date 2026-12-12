import SwiftUI

/// A gallery of every adapter contract on the Carbon Glass theme.
///
/// This is the preview surface for the Apple adapter: each section renders the real
/// SwiftUI component, not a drawing of one. Open this file in Xcode and use the
/// canvas, or host `VLCatalog()` in a simulator build, to see actual frames and to
/// capture screenshots for the README.
public struct VLCatalog: View {
    @Environment(\.vlTheme) private var theme

    @State private var toggleOn = true
    @State private var checkboxOn = true
    @State private var checkboxMixed = false
    @State private var radio = "standard"
    @State private var memory = "standard"
    @State private var level = 62.0
    @State private var projectName = "Ash Prime"
    @State private var page = 1
    @State private var tab = 0
    @State private var isDialogPresented = false

    public init() {}

    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                header

                VLCard(material: .glass) {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Buttons")
                        HStack(spacing: 10) {
                            VLButton(variant: .primary, action: {}) { Text("Continue") }
                            VLButton(variant: .secondary, action: {}) { Text("Cancel") }
                        }
                        HStack(spacing: 10) {
                            VLButton(variant: .tertiary, action: {}) { Text("Learn more") }
                            VLButton(variant: .destructive, action: {}) { Text("Delete") }
                        }
                        HStack(spacing: 10) {
                            VLButton(variant: .primary, isLoading: true, action: {}) { Text("Saving") }
                            VLButton(variant: .secondary, isDisabled: true, action: {}) { Text("Disabled") }
                        }
                    }
                }

                VLCard {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Text field")
                        VLTextField("Project name", text: $projectName, description: "Use your workspace name.")
                        VLTextField("Email", text: .constant("name@"), error: "Enter a complete email address.")
                    }
                }

                VLCard {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Selection")
                        VLToggle(isOn: $toggleOn) { Text("Automatic updates") }
                        VLCheckbox(isOn: $checkboxOn) { Text("Notify me") }
                        VLCheckbox(isOn: $checkboxMixed, isMixed: true) { Text("Some items selected") }
                        VLRadioGroup("Profile", selection: $radio, options: [
                            VLChoiceOption(id: "standard", title: "Standard", value: "standard"),
                            VLChoiceOption(id: "high", title: "High memory", value: "high")
                        ])
                        VLSelect("Memory", selection: $memory, options: [
                            VLChoiceOption(id: "standard", title: "Standard", value: "standard"),
                            VLChoiceOption(id: "high", title: "High memory", value: "high")
                        ], placeholder: "Choose a profile")
                    }
                }

                VLCard {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Range and progress")
                        VLSlider("Level", value: $level, minimum: 0, maximum: 100, step: 1)
                        VLProgress(value: 68, label: "Upload")
                        VLProgress(label: "Indexing model weights")
                    }
                }

                VLCard {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Status")
                        HStack(spacing: 8) {
                            VLBadge("Draft")
                            VLBadge("Beta", tone: .info, systemImage: "flask")
                            VLBadge("Verified", tone: .success, systemImage: "checkmark.seal")
                            VLBadge("Pending", tone: .warning)
                            VLBadge("Blocked", tone: .danger)
                        }
                        HStack(spacing: 12) {
                            VLAvatar(name: "Ash Prime")
                            VStack(alignment: .leading, spacing: 2) {
                                Text("Ash Prime").font(.subheadline.weight(.semibold))
                                Text("Local model").font(.caption).foregroundStyle(theme.textSubtle)
                            }
                        }
                        VLSeparator()
                        VLTooltip("Runs on device") {
                            Text("Info").font(.footnote)
                        }
                    }
                }

                VLCard(material: .glass) {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Navigation")
                        VLTabs(selection: $tab, tabs: [
                            VLTabItem(selection: 0, title: "Wallet", systemImage: "wallet.pass") { Text("Wallet") },
                            VLTabItem(selection: 1, title: "Activity", systemImage: "chart.bar", badgeCount: 3) { Text("Activity") },
                            VLTabItem(selection: 2, title: "Settings", systemImage: "gearshape") { Text("Settings") }
                        ])
                        VLBreadcrumbs(items: [
                            VLBreadcrumbItem(id: "v", title: "Vectolith"),
                            VLBreadcrumbItem(id: "p", title: "Packages"),
                            VLBreadcrumbItem(id: "a", title: "Apple", isCurrent: true)
                        ])
                        VLPagination(page: $page, pageCount: 5)
                        VLDialog(
                            isPresented: $isDialogPresented,
                            title: "Remove wallet?",
                            description: "This deletes the local key material. It cannot be undone.",
                            size: .medium,
                            presenting: {
                                VLButton(variant: .secondary, action: { isDialogPresented = true }) {
                                    Text("Open dialog")
                                }
                            },
                            content: {
                                HStack(spacing: 8) {
                                    VLButton(variant: .secondary, action: { isDialogPresented = false }) { Text("Cancel") }
                                    VLButton(variant: .destructive, action: { isDialogPresented = false }) { Text("Remove") }
                                }
                            }
                        )
                    }
                }

                VLCard {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Disclosure")
                        VLAccordion(items: [
                            VLAccordionItem(id: "network", title: "Network") { Text("Base mainnet") },
                            VLAccordionItem(id: "backup", title: "Backup") { Text("Recovery phrase stored locally") }
                        ], initiallyExpanded: ["network"])
                    }
                }

                VLCard {
                    VStack(alignment: .leading, spacing: 12) {
                        sectionLabel("Feedback")
                        VLAlert(title: "Keys are local", severity: .success) { Text("Nothing leaves this device.") }
                        VLAlert(title: "Sync failed", severity: .error) { Text("Retry when the network returns.") }
                        VLToast("Wallet backed up", severity: .success, actionTitle: "Undo", action: {}, onDismiss: {})
                    }
                }
            }
            .padding(20)
        }
        .background { VLCanvasBackground() }
        .vlTheme(.carbonGlass)
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("Vectolith Apple adapter").font(.title2.weight(.semibold))
            Text("Carbon Glass · every contract on a native SwiftUI control")
                .font(.footnote)
                .foregroundStyle(theme.textMuted)
        }
    }

    private func sectionLabel(_ text: String) -> some View {
        Text(text.uppercased())
            .font(.caption2.weight(.semibold))
            .kerning(1)
            .foregroundStyle(theme.textSubtle)
    }
}

#Preview("Carbon Glass catalog") {
    VLCatalog()
}
