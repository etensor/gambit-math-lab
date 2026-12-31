import { rich } from './text.js'

export function experiment(id) {
  if (id !== 'linear-0') return ''
  return `<section class="experiment"><h3>Explore the eigenvectors</h3>
  <p>Rotate the blue unit vector. The orange vector is its image under ${rich('$A=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$')}. Find both directions where the vectors line up.</p>
  <svg viewBox="-160 -115 320 230" class="plot" role="img" aria-label="Vector and transformed vector on a coordinate grid">
  <defs><pattern id="grid" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" stroke="#bed0ea" fill="none"/></pattern></defs>
  <path fill="url(#grid)" d="M-150-100H150V100H-150Z"/>
  <path d="M-150 0H150 M0-100V100" stroke="#91a9ca"/>
  <path d="M-100 100 100-100 M-100-100 100 100" stroke="#889bc1" stroke-dasharray="3 4"/>
  <g id="vectors"></g></svg>
  <label for="angle">Direction <output id="degrees"></output></label>
  <input type="range" min="0" max="180" step="1" value="20" id="angle">
  <p id="observation" role="status"></p></section>`
}
export function observe() {
  const range = document.querySelector('#angle')
  if (!range) return
  const degree = Number(range.value)
  const t = (degree * Math.PI) / 180
  const x = Math.cos(t),
    y = Math.sin(t)
  const u = 3 * x + y,
    v = x + 3 * y
  const arrow = (a, b, color) => {
    const angle = (-Math.atan2(b, a) * 180) / Math.PI
    const length = 25 * Math.hypot(a, b)
    return `<g transform="rotate(${angle})" fill="${color}"><path d="M0 0H${length - 5}" stroke="${color}" stroke-width="3.5"/><path d="M${length} 0l-9-5v10Z"/></g>`
  }
  document.querySelector('#degrees').textContent = degree + '°'
  document.querySelector('#vectors').innerHTML = arrow(u, v, '#c25817') + arrow(x, y, '#2554dd')
  document.querySelector('#observation').textContent =
    Math.abs(x * v - y * u) < 1e-9
      ? `Aligned. The image is ${Math.round(Math.hypot(u, v))} times as long, so this is an eigenvector.`
      : `The image has length ${Math.hypot(u, v).toFixed(2)}. Its direction changed. Try the dashed diagonals.`
}
