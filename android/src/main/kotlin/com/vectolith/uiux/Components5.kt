package com.vectolith.uiux

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Schedule
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Inbox
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Explore
import androidx.compose.material.icons.filled.Wallet
import androidx.compose.material.icons.filled.GridView
import androidx.compose.material.icons.filled.Image
import androidx.compose.material.icons.filled.MusicNote
import androidx.compose.material.icons.filled.Sell
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Toast: floating glass capsule with a leading icon and one short line. */
@Composable
fun VLToast(text: String, kind: String = "success") {
    val icon = when (kind) {
        "error" -> Icons.Filled.Close
        "sent" -> Icons.Filled.ArrowUpward
        else -> Icons.Filled.CheckCircle
    }
    VLGlassSurface(VLGlassStyle.Pill) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            modifier = Modifier.padding(horizontal = 16.dp, vertical = 10.dp),
        ) {
            Icon(icon, contentDescription = null, tint = if (kind == "error") VLColor.danger else VLColor.white, modifier = Modifier.size(13.dp))
            Text(text, color = if (kind == "error") VLColor.danger else VLColor.white, fontSize = 12.sp)
        }
    }
}

/** EmptyState: reason icon, one muted line, one glass button that carries its own icon. */
@Composable
fun VLEmptyState(reason: String, message: String, actionTitle: String? = null, action: String = "explore", onAction: (() -> Unit)? = null) {
    val icon: ImageVector = when (reason) {
        "no-holdings" -> Icons.Filled.Wallet
        "no-activity" -> Icons.Filled.Schedule
        "all-clear" -> Icons.Filled.Inbox
        else -> Icons.Filled.Search
    }
    val actionIcon: ImageVector = if (action == "create") Icons.Filled.Add else Icons.Filled.Explore
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(12.dp),
        modifier = Modifier.padding(vertical = 24.dp),
    ) {
        Icon(icon, contentDescription = null, tint = VLColor.mute, modifier = Modifier.size(24.dp))
        Text(message, color = VLColor.mute, fontSize = 12.sp)
        if (actionTitle != null && onAction != null) {
            VLGlassSurface(VLGlassStyle.Pill) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    modifier = Modifier.padding(horizontal = 18.dp, vertical = 10.dp),
                ) {
                    Icon(actionIcon, contentDescription = null, tint = VLColor.white, modifier = Modifier.size(12.dp))
                    Text(actionTitle, color = VLColor.white, fontSize = 13.sp)
                }
            }
        }
    }
}

/** Skeleton: outlined glass rows with a square block and two bars. */
@Composable
fun VLSkeleton(rows: Int = 3) {
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        repeat(rows) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier
                    .border(1.dp, VLColor.line, RoundedCornerShape(VLRadius.large.dp))
                    .padding(8.dp),
            ) {
                Box(Modifier.size(34.dp).background(VLColor.line, RoundedCornerShape(8.dp)))
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Box(Modifier.width(110.dp).height(8.dp).background(VLColor.line, CircleShape))
                    Box(Modifier.width(64.dp).height(8.dp).background(VLColor.line, CircleShape))
                }
            }
        }
    }
}

/** Chip: filter pill with a leading icon; filled white when selected. */
@Composable
fun VLChip(title: String, icon: String = "tag", selected: Boolean = false) {
    val vector: ImageVector = when (icon) {
        "grid" -> Icons.Filled.GridView
        "image" -> Icons.Filled.Image
        "music" -> Icons.Filled.MusicNote
        else -> Icons.Filled.Sell
    }
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(5.dp),
        modifier = Modifier
            .background(if (selected) VLColor.white else VLColor.surface2, CircleShape)
            .border(1.dp, if (selected) Color.Transparent else VLColor.line, CircleShape)
            .padding(horizontal = 12.dp, vertical = 7.dp),
    ) {
        Icon(vector, contentDescription = null, tint = if (selected) VLColor.black else VLColor.white, modifier = Modifier.size(11.dp))
        Text(title, color = if (selected) VLColor.black else VLColor.white, fontSize = 12.sp)
    }
}
