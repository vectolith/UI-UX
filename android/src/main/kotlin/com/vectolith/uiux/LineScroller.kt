package com.vectolith.uiux

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxHeight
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

/**
 * Immersive thin scroll indicator: a slim equal-width line that appears while scrolling
 * and fades out after it stops, like the Apple scroll indicator.
 */
@Composable
fun VLScrollIndicator(
    state: ScrollState,
    viewportHeight: Int,
    modifier: Modifier = Modifier,
) {
    var visible by remember { mutableStateOf(false) }
    val maxValue = state.maxValue.coerceAtLeast(1)
    val thumbFraction = (viewportHeight.toFloat() / (state.maxValue + viewportHeight).coerceAtLeast(1))
        .coerceIn(0.08f, 1f)
    val alpha by animateFloatAsState(if (visible) VLGlass.scrollThumbAlpha else 0f)

    LaunchedEffect(state.value) {
        visible = true
        delay(900)
        visible = false
    }

    Box(modifier.fillMaxHeight(), contentAlignment = Alignment.TopEnd) {
        Box(
            Modifier
                .width(3.dp)
                .fillMaxHeight(thumbFraction)
                .graphicsLayer {
                    translationY = (1f - thumbFraction) * viewportHeight * (state.value.toFloat() / maxValue)
                    this.alpha = alpha
                }
                .background(VLColor.white, RoundedCornerShape(50))
        )
    }
}
