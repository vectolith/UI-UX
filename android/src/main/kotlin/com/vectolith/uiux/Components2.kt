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
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material3.Icon
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** Floating composer capsule the size of a search bar: glass surface, attachment button, input, send button. */
@Composable
fun VLTextField(
    placeholder: String,
    value: String,
    onValueChange: (String) -> Unit,
    onAttach: (() -> Unit)? = null,
    onSend: (() -> Unit)? = null,
) {
    VLGlassSurface(VLGlassStyle.Pill, Modifier.fillMaxWidth()) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            modifier = Modifier.padding(6.dp),
        ) {
            Box(
                Modifier.size(36.dp).clip(CircleShape)
                    .background(Color(0x14FFFFFF)),
                contentAlignment = Alignment.Center,
            ) {
                Icon(Icons.Filled.Add, contentDescription = "Attach", tint = VLColor.mute)
            }
            BasicTextField(
                value = value,
                onValueChange = onValueChange,
                modifier = Modifier.weight(1f),
                textStyle = TextStyle(color = VLColor.white, fontSize = 14.sp),
                decorationBox = { inner ->
                    if (value.isEmpty()) Text(placeholder, color = VLColor.mute, fontSize = 14.sp)
                    inner()
                },
            )
            Box(
                Modifier.size(36.dp).clip(CircleShape).background(VLColor.white),
                contentAlignment = Alignment.Center,
            ) {
                Icon(Icons.Filled.ArrowUpward, contentDescription = "Send", tint = VLColor.black)
            }
        }
    }
}

/** On/off switch in the black and white palette. */
@Composable
fun VLToggle(label: String, checked: Boolean, onCheckedChange: (Boolean) -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Text(label, color = VLColor.white, fontSize = 13.sp)
        Switch(checked = checked, onCheckedChange = onCheckedChange)
    }
}

/** Row of tabs with an underline marking the active one. */
@Composable
fun VLSegmentedTabs(items: List<String>, selected: Int, onSelect: (Int) -> Unit) {
    Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        items.forEachIndexed { index, title ->
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(title, color = if (index == selected) VLColor.white else VLColor.mute, fontSize = 13.sp)
                Box(
                    Modifier.padding(top = 8.dp).size(width = 24.dp, height = 2.dp)
                        .background(if (index == selected) VLColor.white else Color.Transparent)
                )
            }
        }
    }
}

/** Floating Liquid Glass pill of destinations with one active item. */
@Composable
fun VLBottomNav(items: List<String>, selected: Int, onSelect: (Int) -> Unit) {
    VLGlassSurface(VLGlassStyle.Pill) {
        Row(horizontalArrangement = Arrangement.spacedBy(4.dp), modifier = Modifier.padding(6.dp)) {
            items.forEachIndexed { index, title ->
                Box(
                    Modifier
                        .clip(CircleShape)
                        .background(if (index == selected) Color(0x1AFFFFFF) else Color.Transparent)
                        .padding(horizontal = 14.dp, vertical = 8.dp)
                ) {
                    Text(title, color = if (index == selected) VLColor.white else VLColor.mute, fontSize = 10.sp)
                }
            }
        }
    }
}

/** Pixel-mosaic avatar: a circle holding a blocky letter built from 5x5 cells. */
@Composable
fun VLAvatar(initial: String, size: Int = 32) {
    val letter = initial.take(1).uppercase()
    val code = letter.firstOrNull()?.code ?: 65
    val cell = (size * 0.12f)
    Box(
        Modifier.size(size.dp).clip(CircleShape).background(VLColor.surface2)
            .border(1.dp, VLColor.line, CircleShape),
        contentAlignment = Alignment.Center,
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(cell.dp * 0.25f)) {
            repeat(5) { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(cell.dp * 0.25f)) {
                    repeat(5) { col ->
                        val on = row == 0 || row == 4 || col == 0 || col == 4 ||
                            ((code shr ((row * 5 + col) % 7)) and 1) == 1
                        Box(
                            Modifier.size(cell.dp)
                                .background(if (on) VLColor.white.copy(alpha = 0.9f) else Color.Transparent)
                        )
                    }
                }
            }
        }
        Text(letter, color = VLColor.white, fontSize = (size * 0.42).sp, fontWeight = FontWeight.Bold)
    }
}

/** Small count or status pill over a dark edge. */
@Composable
fun VLBadge(text: String, danger: Boolean = false) {
    Box(
        Modifier.clip(CircleShape).background(VLColor.surface2)
            .border(1.dp, VLColor.line, CircleShape)
            .padding(horizontal = 6.dp, vertical = 2.dp)
    ) {
        Text(text, color = if (danger) VLColor.danger else VLColor.white, fontSize = 10.sp)
    }
}
