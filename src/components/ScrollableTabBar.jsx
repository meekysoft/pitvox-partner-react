/**
 * Horizontal scroller for tab/pill bars that can outgrow the viewport.
 *
 * A hotlap round can carry 50+ practice cycles, so its pill bar always
 * overflows. A bare `overflow-x: auto` is only usable with a trackpad or a
 * touch screen: on Windows with a wheel mouse there is nothing to grab and the
 * wheel scrolls the page instead. This wraps the bar with three affordances:
 *
 *   - chevron buttons at whichever edge still has content beyond it
 *   - vertical wheel mapped to horizontal scroll while inside the bar
 *   - a visible (thin, themed) scrollbar
 *
 * The active tab is also kept in view whenever `scrollKey` changes.
 */

import { useCallback, useEffect, useRef, useState } from 'react'

/** Slack in px — sub-pixel layout means scrollLeft never lands exactly on max. */
const EDGE_EPSILON = 1

/**
 * @param {object} props
 * @param {import('react').ReactNode} props.children - the tab bar itself
 * @param {string} [props.className] - class on the positioning wrapper
 * @param {string} [props.viewportClassName] - class on the scrolling element
 * @param {*} [props.scrollKey] - changes to this scroll the active tab into view
 * @param {string} [props.label] - accessible name stem for the arrow buttons
 */
export function ScrollableTabBar({ children, className, viewportClassName, scrollKey, label = 'tabs' }) {
  const viewportRef = useRef(null)
  const [overflow, setOverflow] = useState({ left: false, right: false })

  const measure = useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const left = el.scrollLeft > EDGE_EPSILON
    const right = el.scrollLeft < max - EDGE_EPSILON
    // Fires on every scroll frame, so only re-render when an edge flips.
    setOverflow((prev) => (prev.left === left && prev.right === right ? prev : { left, right }))
  }, [])

  // Track how much room is left in each direction: on scroll, on resize of the
  // viewport, and on resize of the bar inside it (tabs arriving asynchronously).
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    measure()
    el.addEventListener('scroll', measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    for (const child of el.children) observer.observe(child)
    return () => {
      el.removeEventListener('scroll', measure)
      observer.disconnect()
    }
  }, [measure, children])

  // Map the vertical wheel onto horizontal scroll. Only swallow the event while
  // the bar can still move that way, so a wheel over a bar already at its end
  // scrolls the page as the user expects. Trackpad horizontal gestures already
  // work natively and are left alone.
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    function onWheel(e) {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      if (e.deltaY < 0 && el.scrollLeft <= EDGE_EPSILON) return
      if (e.deltaY > 0 && el.scrollLeft >= max - EDGE_EPSILON) return
      e.preventDefault()
      el.scrollLeft = Math.max(0, Math.min(max, el.scrollLeft + e.deltaY))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  // Keep the active tab visible. Scrolled by hand rather than scrollIntoView,
  // which would also scroll the page vertically to reach the bar.
  useEffect(() => {
    const el = viewportRef.current
    if (!el || scrollKey == null) return
    const active = el.querySelector('[data-tab-active="true"]')
    if (!active) return
    const tab = active.getBoundingClientRect()
    const box = el.getBoundingClientRect()
    const margin = 32 // clear the overlaid chevron
    if (tab.left < box.left + margin) {
      el.scrollLeft -= box.left + margin - tab.left
    } else if (tab.right > box.right - margin) {
      el.scrollLeft += tab.right - (box.right - margin)
    }
  }, [scrollKey])

  const nudge = useCallback((direction) => {
    const el = viewportRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }, [])

  return (
    <div className={`pvx-tabscroll ${className || ''}`}>
      {overflow.left && (
        <button
          type="button"
          className="pvx-tabscroll-arrow pvx-tabscroll-arrow--left"
          aria-label={`Scroll ${label} left`}
          onClick={() => nudge(-1)}
        >
          <ChevronIcon direction="left" />
        </button>
      )}
      <div ref={viewportRef} className={`pvx-tabscroll-viewport ${viewportClassName || ''}`}>
        {children}
      </div>
      {overflow.right && (
        <button
          type="button"
          className="pvx-tabscroll-arrow pvx-tabscroll-arrow--right"
          aria-label={`Scroll ${label} right`}
          onClick={() => nudge(1)}
        >
          <ChevronIcon direction="right" />
        </button>
      )}
    </div>
  )
}

function ChevronIcon({ direction }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points={direction === 'left' ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
    </svg>
  )
}
