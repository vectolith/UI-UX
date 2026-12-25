package com.vectolith.uiux

import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Verified
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Seal with a check marking a verified account or asset. */
@Composable
fun VLVerifiedMark(size: Int = 14, muted: Boolean = false) {
    Icon(
        imageVector = Icons.Filled.Verified,
        contentDescription = "Verified",
        tint = if (muted) VLColor.mute else VLColor.white,
        modifier = Modifier.width(size.dp).height(size.dp),
    )
}

/** Immersive lined loading: a row of vertical lines breathing in sequence. */
@Composable
fun VLLineLoader(lines: Int = 5, height: Int = 24) {
    val transition = rememberInfiniteTransition()
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp),
        modifier = Modifier.height(height.dp),
    ) {
        repeat(lines) { index ->
            val scale by transition.animateFloat(
                initialValue = 0.35f,
                targetValue = 1f,
                animationSpec = infiniteRepeatable(
                    animation = tween(durationMillis = VLMotion.normal, delayMillis = index * 80),
                    repeatMode = RepeatMode.Reverse,
                ),
            )
            Box(
                Modifier
                    .width(3.dp)
                    .height(height.dp)
                    .graphicsLayer { scaleY = scale }
                    .clip(RoundedCornerShape(50))
                    .background(VLColor.white)
            )
        }
    }
}

/** Thin determinate progress line with a white fill on a hairline track. */
@Composable
fun VLProgressLine(value: Float?) {
    Box(
        Modifier.fillMaxWidth().height(3.dp).clip(RoundedCornerShape(50)).background(VLColor.line)
    ) {
        val fraction = value?.coerceIn(0f, 1f) ?: 0.3f
        Box(
            Modifier.fillMaxWidth(fraction).height(3.dp).clip(RoundedCornerShape(50)).background(VLColor.white)
        )
    }
}
