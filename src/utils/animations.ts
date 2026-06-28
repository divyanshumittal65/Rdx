import gsap from 'gsap'

// Stagger animation for list items
export const staggerReveal = (targets: gsap.TweenTarget, delay = 0) => {
  return gsap.to(targets, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    delay: delay,
    stagger: 0.08,
    ease: 'power2.out',
  })
}

// Fade in animation
export const fadeIn = (target: gsap.TweenTarget, duration = 0.4) => {
  gsap.set(target, { opacity: 0 })
  return gsap.to(target, {
    opacity: 1,
    duration: duration,
    ease: 'power2.out',
  })
}

// Scale animation
export const scaleIn = (target: gsap.TweenTarget, duration = 0.4) => {
  gsap.set(target, { scale: 0.95, opacity: 0 })
  return gsap.to(target, {
    scale: 1,
    opacity: 1,
    duration: duration,
    ease: 'back.out',
  })
}

// Slide animation
export const slideInUp = (target: gsap.TweenTarget, duration = 0.5) => {
  gsap.set(target, { y: 20, opacity: 0 })
  return gsap.to(target, {
    y: 0,
    opacity: 1,
    duration: duration,
    ease: 'power2.out',
  })
}

// Hover scale effect
export const hoverScale = (
  element: HTMLElement | null,
  scale = 1.02,
  duration = 0.3
) => {
  if (!element) return

  element.addEventListener('mouseenter', () => {
    gsap.to(element, {
      scale: scale,
      duration: duration,
      ease: 'power2.out',
    })
  })

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      scale: 1,
      duration: duration,
      ease: 'power2.out',
    })
  })
}

// Count animation for numbers
export const countUp = (
  element: HTMLElement | null,
  target: number,
  duration = 0.8
) => {
  if (!element) return

  const obj = { value: 0 }
  gsap.to(obj, {
    value: target,
    duration: duration,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = Math.floor(obj.value).toString()
    },
  })
}

// Delete card animation
export const slideOutLeft = (target: gsap.TweenTarget, duration = 0.3) => {
  return gsap.to(target, {
    x: -300,
    opacity: 0,
    duration: duration,
    ease: 'power2.in',
  })
}

// Modal backdrop
export const backdropFade = (
  target: gsap.TweenTarget,
  show: boolean,
  duration = 0.3
) => {
  return gsap.to(target, {
    opacity: show ? 1 : 0,
    pointerEvents: show ? 'auto' : 'none',
    duration: duration,
    ease: 'power2.inOut',
  })
}

// Modal scale
export const modalScale = (
  target: gsap.TweenTarget,
  show: boolean,
  duration = 0.3
) => {
  if (show) {
    gsap.set(target, { scale: 0.95, opacity: 0 })
    return gsap.to(target, {
      scale: 1,
      opacity: 1,
      duration: duration,
      ease: 'back.out',
    })
  } else {
    return gsap.to(target, {
      scale: 0.95,
      opacity: 0,
      duration: duration,
      ease: 'back.in',
    })
  }
}
