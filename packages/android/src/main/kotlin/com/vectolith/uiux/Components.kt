package com.vectolith.uiux

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.fillMaxHeight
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
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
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
