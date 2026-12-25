package com.vectolith.uiux

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ContentCopy
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** CopyField: glass capsule with a monospaced value and a circular copy button. */
@Composable
fun VLCopyField(value: String, onCopy: (() -> Unit)? = null) {
    VLGlassSurface(VLGlassStyle.Pill, Modifier.fillMaxWidth()) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            modifier = Modifier.padding(start = 16.dp, end = 5.dp, top = 5.dp, bottom = 5.dp),
        ) {
            Text(
                value,
                color = VLColor.white,
                fontSize = 12.sp,
                maxLines = 1,
                overflow = TextOverflow.MiddleEllipsis,
                modifier = Modifier.weight(1f),
            )
            Box(
                Modifier.size(28.dp).background(VLColor.white, CircleShape),
                contentAlignment = Alignment.Center,
            ) {
                Icon(Icons.Filled.ContentCopy, contentDescription = "Copy", tint = VLColor.black, modifier = Modifier.size(13.dp))
            }
        }
    }
}

/** QRPanel: QR block, short address, and Share / Copy glass buttons with icons. */
@Composable
fun VLQRPanel(address: String, onShare: (() -> Unit)? = null, onCopy: (() -> Unit)? = null) {
    val short = if (address.length > 10) address.take(6) + "…" + address.takeLast(4) else address
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(12.dp),
        modifier = Modifier.fillMaxWidth().padding(16.dp),
    ) {
        Box(
            Modifier.size(148.dp).background(VLColor.white, RoundedCornerShape(12.dp)),
            contentAlignment = Alignment.Center,
        ) {
            Text("QR", color = VLColor.black, fontSize = 12.sp)
        }
        Text(short, color = VLColor.mute, fontSize = 11.sp)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            VLGlassSurface(VLGlassStyle.Pill) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 9.dp),
                ) {
                    Icon(Icons.Filled.Share, contentDescription = null, tint = VLColor.white, modifier = Modifier.size(12.dp))
                    Text("Share", color = VLColor.white, fontSize = 12.sp)
                }
            }
            VLGlassSurface(VLGlassStyle.Pill) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 9.dp),
                ) {
                    Icon(Icons.Filled.ContentCopy, contentDescription = null, tint = VLColor.white, modifier = Modifier.size(12.dp))
                    Text("Copy", color = VLColor.white, fontSize = 12.sp)
                }
            }
        }
    }
}
