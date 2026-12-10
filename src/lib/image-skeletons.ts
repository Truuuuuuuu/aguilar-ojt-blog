/**
 * Marks every <img> with `data-loaded` once it has loaded (or failed), so the
 * `skeleton` shimmer behind it can stop. `load`/`error` don't bubble, so we
 * listen in the capture phase on the document — one listener covers all
 * images, including ones rendered later by React.
 */
export function installImageSkeletons() {
  const mark = (event: Event) => {
    const target = event.target
    if (target instanceof HTMLImageElement) {
      target.setAttribute("data-loaded", "")
    }
  }
  document.addEventListener("load", mark, true)
  document.addEventListener("error", mark, true)
}
