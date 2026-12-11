package com.vectolith.uiux

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.heightIn
import androidx.compose.material3.ScrollableTabRow
import androidx.compose.material3.Tab
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExposedDropdownMenu
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExposedDropdownMenuDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.PlainTooltip
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Slider
import androidx.compose.material3.TooltipBox
import androidx.compose.material3.TooltipDefaults
import androidx.compose.material3.rememberTooltipState
import androidx.compose.foundation.focusable
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.material3.Snackbar
import androidx.compose.material3.IconButton
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.semantics.expanded
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.LiveRegionMode
import kotlinx.coroutines.delay
import androidx.compose.ui.unit.dp

public enum class VLButtonVariant {
    Primary,
    Secondary,
    Tertiary,
    Destructive
}

public enum class VLCardMaterial {
    Solid,
    Elevated,
    Glass
}

/**
 * Native Compose button. Loading preserves the label and suppresses repeated activation.
 */
@Composable
public fun VLButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: VLButtonVariant = VLButtonVariant.Primary,
    enabled: Boolean = true,
    loading: Boolean = false,
    content: @Composable () -> Unit
) {
    val active = enabled && !loading
    val label: @Composable () -> Unit = {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.Center
        ) {
            content()
            if (loading) {
                Spacer(Modifier.width(10.dp))
                CircularProgressIndicator(
                    modifier = Modifier.size(16.dp),
                    strokeWidth = 2.dp,
                    color = if (variant == VLButtonVariant.Primary || variant == VLButtonVariant.Destructive) {
                        Color.White
                    } else {
                        MaterialTheme.colorScheme.onSurface
                    }
                )
            }
        }
    }

    when (variant) {
        VLButtonVariant.Primary -> Button(
            onClick = onClick,
            modifier = modifier,
            enabled = active,
            content = { label() }
        )
        VLButtonVariant.Secondary -> OutlinedButton(
            onClick = onClick,
            modifier = modifier,
            enabled = active,
            content = { label() }
        )
        VLButtonVariant.Tertiary -> TextButton(
            onClick = onClick,
            modifier = modifier,
            enabled = active,
            content = { label() }
        )
        VLButtonVariant.Destructive -> Button(
            onClick = onClick,
            modifier = modifier,
            enabled = active,
            colors = ButtonDefaults.buttonColors(
                containerColor = MaterialTheme.colorScheme.error,
                contentColor = MaterialTheme.colorScheme.onError
            ),
            content = { label() }
        )
    }
}

/**
 * Card material is semantic. Glass is a tinted surface, not a promise of background blur.
 * Pass reduceTransparency=true when the host accessibility setting requests an opaque surface.
 */
@Composable
public fun VLCard(
    modifier: Modifier = Modifier,
    material: VLCardMaterial = VLCardMaterial.Solid,
    reduceTransparency: Boolean = false,
    content: @Composable () -> Unit
) {
    val shape = RoundedCornerShape(14.dp)
    val colors = MaterialTheme.colorScheme
    val background = when (material) {
        VLCardMaterial.Solid -> colors.surface
        VLCardMaterial.Elevated -> colors.surfaceContainerHigh
        VLCardMaterial.Glass -> if (reduceTransparency) {
            colors.surfaceContainerHigh
        } else {
            colors.surfaceVariant.copy(alpha = 0.86f)
        }
    }

    Surface(
        modifier = modifier,
        shape = shape,
        color = background,
        contentColor = if (material == VLCardMaterial.Glass && !reduceTransparency) {
            colors.onSurfaceVariant
        } else {
            colors.onSurface
        },
        tonalElevation = if (material == VLCardMaterial.Elevated) 3.dp else 0.dp,
        shadowElevation = if (material == VLCardMaterial.Elevated) 4.dp else 0.dp,
        border = androidx.compose.foundation.BorderStroke(
            1.dp,
            colors.outlineVariant.copy(alpha = if (material == VLCardMaterial.Glass) 0.7f else 0.45f)
        )
    ) {
        Box(Modifier.fillMaxWidth().padding(16.dp)) {
            content()
        }
    }
}

/**
 * Persistent label, supporting description, and explicit validation feedback.
 */
@Composable
public fun VLTextField(
    value: String,
    onValueChange: (String) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    errorMessage: String? = null,
    enabled: Boolean = true,
    singleLine: Boolean = true
) {
    OutlinedTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier.fillMaxWidth(),
        enabled = enabled,
        singleLine = singleLine,
        label = { Text(label) },
        isError = !errorMessage.isNullOrBlank(),
        supportingText = {
            val message = errorMessage?.takeIf(String::isNotBlank)
                ?: description?.takeIf(String::isNotBlank)
            if (message != null) Text(message)
        }
    )
}

/**
 * Immediate setting toggle with a single merged switch semantic on the full row.
 */
@Composable
public fun VLToggle(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    enabled: Boolean = true
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .toggleable(
                value = checked,
                enabled = enabled,
                role = Role.Switch,
                onValueChange = onCheckedChange
            )
            .semantics(mergeDescendants = true) {
                stateDescription = if (checked) "On" else "Off"
            }
            .padding(vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(label, style = MaterialTheme.typography.bodyLarge)
            if (!description.isNullOrBlank()) {
                Text(description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
        Switch(
            checked = checked,
            onCheckedChange = null,
            enabled = enabled,
            modifier = Modifier.clearAndSetSemantics { }
        )
    }
}

/** Checkbox with a single row-level checkbox semantic and optional mixed state. */
@Composable
public fun VLCheckbox(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    enabled: Boolean = true,
    indeterminate: Boolean = false
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .toggleable(value = checked, enabled = enabled, role = Role.Checkbox, onValueChange = onCheckedChange)
            .semantics(mergeDescendants = true) {
                stateDescription = when {
                    indeterminate -> "Partially selected"
                    checked -> "Selected"
                    else -> "Not selected"
                }
            }
            .padding(vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Column(Modifier.weight(1f)) {
            Text(label, style = MaterialTheme.typography.bodyLarge)
            if (!description.isNullOrBlank()) {
                Text(description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
        androidx.compose.material3.TriStateCheckbox(
            state = when {
                indeterminate -> androidx.compose.ui.state.ToggleableState.Indeterminate
                checked -> androidx.compose.ui.state.ToggleableState.On
                else -> androidx.compose.ui.state.ToggleableState.Off
            },
            onClick = null,
            enabled = enabled,
            modifier = Modifier.clearAndSetSemantics { }
        )
    }
}

/** Determinate progress is clamped; null represents genuinely indeterminate work. */
@Composable
public fun VLProgress(
    value: Float?,
    label: String,
    modifier: Modifier = Modifier,
    max: Float = 100f
) {
    Column(modifier = modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Text(label, style = MaterialTheme.typography.labelMedium)
        if (value == null) {
            androidx.compose.material3.LinearProgressIndicator(modifier = Modifier.fillMaxWidth())
        } else {
            val fraction = (value / max.coerceAtLeast(0.0001f)).coerceIn(0f, 1f)
            androidx.compose.material3.LinearProgressIndicator(progress = fraction, modifier = Modifier.fillMaxWidth())
        }
    }
}

public enum class VLBadgeTone { Neutral, Info, Success, Warning, Danger }

/** Compact status text; deliberately non-interactive. */
@Composable
public fun VLBadge(label: String, modifier: Modifier = Modifier, tone: VLBadgeTone = VLBadgeTone.Neutral) {
    val scheme = MaterialTheme.colorScheme
    val tint = when (tone) {
        VLBadgeTone.Neutral -> scheme.secondary
        VLBadgeTone.Info -> scheme.primary
        VLBadgeTone.Success, VLBadgeTone.Warning -> scheme.tertiary
        VLBadgeTone.Danger -> scheme.error
    }
    Surface(modifier = modifier, color = tint.copy(alpha = 0.12f), contentColor = tint, shape = RoundedCornerShape(50)) {
        Text(label, modifier = Modifier.padding(horizontal = 9.dp, vertical = 4.dp), style = MaterialTheme.typography.labelSmall)
    }
}

/** Initials avatar. Image loading and caching remain the host application's responsibility. */
@Composable
public fun VLAvatar(name: String, modifier: Modifier = Modifier, size: androidx.compose.ui.unit.Dp = 40.dp) {
    val initials = name.trim().split(Regex("\\s+")).filter(String::isNotBlank).take(2)
        .mapNotNull { it.firstOrNull()?.uppercaseChar() }.joinToString("").ifBlank { "?" }
    Surface(
        modifier = modifier.size(size).semantics { contentDescription = name },
        shape = androidx.compose.foundation.shape.CircleShape,
        color = MaterialTheme.colorScheme.secondaryContainer,
        contentColor = MaterialTheme.colorScheme.onSecondaryContainer
    ) {
        Box(contentAlignment = Alignment.Center) {
            Text(initials, style = MaterialTheme.typography.labelLarge)
        }
    }
}

/** Decorative separators are removed from the accessibility tree. */
@Composable
public fun VLSeparator(modifier: Modifier = Modifier, vertical: Boolean = false, decorative: Boolean = true) {
    Box(
        modifier = modifier
            .then(if (vertical) Modifier.width(1.dp).fillMaxHeight() else Modifier.fillMaxWidth().height(1.dp))
            .background(MaterialTheme.colorScheme.outlineVariant)
            .then(if (decorative) Modifier.clearAndSetSemantics { } else Modifier.semantics { contentDescription = "Separator" })
    )
}

/** Persistent contextual message; severity is reflected in title and supporting copy. */
@Composable
public fun VLAlert(
    title: String,
    message: String,
    modifier: Modifier = Modifier,
    tone: VLBadgeTone = VLBadgeTone.Info
) {
    val scheme = MaterialTheme.colorScheme
    val tint = when (tone) {
        VLBadgeTone.Neutral -> scheme.secondary
        VLBadgeTone.Info -> scheme.primary
        VLBadgeTone.Success, VLBadgeTone.Warning -> scheme.tertiary
        VLBadgeTone.Danger -> scheme.error
    }
    Surface(modifier = modifier.fillMaxWidth(), color = tint.copy(alpha = 0.10f), shape = RoundedCornerShape(12.dp)) {
        Column(Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(title, style = MaterialTheme.typography.titleSmall, color = tint)
            Text(message, style = MaterialTheme.typography.bodyMedium)
        }
    }
}

public enum class VLDialogSize { Small, Medium, Large, Fullscreen }

@Composable
public fun VLDialog(
    open: Boolean,
    onDismissRequest: () -> Unit,
    title: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    size: VLDialogSize = VLDialogSize.Medium,
    confirmLabel: String? = null,
    onConfirm: (() -> Unit)? = null,
    dismissLabel: String? = null,
    content: @Composable () -> Unit
) {
    if (!open) return
    val fullScreen = size == VLDialogSize.Fullscreen
    val maxWidth = when (size) {
        VLDialogSize.Small -> 320.dp
        VLDialogSize.Medium -> 480.dp
        VLDialogSize.Large -> 720.dp
        VLDialogSize.Fullscreen -> 0.dp
    }
    Dialog(
        onDismissRequest = onDismissRequest,
        properties = DialogProperties(usePlatformDefaultWidth = !fullScreen)
    ) {
        Surface(
            modifier = modifier.then(
                if (fullScreen) Modifier.fillMaxSize()
                else Modifier.widthIn(max = maxWidth).heightIn(max = 760.dp)
            ),
            shape = if (fullScreen) RoundedCornerShape(0.dp) else RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.surface,
            tonalElevation = 6.dp
        ) {
            Column(Modifier.padding(24.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
                Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text(title, style = MaterialTheme.typography.headlineSmall)
                    if (!description.isNullOrBlank()) {
                        Text(description, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
                content()
                if (confirmLabel != null || dismissLabel != null) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                        if (dismissLabel != null) TextButton(onClick = onDismissRequest) { Text(dismissLabel) }
                        if (confirmLabel != null && onConfirm != null) TextButton(onClick = onConfirm) { Text(confirmLabel) }
                    }
                }
            }
        }
    }
}

public enum class VLTabOrientation { Horizontal, Vertical }

public data class VLTabItem(
    val id: String,
    val title: String,
    val enabled: Boolean = true,
    val content: @Composable () -> Unit
)

@Composable
public fun VLTabs(
    tabs: List<VLTabItem>,
    selected: String,
    onSelectedChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    orientation: VLTabOrientation = VLTabOrientation.Horizontal
) {
    if (tabs.isEmpty()) return
    val selectedIndex = tabs.indexOfFirst { it.id == selected }
        .takeIf { it >= 0 }
        ?: tabs.indexOfFirst { it.enabled }.coerceAtLeast(0)

    Column(modifier = modifier) {
        if (orientation == VLTabOrientation.Horizontal) {
            ScrollableTabRow(selectedTabIndex = selectedIndex) {
                tabs.forEachIndexed { index, tab ->
                    Tab(
                        selected = index == selectedIndex,
                        onClick = { if (tab.enabled) onSelectedChange(tab.id) },
                        enabled = tab.enabled,
                        text = { Text(tab.title) }
                    )
                }
            }
            Box(Modifier.fillMaxWidth().padding(top = 12.dp)) {
                tabs.getOrNull(selectedIndex)?.content?.invoke()
            }
        } else {
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.Top) {
                Column {
                    tabs.forEachIndexed { index, tab ->
                        Tab(
                            selected = index == selectedIndex,
                            onClick = { if (tab.enabled) onSelectedChange(tab.id) },
                            enabled = tab.enabled,
                            text = { Text(tab.title) },
                            modifier = Modifier.widthIn(min = 120.dp)
                        )
                    }
                }
                Box(Modifier.weight(1f).padding(start = 8.dp)) {
                    tabs.getOrNull(selectedIndex)?.content?.invoke()
                }
            }
        }
    }
}

public data class VLChoiceOption(
    val id: String,
    val title: String,
    val value: String,
    val description: String? = null,
    val enabled: Boolean = true
)

@Composable
private fun VLRadioOptionRow(
    option: VLChoiceOption,
    selected: Boolean,
    onSelected: () -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .selectable(selected = selected, enabled = option.enabled, role = Role.RadioButton, onClick = onSelected)
            .padding(vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        RadioButton(selected = selected, onClick = null, enabled = option.enabled)
        Column(Modifier.padding(start = 8.dp)) {
            Text(option.title, style = MaterialTheme.typography.bodyLarge)
            if (!option.description.isNullOrBlank()) {
                Text(option.description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
    }
}

/** Exactly-one selection group with native radio semantics. */
@Composable
public fun VLRadioGroup(
    title: String,
    options: List<VLChoiceOption>,
    selected: String,
    onSelectedChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    description: String? = null,
    horizontal: Boolean = false
) {
    Column(modifier = modifier.selectableGroup(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Text(title, style = MaterialTheme.typography.titleSmall)
        if (!description.isNullOrBlank()) {
            Text(description, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        if (horizontal) {
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                options.forEach { option ->
                    VLRadioOptionRow(option, selected == option.value, { onSelectedChange(option.value) })
                }
            }
        } else {
            options.forEach { option ->
                VLRadioOptionRow(option, selected == option.value, { onSelectedChange(option.value) }, Modifier.fillMaxWidth())
            }
        }
    }
}

/** Native exposed dropdown for finite option sets. Large lists should use a searchable picker flow. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
public fun VLSelect(
    title: String,
    options: List<VLChoiceOption>,
    selected: String,
    onSelectedChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String? = null,
    description: String? = null,
    errorMessage: String? = null,
    enabled: Boolean = true,
    required: Boolean = false
) {
    val expandedState = androidx.compose.runtime.remember { androidx.compose.runtime.mutableStateOf(false) }
    val expanded = expandedState.value
    val selectedLabel = options.firstOrNull { it.value == selected }?.title.orEmpty()
    ExposedDropdownMenuBox(
        expanded = expanded,
        onExpandedChange = { if (enabled) expandedState.value = !expanded },
        modifier = modifier.fillMaxWidth()
    ) {
        OutlinedTextField(
            value = selectedLabel,
            onValueChange = {},
            readOnly = true,
            enabled = enabled,
            label = { Text(if (required) "$title *" else title) },
            placeholder = { if (!placeholder.isNullOrBlank()) Text(placeholder) },
            isError = !errorMessage.isNullOrBlank(),
            supportingText = {
                val supporting = errorMessage?.takeIf(String::isNotBlank)
                    ?: description?.takeIf(String::isNotBlank)
                if (supporting != null) Text(supporting)
            },
            trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = expanded) },
            modifier = Modifier.menuAnchor().fillMaxWidth()
        )
        ExposedDropdownMenu(expanded = expanded, onDismissRequest = { expandedState.value = false }) {
            options.forEach { option ->
                DropdownMenuItem(
                    text = { Text(option.title) },
                    enabled = option.enabled,
                    onClick = {
                        onSelectedChange(option.value)
                        expandedState.value = false
                    }
                )
            }
        }
    }
}

/** Bounded slider with a visible value output and native keyboard/accessibility semantics. */
@Composable
public fun VLSlider(
    title: String,
    value: Float,
    onValueChange: (Float) -> Unit,
    minimum: Float,
    maximum: Float,
    modifier: Modifier = Modifier,
    step: Float = 1f,
    valueDescription: ((Float) -> String)? = null,
    enabled: Boolean = true
) {
    val safeStep = step.takeIf { it > 0f } ?: 1f
    val safeMaximum = maximum.takeIf { it > minimum } ?: (minimum + safeStep)
    val boundedValue = value.coerceIn(minimum, safeMaximum)
    val steps = (((safeMaximum - minimum) / safeStep).toInt() - 1).coerceAtLeast(0)
    Column(modifier = modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(title, style = MaterialTheme.typography.labelLarge)
            Spacer(Modifier.weight(1f))
            Text(valueDescription?.invoke(boundedValue) ?: boundedValue.toString(), style = MaterialTheme.typography.labelMedium)
        }
        Slider(
            value = boundedValue,
            onValueChange = onValueChange,
            valueRange = minimum..safeMaximum,
            steps = steps,
            enabled = enabled,
            modifier = Modifier.semantics { contentDescription = title }
        )
    }
}

/** Native Material tooltip. Keep its text supplementary; essential instructions stay visible. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
public fun VLTooltip(
    message: String,
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit
) {
    TooltipBox(
        positionProvider = TooltipDefaults.rememberPlainTooltipPositionProvider(),
        tooltip = { PlainTooltip { Text(message) } },
        state = rememberTooltipState(),
        modifier = modifier
    ) {
        Box { content() }
    }
}


public enum class VLToastSeverity { Info, Success, Warning, Error }

/** Non-blocking feedback surface. Hover and keyboard focus pause auto-dismiss. */
@Composable
public fun VLToast(
    message: String,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    severity: VLToastSeverity = VLToastSeverity.Info,
    durationMillis: Long = 5000L,
    actionLabel: String? = null,
    onAction: (() -> Unit)? = null
) {
    val interactionSource = androidx.compose.runtime.remember { MutableInteractionSource() }
    val focused by interactionSource.collectIsFocusedAsState()
    val hovered by interactionSource.collectIsHoveredAsState()
    val tint = when (severity) {
        VLToastSeverity.Info -> MaterialTheme.colorScheme.primary
        VLToastSeverity.Success -> MaterialTheme.colorScheme.tertiary
        VLToastSeverity.Warning -> MaterialTheme.colorScheme.tertiary
        VLToastSeverity.Error -> MaterialTheme.colorScheme.error
    }
    LaunchedEffect(message, durationMillis, focused, hovered) {
        if (durationMillis > 0 && !focused && !hovered) {
            delay(durationMillis)
            onDismiss()
        }
    }
    Surface(
        modifier = modifier
            .hoverable(interactionSource)
            .focusable(interactionSource = interactionSource)
            .semantics { liveRegion = LiveRegionMode.Polite },
        color = MaterialTheme.colorScheme.surfaceContainerHigh,
        shape = RoundedCornerShape(14.dp),
        tonalElevation = 4.dp
    ) {
        Row(Modifier.padding(horizontal = 14.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(8.dp).background(tint, RoundedCornerShape(50)))
            Text(message, modifier = Modifier.weight(1f).padding(horizontal = 10.dp), style = MaterialTheme.typography.bodyMedium)
            if (actionLabel != null && onAction != null) {
                TextButton(onClick = onAction) { Text(actionLabel) }
            }
            TextButton(onClick = onDismiss) { Text("Dismiss") }
        }
    }
}

public data class VLAccordionItem(
    val id: String,
    val title: String,
    val enabled: Boolean = true,
    val content: @Composable () -> Unit
)

/** Controlled disclosure collection with explicit single/multiple expansion behavior. */
@Composable
public fun VLAccordion(
    items: List<VLAccordionItem>,
    expandedIds: Set<String>,
    onExpandedChange: (Set<String>) -> Unit,
    modifier: Modifier = Modifier,
    allowMultiple: Boolean = false,
    collapsible: Boolean = true,
    compact: Boolean = false
) {
    Column(modifier = modifier, verticalArrangement = Arrangement.spacedBy(if (compact) 4.dp else 10.dp)) {
        items.forEach { item ->
            val isExpanded = item.id in expandedIds
            Column {
                TextButton(
                    onClick = {
                        val next = when {
                            isExpanded && collapsible -> expandedIds - item.id
                            isExpanded -> expandedIds
                            allowMultiple -> expandedIds + item.id
                            else -> setOf(item.id)
                        }
                        onExpandedChange(next)
                    },
                    enabled = item.enabled,
                    modifier = Modifier.fillMaxWidth().semantics { expanded = isExpanded }
                ) {
                    Text(item.title, modifier = Modifier.weight(1f))
                    Text(if (isExpanded) "−" else "+")
                }
                if (isExpanded) {
                    Box(Modifier.fillMaxWidth().padding(start = 12.dp, end = 12.dp, bottom = 10.dp)) {
                        item.content()
                    }
                }
            }
        }
    }
}

public data class VLBreadcrumbItem(
    val id: String,
    val title: String,
    val current: Boolean = false,
    val onClick: (() -> Unit)? = null
)

public enum class VLBreadcrumbSeparator { Slash, Chevron }

/** Hierarchical navigation; current location is exposed as text, not an action. */
@Composable
public fun VLBreadcrumbs(
    items: List<VLBreadcrumbItem>,
    modifier: Modifier = Modifier,
    separator: VLBreadcrumbSeparator = VLBreadcrumbSeparator.Chevron,
    label: String = "Breadcrumb"
) {
    Row(
        modifier = modifier.semantics { contentDescription = label },
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        items.forEachIndexed { index, item ->
            if (index > 0) {
                Text(if (separator == VLBreadcrumbSeparator.Slash) "/" else "›", color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            if (item.current || item.onClick == null) {
                Text(item.title, style = MaterialTheme.typography.bodySmall)
            } else {
                TextButton(onClick = item.onClick) { Text(item.title) }
            }
        }
    }
}

/** Boundary-safe page navigation with current-page semantics. */
@Composable
public fun VLPagination(
    page: Int,
    pageCount: Int,
    onPageChange: (Int) -> Unit,
    modifier: Modifier = Modifier,
    visiblePageCount: Int = 5
) {
    val count = pageCount.coerceAtLeast(1)
    val current = page.coerceIn(1, count)
    val window = visiblePageCount.coerceAtLeast(3)
    val start = maxOf(1, minOf(current - window / 2, count - window + 1))
    val end = minOf(count, start + window - 1)
    Row(modifier = modifier, verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(2.dp)) {
        TextButton(onClick = { onPageChange((current - 1).coerceAtLeast(1)) }, enabled = current > 1) { Text("Previous") }
        (start..end).forEach { number ->
            TextButton(
                onClick = { onPageChange(number) },
                enabled = number != current,
                modifier = Modifier.semantics { selected = number == current }
            ) { Text(number.toString()) }
        }
        TextButton(onClick = { onPageChange((current + 1).coerceAtMost(count)) }, enabled = current < count) { Text("Next") }
    }
}
