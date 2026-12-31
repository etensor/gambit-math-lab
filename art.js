// Orthographic projection of a hyperbolic paraboloid with two families of grid curves.
export function illustration() {
  const project = (u, v) => [
    225 + 146 * u + 77 * v,
    116 + 28 * v - 28 * u + 69 * (v * v - u * u) - 24 * u * v,
  ]
  const point = (u, v) =>
    project(u, v)
      .map((x) => x.toFixed(1))
      .join(',')
  let mesh = ''
  const n = 36
  for (let j = -n; j < n; j++) {
    const row = (k) => Array.from({ length: n * 2 + 1 }, (_, i) => point(i / n - 1, k / n))
    const a = row(j),
      b = row(j + 1)
    const lines = a.map((p, i) => 'M' + p + 'L' + b[i]).join('')
    mesh +=
      '<polygon points="' +
      a.join(' ') +
      ' ' +
      b.reverse().join(' ') +
      '" fill="url(#sheet)" stroke="none"/><path d="M' +
      a.join('L') +
      lines +
      '"/>'
  }
  return `<svg aria-hidden="true" viewBox="0 0 450 224" class="art" fill="none">
 <defs><linearGradient id="sheet" gradientUnits="userSpaceOnUse" x1="70" x2="380" y1="35" y2="210">
 <stop stop-color="#ebf5ff"/><stop offset=".42" stop-color="#91b9ff"/><stop offset=".73" stop-color="#d7edff"/><stop offset="1" stop-color="#85adff"/>
 </linearGradient></defs>
 <g stroke="#527cca" stroke-width="1" stroke-dasharray="4 5"><path d="M20 163 427 70 M52 47 406 191 M225 10V219"/></g>
 <g stroke="#285ade" stroke-width=".75" opacity=".93">${mesh}</g>
 <path d="M225 116V12m-4 6 4-6 4 6 M225 116l183 75m-8 1 8-1-5-6 M225 116 20 163m5-5-5 5 7 2" stroke="#254796" stroke-width="1.1"/>
 <g fill="#264da5" font-size="17" font-family="Georgia" font-style="italic"><text x="234" y="19">z</text><text x="414" y="200">x</text><text x="11" y="177">y</text></g>
 <g fill="#174cd8" stroke="#fff" stroke-width="1.5"><circle cx="225" cy="116" r="4"/><circle cx="342" cy="164" r="4"/><circle cx="103" cy="144" r="4"/></g>
 </svg>`
}
