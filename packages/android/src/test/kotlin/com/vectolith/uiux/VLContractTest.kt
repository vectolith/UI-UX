package com.vectolith.uiux

import org.junit.Assert.assertEquals
import org.junit.Test

class VLContractTest {
    @Test
    fun buttonVariantsMatchSharedContract() {
        assertEquals(
            setOf("Primary", "Secondary", "Tertiary", "Destructive"),
            VLButtonVariant.entries.map { it.name }.toSet()
        )
    }

    @Test
    fun badgeTonesCoverSharedContract() {
        assertEquals(
            setOf("Neutral", "Info", "Success", "Warning", "Danger"),
            VLBadgeTone.entries.map { it.name }.toSet()
        )
    }

    @Test
    fun dialogSizesCoverExpectedVariants() {
        assertEquals(setOf("Small", "Medium", "Large", "Fullscreen"), VLDialogSize.entries.map { it.name }.toSet())
    }

    @Test
    fun tabOrientationsCoverSharedContract() {
        assertEquals(setOf("Horizontal", "Vertical"), VLTabOrientation.entries.map { it.name }.toSet())
    }

    @Test
    fun choiceOptionRetainsContractFields() {
        val option = VLChoiceOption("a", "Alpha", "a", enabled = false)
        assertEquals("Alpha", option.title)
        assertEquals(false, option.enabled)
    }

    @Test
    fun toastSeverityCoversFeedbackStates() {
        assertEquals(setOf("Info", "Success", "Warning", "Error"), VLToastSeverity.entries.map { it.name }.toSet())
    }

    @Test
    fun cardMaterialsMatchSharedContract() {
        assertEquals(
            setOf("Solid", "Elevated", "Glass"),
            VLCardMaterial.entries.map { it.name }.toSet()
        )
    }
}
