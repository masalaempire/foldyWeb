// Frames are rendered from the app's folding geometry, from 114° down to 74°.
const model = document.querySelector('.model')
const mac = document.querySelector('#mac')
let frame = 6
let drag
const frames = []
function load(i) {
  if (!frames[i]) {
    const img = new Image()
    img.onload = () => { if (i === frame) mac.src = img.src }
    img.src = 'media/lid-' + i + '.webp'
    frames[i] = img
  }
  return frames[i]
}
function prepare() {
  for (let i = 0; i <= 24; i++) load(i)
}
function show(i) {
  frame = Math.min(24, Math.max(0, Math.round(i)))
  const img = load(frame)
  if (img.complete && img.naturalWidth) mac.src = img.src
  const angle = Math.round(114 - frame * 40 / 24)
  model.setAttribute('aria-valuenow', angle)
  model.setAttribute('aria-valuetext', angle + ' degrees')
}
model.addEventListener('pointerenter', prepare, {once:true})
model.addEventListener('focus', prepare, {once:true})
model.addEventListener('pointerdown', e => {
  if (e.button !== 0 || !e.isPrimary) return
  model.setPointerCapture(e.pointerId)
  drag = {y:e.clientY, i:frame, id:e.pointerId}
  prepare()
})
model.addEventListener('pointermove', e => {
  if (drag?.id !== e.pointerId) return
  show(drag.i + (e.clientY - drag.y) * 60 / model.clientHeight)
})
model.addEventListener('lostpointercapture', () => { drag = null })
model.addEventListener('keydown', e => {
  const positions = {ArrowUp:frame-1, ArrowRight:frame-1, ArrowDown:frame+1,
    ArrowLeft:frame+1, Home:24, End:0, PageDown:frame+6, PageUp:frame-6}
  if (Object.hasOwn(positions, e.key)) {
    e.preventDefault()
    show(positions[e.key])
  }
})

const dialog = document.querySelector('dialog')
const player = dialog.querySelector('video')
document.querySelector('.watch').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return
  event.preventDefault()
  dialog.showModal()
  player.play().catch(() => {})
})
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = event => { if (event.target === dialog) dialog.close() }
dialog.onclose = () => { player.pause(); player.currentTime = 0 }

const art = document.querySelector('.art')
const choices = document.querySelectorAll('.choices details')
for (const item of choices) {
  item.addEventListener('toggle', () => {
    if (!item.open) return
    for (const other of choices) if (other !== item) other.open = false
    art.dataset.picture = item.dataset.picture
    art.querySelector('img').src = 'media/feature-' + item.dataset.picture + '.webp'
  })
}
function revealAnswer() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('.faq details')) target.open = true
}
window.addEventListener('hashchange', revealAnswer)
revealAnswer()
// Open an answer even if its fragment is already in the address bar.
for (const link of document.querySelectorAll('a[href="#install"], a[href="#compatibility"]')) {
  link.addEventListener('click', () => { document.querySelector(link.hash).open = true })
}
