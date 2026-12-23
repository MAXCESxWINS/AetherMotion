using System;

namespace AetherMotion.Core
{
    public readonly record struct AetherSpringConfig(float Stiffness, float Damping, float Mass = 1.0f);

    public readonly record struct AetherSpringState(float Value, float Velocity, bool Settled);

    public static class AetherSprings
    {
        public static readonly AetherSpringConfig Snappy = new(420f, 30f, 1.0f);
        public static readonly AetherSpringConfig Bouncy = new(300f, 15f, 1.0f);
        public static readonly AetherSpringConfig Smooth = new(200f, 26f, 1.0f);
        public static readonly AetherSpringConfig Heavy  = new(180f, 28f, 1.8f);
        public static readonly AetherSpringConfig Gentle = new(120f, 20f, 1.0f);
    }

    public static class AetherPhysics
    {
        /// <summary>
        /// Advances a damped harmonic oscillator by dtSeconds.
        /// Matches the AetherMotion cross-platform physics specification.
        /// </summary>
        public static AetherSpringState StepSpring(
            float current,
            float target,
            float velocity,
            float dtSeconds,
            AetherSpringConfig config,
            float precision = 0.001f)
        {
            float dt = MathF.Min(dtSeconds, 0.064f);
            float displacement = current - target;
            float springForce = -config.Stiffness * displacement;
            float dampingForce = -config.Damping * velocity;
            float acceleration = (springForce + dampingForce) / config.Mass;

            float nextVelocity = velocity + acceleration * dt;
            float nextValue = current + nextVelocity * dt;

            bool settled = MathF.Abs(nextVelocity) < precision &&
                           MathF.Abs(target - nextValue) < precision;

            return settled
                ? new AetherSpringState(target, 0f, true)
                : new AetherSpringState(nextValue, nextVelocity, false);
        }
    }
}
