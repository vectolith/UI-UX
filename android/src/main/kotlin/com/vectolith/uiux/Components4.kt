package com.vectolith.uiux

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Row for a token, collection or setting: leading icon, name, subtitle and trailing value. */
@Composable
fun VLListRow(
    title: String,
    subtitle: String? = null,
    trailing: String? = null,
    leading: @Composable () -> Unit = {},
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        modifier = Modifier.padding(vertical = 8.dp),
    ) {
        leading()
        Column {
            Text(title, color = VLColor.white, fontSize = VLTypography.body.sp)
            if (subtitle != null) Text(subtitle, color = VLColor.mute, fontSize = VLTypography.caption.sp)
        }
        Spacer(Modifier.weight(1f))
        if (trailing != null) Text(trailing, color = VLColor.white, fontSize = VLTypography.body.sp)
    }
}

/** Square artwork tile with rounded edges and a hairline border. */
@Composable
fun VLImageTile(modifier: Modifier = Modifier, content: @Composable () -> Unit = {}) {
    val shape = RoundedCornerShape(VLRadius.large.dp)
    Box(
        modifier.fillMaxWidth().aspectRatio(1f).clip(shape)
            .background(VLColor.surface2).border(1.dp, VLColor.line, shape)
    ) { content() }
}

/** Liquid Glass bottom sheet over a scrim, with a grabber and a title row. */
@Composable
fun VLSheet(title: String, onDismiss: () -> Unit, content: @Composable () -> Unit) {
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.BottomCenter) {
        Box(
            Modifier.matchParentSize().background(
                androidx.compose.ui.graphics.Color.Black.copy(alpha = VLOpacity.scrim)
            )
        )
        VLGlassSurface(VLGlassStyle.Surface, Modifier.fillMaxWidth()) {
            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Box(Modifier.align(Alignment.CenterHorizontally).padding(top = 8.dp)) {Text(title, color = VLColor.white, fontSize = VLTypography.title.sp)}
                content()
            }
        }
    }
}
