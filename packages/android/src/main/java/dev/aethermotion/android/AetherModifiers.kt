package dev.aethermotion.android

import androidx.compose.animation.core.*
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import dev.aethermotion.core.AetherSpringConfig
import dev.aethermotion.core.AetherSprings
import kotlinx.coroutines.delay

/**
 * Tactile spring press micro-interaction for Jetpack Compose.
 * Uses graphicsLayer to bypass recomposition and animate directly on the GPU render node.
 */
fun Modifier.aetherPress(
    scaleDown: Float = 0.94f,
    config: AetherSpringConfig = AetherSprings.Snappy,
    onClick: () -> Unit = {}
): Modifier = composed {
    var pressed by remember { mutableStateOf(false) }
    val scale by animateFloatAsState(
        targetValue = if (pressed) scaleDown else 1f,
        animationSpec = spring(
            stiffness = config.stiffness,
            dampingRatio = config.damping / (2f * kotlin.math.sqrt(config.stiffness * config.mass))
        ),
        label = "aetherPressScale"
    )

    this
        .graphicsLayer {
            scaleX = scale
            scaleY = scale
        }
        .pointerInput(Unit) {
            detectTapGestures(
                onPress = {
                    pressed = true
                    tryAwaitRelease()
                    pressed = false
                },
                onTap = { onClick() }
            )
        }
}

/**
 * Staggered entrance reveal (fade + upward slide) for lists, cards, and grids.
 */
fun Modifier.aetherReveal(
    index: Int = 0,
    staggerMs: Long = 45L,
    offsetY: Float = 40f
): Modifier = composed {
    var visible by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) {
        delay(index * staggerMs)
        visible = true
    }

    val alpha by animateFloatAsState(
        targetValue = if (visible) 1f else 0f,
        animationSpec = tween(durationMillis = 360, easing = FastOutSlowInEasing),
        label = "aetherRevealAlpha"
    )
    val translationY by animateFloatAsState(
        targetValue = if (visible) 0f else offsetY,
        animationSpec = spring(stiffness = 220f, dampingRatio = 0.85f),
        label = "aetherRevealY"
    )

    this.graphicsLayer {
        this.alpha = alpha
        this.translationY = translationY
    }
}

/**
 * Physics-damped horizontal error shake triggered when [triggerKey] increments.
 */
fun Modifier.aetherShake(triggerKey: Int): Modifier = composed {
    val offsetX = remember { Animatable(0f) }

    LaunchedEffect(triggerKey) {
        if (triggerKey > 0) {
            val amplitudes = listOf(-18f, 16f, -12f, 8f, -4f, 0f)
            for (target in amplitudes) {
                offsetX.animateTo(
                    targetValue = target,
                    animationSpec = tween(durationMillis = 45, easing = LinearEasing)
                )
            }
        }
    }

    this.graphicsLayer {
        translationX = offsetX.value
    }
}
