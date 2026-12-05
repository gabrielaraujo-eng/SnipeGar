const ui = document.querySelector('#ui')
const controls = document.createElement('div')
controls.className = 'mobile-controls'
controls.innerHTML = `<div class="mobile-stick"><button data-key="KeyW">▲</button><div><button data-key="KeyA">◀</button><button data-key="KeyS">▼</button><button data-key="KeyD">▶</button></div></div><div class="mobile-look"><span>ARRASTE PARA MIRAR</span></div><button class="mobile-fire">DISPARAR</button>`
ui.append(controls)
const press = code => window.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true }))
const release = code => window.dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true }))
controls.querySelectorAll('[data-key]').forEach(button => {
  const code = button.dataset.key
  const start = event => { event.preventDefault(); button.classList.add('pressed'); press(code) }
  const end = event => { event.preventDefault(); button.classList.remove('pressed'); release(code) }
  button.addEventListener('touchstart', start, { passive: false }); button.addEventListener('touchend', end, { passive: false }); button.addEventListener('touchcancel', end, { passive: false })
})
controls.querySelector('.mobile-fire').addEventListener('touchstart', event => { event.preventDefault(); window.__game?.shoot?.() }, { passive: false })
const look = controls.querySelector('.mobile-look')
let lastX = 0, lastY = 0
look.addEventListener('touchstart', event => { event.preventDefault(); const touch = event.touches[0]; lastX = touch.clientX; lastY = touch.clientY }, { passive: false })
look.addEventListener('touchmove', event => { event.preventDefault(); const touch = event.touches[0]; const movementX = touch.clientX - lastX; const movementY = touch.clientY - lastY; lastX = touch.clientX; lastY = touch.clientY; window.dispatchEvent(new MouseEvent('mousemove', { movementX, movementY })) }, { passive: false })
look.addEventListener('touchend', event => { event.preventDefault() }, { passive: false })
