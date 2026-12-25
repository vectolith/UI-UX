package com.vectolith.uiux

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import kotlin.math.abs

/**
 * Line scroller: a strip of vertical tick lines with one bright capsule that moves
 * along them as the content scrolls, then fades out after scrolling stops.
 */
@Composable
fun VLScrollIndicator(
    state: ScrollState,
    viewportHeight: Int,
    modifier: Modifier = Modifier,
) {
    val ticks = 21
    var visible by remember { mutableStateOf(false) }
    val maxValue = state.maxValue.coerceAtLeast(1)
    val progress = (state.value.toFloat() / maxValue).coerceIn(0f, 1f)
    val alpha by animateFloatAsState(if (visible) 1f else 0f)

    LaunchedEffect(state.value) {
        visible = true
        delay(900)
        visible = false
    }

    Box(modifier, contentAlignment = Alignment.Center) {
        Row(
            horizontalArrangement = Arrangement.spacedBy(4.dp),
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.graphicsLayer { this.alpha = alpha },
        ) {
            repeat(ticks) { index ->
                val position = index.toFloat() / (ticks - 1)
                val active = abs(position - progress) < 0.045f
                Box(
                    Modifier
                        .width(if (active) 5.dp else 1.5.dp)
                        .height(if (active) 18.dp else 10.dp)
                        .background(
                            VLColor.white.copy(alpha = if (active) 1f else 0.35f),
                            RoundedCornerShape(50),
                        )
                )
            }
        }
    }
}
