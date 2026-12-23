package dev.aethermotion.core

import kotlin.math.abs
import kotlin.math.min

data class AetherSpringConfig(
    val stiffness: Float,
    val damping: Float,
    val mass: Float = 1.0f
)

data class AetherSpringState(
    val value: Float,
    val velocity: Float,
    val settled: Boolean
)

object AetherSprings {
    val Snappy = AetherSpringConfig(stiffness = 420f, damping = 30f, mass = 1.0f)
    val Bouncy = AetherSpringConfig(stiffness = 300f, damping = 15f, mass = 1.0f)
    val Smooth = AetherSpringConfig(stiffness = 200f, damping = 26f, mass = 1.0f)
    val Heavy  = AetherSpringConfig(stiffness = 180f, damping = 28f, mass = 1.8f)
    val Gentle = AetherSpringConfig(stiffness = 120f, damping = 20f, mass = 1.0f)
}

/**
 * Advances a damped harmonic oscillator by [dtSeconds].
 * Matches the AetherMotion cross-platform physics specification.
 */
fun stepSpring(
    current: Float,
    target: Float,
    velocity: Float,
    dtSeconds: Float,
    config: AetherSpringConfig,
    precision: Float = 0.001f
): AetherSpringState {
    val dt = min(dtSeconds, 0.064f)
    val displacement = current - target
    val springForce = -config.stiffness * displacement
    val dampingForce = -config.damping * velocity
    val acceleration = (springForce + dampingForce) / config.mass

    val nextVelocity = velocity + acceleration * dt
    val nextValue = current + nextVelocity * dt

    val isSettled = abs(nextVelocity) < precision && abs(target - nextValue) < precision
    return if (isSettled) {
        AetherSpringState(value = target, velocity = 0f, settled = true)
    } else {
        AetherSpringState(value = nextValue, velocity = nextVelocity, settled = false)
    }
}
