import '@testing-library/jest-dom/vitest'

// Polyfill requestAnimationFrame for jsdom charts/animations
if (!globalThis.requestAnimationFrame) {
  globalThis.requestAnimationFrame = (cb: FrameRequestCallback) => setTimeout(cb, 0)
}
