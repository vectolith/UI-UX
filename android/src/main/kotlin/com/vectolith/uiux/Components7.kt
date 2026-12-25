package com.vectolith.uiux

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Chart: the dotted grid is the rectangle (no outline), a white line with a soft fill, range pills below. */
@Composable
fun VLChart(points: List<Double>, range: String = "1D", onRange: (String) -> Unit = {}) {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Box(Modifier.fillMaxWidth().height(120.dp)) {
            Canvas(Modifier.fillMaxSize()) {
                val step = 12.dp.toPx()
                var y = step / 2
                while (y < size.height) {
                    var x = step / 2
                    while (x < size.width) {
                        drawCircle(Color.White.copy(alpha = 0.30f), radius = 1.dp.toPx(), center = Offset(x, y))
                        x += step
                    }
                    y += step
                }
                if (points.size < 2) {
                    drawLine(
                        color = Color.White.copy(alpha = 0.18f),
                        start = Offset(0f, size.height / 2),
                        end = Offset(size.width, size.height / 2),
                        strokeWidth = 1.5.dp.toPx(),
                        cap = StrokeCap.Round,
                    )
                    return@Canvas
                }
                val minV = points.min()
                val maxV = points.max()
                val span = (maxV - minV).takeIf { it > 0.0 } ?: 1.0
                val line = Path()
                points.forEachIndexed { index, value ->
                    val px = index.toFloat() / (points.size - 1) * size.width
                    val py = size.height - ((value - minV) / span).toFloat() * (size.height - 10f) - 5f
                    if (index == 0) line.moveTo(px, py) else line.lineTo(px, py)
                }
                val area = Path().apply {
                    addPath(line)
                    lineTo(size.width, size.height)
                    lineTo(0f, size.height)
                    close()
                }
                drawPath(area, Color.White.copy(alpha = 0.08f))
                drawPath(line, VLColor.white, style = Stroke(width = 1.5.dp.toPx()))
            }
            if (points.size < 2) {
                Text("Value builds as you open the wallet", color = VLColor.mute, fontSize = 12.sp, modifier = Modifier.align(Alignment.Center))
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf("1D", "1W", "1M").forEach { option ->
                val selected = option == range
                Box(
                    Modifier
                        .background(Color.White.copy(alpha = 0.06f), CircleShape)
                        .border(1.dp, if (selected) Color.White.copy(alpha = 0.6f) else Color.White.copy(alpha = 0.10f), CircleShape)
                        .clickable { onRange(option) }
                        .padding(horizontal = 12.dp, vertical = 6.dp)
                ) {
                    Text(option, color = if (selected) VLColor.white else VLColor.mute, fontSize = 12.sp)
                }
            }
        }
    }
}
