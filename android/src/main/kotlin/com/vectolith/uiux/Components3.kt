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
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp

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

/** Line loader: a row of dots that brighten in sequence, the leading dot drawn as a short capsule. */
@Composable
fun VLLineLoader(count: Int = 12, height: Int = 8) {
    val transition = rememberInfiniteTransition()
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp),
        modifier = Modifier.height(height.dp),
    ) {
        repeat(count) { index ->
            val wave by transition.animateFloat(
                initialValue = 0.18f,
                targetValue = 1f,
                animationSpec = infiniteRepeatable(
                    animation = tween(durationMillis = VLMotion.normal * 3, delayMillis = index * 60),
                    repeatMode = RepeatMode.Reverse,
                ),
            )
            Box(
                Modifier
                    .width(if (index == 0) 12.dp else 3.dp)
                    .height(3.dp)
                    .background(VLColor.white.copy(alpha = wave), RoundedCornerShape(50)),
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
