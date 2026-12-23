using System;
using System.Numerics;
using Windows.UI.Composition;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Hosting;

namespace AetherMotion.Desktop
{
    /// <summary>
    /// GPU-compositor animation engine for Windows (.exe) WinUI 3 / Win32 apps.
    /// All animations run on the Windows.UI.Composition thread at 60-120 FPS.
    /// </summary>
    public static class AetherCompositor
    {
        /// <summary>
        /// Applies a spring-physics scale animation directly on the element's GPU Visual.
        /// </summary>
        public static void AnimateSpringScale(UIElement element, float targetScale, float dampingRatio = 0.65f)
        {
            Visual visual = ElementCompositionPreview.GetElementVisual(element);
            Compositor compositor = visual.Compositor;

            // Ensure scaling pivots from the center of the control
            visual.CenterPoint = new Vector3(
                (float)element.RenderSize.Width / 2f,
                (float)element.RenderSize.Height / 2f,
                0f);

            var spring = compositor.CreateSpringVector3Animation();
            spring.Target = nameof(Visual.Scale);
            spring.FinalValue = new Vector3(targetScale, targetScale, 1f);
            spring.DampingRatio = dampingRatio;
            spring.Period = TimeSpan.FromMilliseconds(60);

            visual.StartAnimation(nameof(Visual.Scale), spring);
        }

        /// <summary>
        /// Staggered entrance reveal (opacity + vertical slide) for desktop lists and cards.
        /// </summary>
        public static void RunStaggerReveal(UIElement element, int index, int staggerMs = 45, float offsetY = 24f)
        {
            Visual visual = ElementCompositionPreview.GetElementVisual(element);
            Compositor compositor = visual.Compositor;

            visual.Opacity = 0f;
            visual.Offset = new Vector3(0f, offsetY, 0f);

            var delay = TimeSpan.FromMilliseconds(index * staggerMs);
            var duration = TimeSpan.FromMilliseconds(380);
            var easeOut = compositor.CreateCubicBezierEasingFunction(
                new Vector2(0.16f, 1.0f),
                new Vector2(0.30f, 1.0f));

            var fadeAnim = compositor.CreateScalarKeyFrameAnimation();
            fadeAnim.InsertKeyFrame(1.0f, 1.0f, easeOut);
            fadeAnim.Duration = duration;
            fadeAnim.DelayTime = delay;

            var slideAnim = compositor.CreateVector3KeyFrameAnimation();
            slideAnim.InsertKeyFrame(1.0f, Vector3.Zero, easeOut);
            slideAnim.Duration = duration;
            slideAnim.DelayTime = delay;

            visual.StartAnimation(nameof(Visual.Opacity), fadeAnim);
            visual.StartAnimation(nameof(Visual.Offset), slideAnim);
        }

        /// <summary>
        /// Enables Implicit Animations so any programmatic Offset/Scale change animates smoothly.
        /// </summary>
        public static void EnableImplicitMotion(UIElement element)
        {
            Visual visual = ElementCompositionPreview.GetElementVisual(element);
            Compositor compositor = visual.Compositor;

            var implicitGroup = compositor.CreateImplicitAnimationCollection();

            var offsetAnim = compositor.CreateVector3KeyFrameAnimation();
            offsetAnim.Target = nameof(Visual.Offset);
            offsetAnim.InsertExpressionKeyFrame(1.0f, "this.FinalValue");
            offsetAnim.Duration = TimeSpan.FromMilliseconds(280);

            implicitGroup[nameof(Visual.Offset)] = offsetAnim;
            visual.ImplicitAnimations = implicitGroup;
        }
    }
}
