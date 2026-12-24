/** Runs `start` once the page has painted and the browser has a free moment. Returns a cancel function. */
export function whenIdle(start: () => void) {
  if ("requestIdleCallback" in window) {
    const id = requestIdleCallback(start, { timeout: 1500 });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(start, 300); // Safari
  return () => clearTimeout(id);
}
