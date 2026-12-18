import { useEffect, useRef, useState } from 'react'

/**
 * The faceted core, two rings, five satellites and floating shards from the
 * design. three.js is loaded only in the browser, after the page is
 * interactive, so it never delays the first paint or the prerendered HTML.
 * The scene stops drawing while it is off screen or the tab is hidden.
 */
export default function Orbit3D({ accent, children }) {
  const holder = useRef(null)
  const api = useRef(null)
  const latest = useRef(accent)
  latest.current = accent
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let disposed = false
    let cleanup = () => {}

    import('three')
      .then((THREE) => {
        if (disposed || !holder.current) return
        cleanup = build(THREE, holder.current, api)
        api.current?.setAccent(latest.current)
      })
      .catch(() => setFailed(true))

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  useEffect(() => {
    api.current?.setAccent(accent)
  }, [accent])

  return (
    <div
      ref={holder}
      className="tile3d"
      role="img"
      aria-label="Interactive 3D Blyskode mark. Drag to rotate."
    >
      {children}
      {failed && (
        <p className="mono" style={{ position: 'absolute', inset: 'auto 20px 96px', fontSize: 12, color: '#9aa3b2' }}>
          3D preview unavailable in this browser. The rest of the page works as normal.
        </p>
      )}
    </div>
  )
}

function build(THREE, holder, api) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  } catch {
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.domElement.setAttribute('aria-hidden', 'true')
  holder.insertBefore(renderer.domElement, holder.firstChild)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
  camera.position.set(0, 0.4, 9.2)

  scene.add(new THREE.AmbientLight(0xffffff, 0.55))
  const key = new THREE.DirectionalLight(0xffffff, 1.6)
  key.position.set(4, 6, 6)
  scene.add(key)
  const rim = new THREE.PointLight(0x00c2e8, 26, 30)
  rim.position.set(-5, -2, 3)
  scene.add(rim)
  const fill = new THREE.PointLight(0xff5c39, 10, 30)
  fill.position.set(5, -4, 2)
  scene.add(fill)

  const group = new THREE.Group()
  scene.add(group)

  // Central faceted core inside a wire shell
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.55, 0),
    new THREE.MeshPhysicalMaterial({
      color: 0x0a1626,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.25,
      flatShading: true,
    }),
  )
  group.add(core)
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x00c2e8,
    wireframe: true,
    transparent: true,
    opacity: 0.5,
  })
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.72, 1), wireMat)
  group.add(wire)

  // Orbit rings
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x00c2e8,
    metalness: 0.7,
    roughness: 0.25,
    emissive: 0x00333d,
  })
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.045, 16, 140), ringMat)
  ring1.rotation.x = Math.PI / 2.35
  group.add(ring1)
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.95, 0.028, 16, 140),
    new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.85, roughness: 0.2 }),
  )
  ring2.rotation.x = Math.PI / 1.75
  ring2.rotation.y = 0.5
  group.add(ring2)

  // Orbiting satellites
  const satGeo = new THREE.SphereGeometry(0.17, 24, 24)
  const sats = [0x00c2e8, 0xffffff, 0xff5c39, 0x2f6bff, 0xc8f04a].map((color, i) => {
    const s = new THREE.Mesh(
      satGeo,
      new THREE.MeshStandardMaterial({ color, metalness: 0.4, roughness: 0.25, emissive: 0x111111 }),
    )
    s.userData = { r: 2.55 + (i % 2) * 0.42, speed: 0.55 + i * 0.14, phase: i * 1.26, tilt: (i - 2) * 0.32 }
    group.add(s)
    return s
  })

  // Floating shards, placed the same way on every load
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0x9fdcef,
    metalness: 0.6,
    roughness: 0.3,
    transparent: true,
    opacity: 0.85,
  })
  const shards = Array.from({ length: 9 }, () => {
    const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.13 + rand() * 0.14), shardMat)
    sh.position.set((rand() - 0.5) * 6.4, (rand() - 0.5) * 4.6, (rand() - 0.5) * 2.4 - 0.6)
    sh.userData = { baseY: sh.position.y, sp: 0.6 + rand(), ph: rand() * 6.28 }
    scene.add(sh)
    return sh
  })

  // Soft particles
  const count = 260
  const pos = new Float32Array(count * 3)
  for (let k = 0; k < count; k++) {
    pos[k * 3] = (rand() - 0.5) * 11
    pos[k * 3 + 1] = (rand() - 0.5) * 7
    pos[k * 3 + 2] = (rand() - 0.5) * 4 - 1.5
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const dot = document.createElement('canvas')
  dot.width = dot.height = 64
  const g2 = dot.getContext('2d')
  const grad = g2.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g2.fillStyle = grad
  g2.fillRect(0, 0, 64, 64)
  const dotTexture = new THREE.CanvasTexture(dot)
  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.09,
      map: dotTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      color: 0xbfe9f7,
    }),
  )
  scene.add(points)

  const setAccent = (hex) => {
    if (hex == null) return
    wireMat.color.setHex(hex)
    ringMat.color.setHex(hex)
    rim.color.setHex(hex)
    ringMat.emissive.setHex(hex).multiplyScalar(0.18)
    if (!running) renderer.render(scene, camera)
  }

  const small = () => holder.clientWidth < 520
  const resize = () => {
    const w = holder.clientWidth
    const h = holder.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const s = small() ? 0.82 : 1
    group.scale.set(s, s, s)
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(holder)

  // Drag to spin, with a little parallax towards the pointer
  const idleSpin = reduced ? 0 : 0.006
  let dragging = false
  let px = 0
  let py = 0
  let velY = idleSpin
  let rotX = 0.18
  let rotY = -0.4
  let targetPX = 0
  let targetPY = 0
  let parX = 0
  let parY = 0

  const onDown = (e) => {
    dragging = true
    px = e.clientX
    py = e.clientY
    holder.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    const r = holder.getBoundingClientRect()
    targetPX = (e.clientX - r.left) / r.width - 0.5
    targetPY = (e.clientY - r.top) / r.height - 0.5
    if (!dragging) return
    velY = (e.clientX - px) * 0.0009
    rotY += (e.clientX - px) * 0.009
    rotX = Math.max(-1.1, Math.min(1.1, rotX + (e.clientY - py) * 0.007))
    px = e.clientX
    py = e.clientY
    if (!running) frame()
  }
  const onUp = () => {
    dragging = false
  }
  holder.addEventListener('pointerdown', onDown)
  holder.addEventListener('pointermove', onMove)
  holder.addEventListener('pointerup', onUp)
  holder.addEventListener('pointercancel', onUp)

  const clock = new THREE.Timer()
  let t = 0
  const frame = () => {
    if (!reduced) {
      clock.update()
      t = clock.getElapsed()
    }
    if (!dragging) {
      rotY += velY
      velY += (idleSpin - velY) * 0.02
    }
    parX += (targetPX - parX) * 0.045
    parY += (targetPY - parY) * 0.045
    group.rotation.y = rotY + parX * 0.5
    group.rotation.x = rotX + parY * 0.35
    group.position.y = (small() ? 0.75 : 0.55) + Math.sin(t * 1.15) * 0.13
    core.rotation.y = t * 0.22
    core.rotation.x = Math.sin(t * 0.4) * 0.18
    wire.rotation.y = -t * 0.13
    wire.rotation.z = t * 0.05
    ring1.rotation.z = t * 0.28
    ring2.rotation.z = -t * 0.18
    for (const s of sats) {
      const u = s.userData
      const a = t * u.speed + u.phase
      s.position.set(
        Math.cos(a) * u.r,
        Math.sin(a) * u.r * Math.sin(u.tilt) + Math.sin(t * 1.4 + u.phase) * 0.12,
        Math.sin(a) * u.r * Math.cos(u.tilt) * 0.55,
      )
    }
    for (const sh of shards) {
      sh.position.y = sh.userData.baseY + Math.sin(t * sh.userData.sp + sh.userData.ph) * 0.22
      sh.rotation.y = t * 0.7 + sh.userData.ph
      sh.rotation.x = t * 0.45
    }
    points.rotation.y = t * 0.02
    renderer.render(scene, camera)
  }

  // Draw only while the tile is on screen and the tab is visible. With
  // reduced motion it draws once and then only when dragged.
  let running = false
  let raf = 0
  let visible = false
  const loop = () => {
    frame()
    raf = requestAnimationFrame(loop)
  }
  const sync = () => {
    const should = visible && !document.hidden && !reduced
    if (should && !running) {
      running = true
      loop()
    } else if (!should && running) {
      running = false
      cancelAnimationFrame(raf)
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  io.observe(holder)
  document.addEventListener('visibilitychange', sync)
  frame()

  api.current = { setAccent }

  return () => {
    running = false
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', sync)
    holder.removeEventListener('pointerdown', onDown)
    holder.removeEventListener('pointermove', onMove)
    holder.removeEventListener('pointerup', onUp)
    holder.removeEventListener('pointercancel', onUp)
    api.current = null
    scene.traverse((obj) => {
      obj.geometry?.dispose()
      obj.material?.dispose()
    })
    dotTexture.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
