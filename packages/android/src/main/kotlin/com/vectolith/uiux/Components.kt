package com.vectolith.uiux

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

enum class VLGlassStyle { Surface, Bar, Pill }

/** Liquid Glass surface: translucent fill, blurred backdrop, specular hairline edge, inner highlight. */
@Composable
fun VLGlassSurface(
    style: VLGlassStyle = VLGlassStyle.Surface,
    modifier: Modifier = Modifier,
    content: @Composable BoxScope.() -> Unit,
) {
    val shape: Shape = when (style) {
        VLGlassStyle.Surface -> RoundedCornerShape(VLRadius.card.dp)
        else -> RoundedCornerShape(50)
    }
    Box(
        modifier
            .clip(shape)
            .background(Brush.verticalGradient(VLGlass.fill))
            .border(1.dp, VLGlass.edge, shape)
            .padding(1.dp),
        content = content,
    )
}

enum class VLButtonVariant { Primary, Secondary, Ghost }

/** Pill button on the Liquid Glass surface. */
@Composable
fun VLButton(
    title: String,
    variant: VLButtonVariant = VLButtonVariant.Primary,
    onClick: () -> Unit,
) {
    val shape = RoundedCornerShape(50)
    Button(
        onClick = onClick,
        shape = shape,
        contentPadding = PaddingValues(horizontal = 18.dp),
        modifier = Modifier.defaultMinSize(minHeight = 42.dp),
    ) {
        Text(
            title,
            color = if (variant == VLButtonVariant.Ghost) VLColor.mute else VLColor.white,
            fontSize = 13.sp,
        )
    }
}

/** Content card on the black canvas: hairline border, or the Liquid Glass surface. */
@Composable
fun VLCard(
    glass: Boolean = false,
    modifier: Modifier = Modifier,
    content: @Composable BoxScope.() -> Unit,
) {
    if (glass) {
        VLGlassSurface(VLGlassStyle.Surface, modifier) {
            Box(Modifier.padding(16.dp), content = content)
        }
    } else {
        val shape = RoundedCornerShape(VLRadius.card.dp)
        Box(
            modifier
                .clip(shape)
                .background(VLColor.surface)
                .border(1.dp, VLColor.line, shape)
                .padding(16.dp),
            content = content,
        )
    }
}
