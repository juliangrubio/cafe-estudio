// Escena 3D de Café Estudio: una taza de café vista desde arriba junto a una Biblia abierta.
// Todo es procedural (sin modelos ni texturas externas), así carga rápido y funciona sin conexión.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const lerp = (a, b, t) => a + (b - a) * t
const clamp01 = (x) => Math.min(1, Math.max(0, x))
const rawColor = (hex) => new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace) // sin conversión: los shaders escriben sRGB directo

const OUTER = [[0, 0], [0.35, 0], [0.5, 0.1], [0.78, 0.45], [1.0, 0.95], [1.06, 1.3]]
const INNER = [[0.99, 1.28], [0.93, 0.95], [0.72, 0.45], [0.45, 0.22], [0, 0.18]]

const v2 = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y))

function cupProfile() {
  const outer = new THREE.SplineCurve(v2(OUTER)).getPoints(36)
  const rim = v2([[1.06, 1.31], [1.03, 1.335], [0.995, 1.315]])
  const inner = new THREE.SplineCurve(v2(INNER)).getPoints(30)
  return { points: [...outer, ...rim, ...inner], inner }
}

/** Radio interior de la taza a una altura dada. */
function innerRadiusAt(inner, y) {
  for (let i = 0; i < inner.length - 1; i++) {
    const a = inner[i]
    const b = inner[i + 1]
    if (y <= a.y && y >= b.y) return lerp(b.x, a.x, (y - b.y) / (a.y - b.y || 1))
  }
  return inner[0].x
}

function blobShadow() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(64, 64, 6, 64, 64, 62)
  grad.addColorStop(0, 'rgba(0,0,0,.62)')
  grad.addColorStop(0.55, 'rgba(0,0,0,.3)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function pageTexture(seed) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 720
  const g = c.getContext('2d')
  g.fillStyle = '#F3EAD3'
  g.fillRect(0, 0, 512, 720)
  let s = seed
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  g.fillStyle = 'rgba(70,52,34,.55)'
  g.fillRect(70, 72, 150 + rand() * 80, 14)
  g.fillStyle = 'rgba(120,88,48,.7)'
  g.fillRect(70, 118, 46, 46)
  g.fillStyle = 'rgba(70,52,34,.32)'
  let y = 124
  for (let i = 0; i < 26; i++) {
    const x = i < 3 ? 134 : 70
    const w = i % 7 === 6 ? 150 + rand() * 120 : 330 + rand() * 40 - (x - 70)
    g.fillRect(x, y, w, 7)
    y += 22 + (i % 7 === 6 ? 14 : 0)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function makeBook(disposables) {
  const book = new THREE.Group()
  const W = 1.12
  const D = 1.62
  const top = (x) => 0.26 + 0.1 * (1 - Math.exp(-x * 3.4))

  const leather = new THREE.MeshStandardMaterial({ color: '#4A3020', roughness: 0.62, metalness: 0.05 })
  const paper = new THREE.MeshStandardMaterial({ color: '#EFE4CB', roughness: 0.92 })
  const gilt = new THREE.MeshStandardMaterial({ color: '#C79A4B', roughness: 0.35, metalness: 0.7 })
  disposables.push(leather, paper, gilt)

  const cover = new THREE.Mesh(new THREE.BoxGeometry(W * 2 + 0.2, 0.12, D + 0.16), leather)
  cover.position.y = 0.06
  book.add(cover)

  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.lineTo(0, top(0))
  for (let i = 1; i <= 22; i++) shape.lineTo((W * i) / 22, top((W * i) / 22))
  shape.lineTo(W, 0)
  shape.closePath()
  const blockGeo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: false })
  blockGeo.translate(0, 0, -D / 2)
  disposables.push(blockGeo)

  const sheetGeo = new THREE.PlaneGeometry(W, D, 22, 1)
  sheetGeo.rotateX(-Math.PI / 2)
  sheetGeo.translate(W / 2, 0, 0)
  const pos = sheetGeo.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, top(pos.getX(i)) + 0.004)
  sheetGeo.computeVertexNormals()
  disposables.push(sheetGeo)

  ;[1, -1].forEach((side, i) => {
    const page = new THREE.Group()
    page.scale.x = side
    const block = new THREE.Mesh(blockGeo, paper)
    block.position.y = 0.12
    const tex = pageTexture(7 + i * 31)
    disposables.push(tex)
    const sheetMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide })
    disposables.push(sheetMat)
    const sheet = new THREE.Mesh(sheetGeo, sheetMat)
    sheet.position.y = 0.12
    page.add(block, sheet)
    page.position.x = 0.012 * side
    book.add(page)
  })

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, D + 0.1), gilt)
  spine.position.set(0, 0.13, 0)
  book.add(spine)
  return book
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ fill?: number, book?: boolean, reducedMotion?: boolean }} opts
 */
export function createCupScene(canvas, { fill = 0.78, book: withBook = true, reducedMotion = false } = {}) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return null
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  renderer.setClearColor(0x000000, 0)

  const disposables = []
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = envTarget.texture
  scene.environmentIntensity = 0.55

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60)

  // Luces: una cálida lateral, una de ambiente y un contraluz ámbar.
  const key = new THREE.DirectionalLight('#FFD8A6', 2.6)
  key.position.set(-4, 8, 4)
  const hemi = new THREE.HemisphereLight('#FFE9CF', '#2B1D15', 0.55)
  const rim = new THREE.PointLight('#F2A93C', 14, 14, 1.6)
  rim.position.set(3.5, 2.2, -3)
  scene.add(key, hemi, rim)

  const world = new THREE.Group()
  scene.add(world)

  const shadowTex = blobShadow()
  disposables.push(shadowTex)
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  disposables.push(shadowMat)
  const shadow = (w, d, x, z) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), shadowMat)
    disposables.push(m.geometry)
    m.rotation.x = -Math.PI / 2
    m.position.set(x, 0.003, z)
    world.add(m)
  }

  // --- Taza -----------------------------------------------------------
  const cupX = withBook ? 1.3 : 0
  const cupZ = withBook ? 0.35 : 0
  const cupGroup = new THREE.Group()
  cupGroup.position.set(cupX, 0, cupZ)
  world.add(cupGroup)
  shadow(5.2, 4.8, cupX + 0.25, cupZ + 0.2)

  const { points, inner } = cupProfile()
  const ceramic = new THREE.MeshPhysicalMaterial({
    color: '#F2EADA',
    roughness: 0.28,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
    side: THREE.DoubleSide,
  })
  disposables.push(ceramic)

  const cupGeo = new THREE.LatheGeometry(points, 80)
  disposables.push(cupGeo)
  const cup = new THREE.Mesh(cupGeo, ceramic)
  cup.position.y = 0.08
  cupGroup.add(cup)

  const saucerGeo = new THREE.LatheGeometry(
    v2([[0, 0], [1.25, 0], [1.52, 0.05], [1.66, 0.15], [1.64, 0.17], [1.4, 0.11], [0.9, 0.08], [0, 0.08]]),
    80,
  )
  disposables.push(saucerGeo)
  cupGroup.add(new THREE.Mesh(saucerGeo, ceramic))

  const handleGeo = new THREE.TorusGeometry(0.4, 0.075, 18, 36, Math.PI * 1.15)
  disposables.push(handleGeo)
  const handle = new THREE.Mesh(handleGeo, ceramic)
  handle.position.set(1.02, 0.78, 0)
  handle.rotation.set(0, 0, -Math.PI * 0.575)
  handle.scale.set(0.95, 1.1, 1)
  cupGroup.add(handle)

  // Café: disco con shader (ondas, remolino y crema en el borde).
  const coffeeMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uRipple: { value: 0.35 },
      uDark: { value: rawColor(0x2a1409) },
      uMid: { value: rawColor(0x6a3b1b) },
      uCrema: { value: rawColor(0xb98650) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vP;
      void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uRipple;
      uniform vec3 uDark; uniform vec3 uMid; uniform vec3 uCrema;
      varying vec2 vP;
      void main() {
        float d = length(vP);
        float swirl = sin(atan(vP.y, vP.x) * 3.0 + d * 6.0 - uTime * 0.35) * 0.5 + 0.5;
        float ripple = sin(d * 38.0 - uTime * 3.2) * exp(-d * 2.4) * uRipple;
        vec3 col = mix(uDark, uMid, smoothstep(0.08, 0.95, d) * (0.5 + 0.5 * swirl));
        col += ripple * 0.1;
        col = mix(col, uCrema, smoothstep(0.84, 1.0, d) * 0.6);
        vec2 h = vP - vec2(-0.34, 0.3);
        col += exp(-dot(h, h) * 16.0) * 0.34;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  })
  disposables.push(coffeeMat)
  const coffeeGeo = new THREE.CircleGeometry(1, 80)
  disposables.push(coffeeGeo)
  const coffee = new THREE.Mesh(coffeeGeo, coffeeMat)
  coffee.rotation.x = -Math.PI / 2
  cupGroup.add(coffee)

  // Vapor: puntos suaves que suben y se disuelven.
  const STEAM = 46
  const steamGeo = new THREE.BufferGeometry()
  steamGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(STEAM * 3), 3))
  steamGeo.setAttribute('aSeed', new THREE.BufferAttribute(Float32Array.from({ length: STEAM }, (_, i) => (i + Math.random() * 0.8) / STEAM), 1))
  steamGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.5, 0), 6)
  disposables.push(steamGeo)
  const steamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 300 },
      uLift: { value: 1 },
      uColor: { value: rawColor(0xfff1dc) },
      uAlpha: { value: 0.3 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime; uniform float uSize; uniform float uLift;
      attribute float aSeed; varying float vA;
      void main() {
        float t = fract(uTime * 0.085 + aSeed);
        float ang = aSeed * 6.2831 * 3.0;
        vec3 p;
        p.y = t * 2.5 * uLift;
        float sway = sin(t * 5.5 + aSeed * 20.0) * (0.08 + t * 0.3);
        p.x = cos(ang) * 0.24 * (0.3 + t * 0.6) + sway;
        p.z = sin(ang) * 0.24 * (0.3 + t * 0.6) + cos(t * 4.0 + aSeed * 13.0) * 0.12 * t;
        vA = smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.45, 1.0, t));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = uSize * (0.45 + t * 1.5) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uAlpha; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor, a * a * vA * uAlpha);
      }
    `,
  })
  disposables.push(steamMat)
  const steam = new THREE.Points(steamGeo, steamMat)
  steam.frustumCulled = false
  cupGroup.add(steam)

  // --- Libro, hojas y granos ---------------------------------------------------
  const BOOK_X = -1.95
  const BOOK_Z = -0.1
  const leaves = []
  if (withBook) {
    const b = makeBook(disposables)
    b.position.set(BOOK_X, 0, BOOK_Z)
    b.rotation.y = 0.3
    world.add(b)
    shadow(4.6, 3.4, BOOK_X + 0.1, BOOK_Z + 0.1)

    const leafGeo = new THREE.PlaneGeometry(0.46, 0.62, 8, 1)
    const lp = leafGeo.attributes.position
    for (let i = 0; i < lp.count; i++) lp.setZ(i, Math.sin((lp.getX(i) / 0.46) * Math.PI) * 0.09)
    leafGeo.computeVertexNormals()
    disposables.push(leafGeo)
    for (let i = 0; i < 6; i++) {
      const m = new THREE.MeshStandardMaterial({ color: '#F4EBD6', roughness: 0.9, side: THREE.DoubleSide, transparent: true })
      disposables.push(m)
      const mesh = new THREE.Mesh(leafGeo, m)
      mesh.userData.seed = (i + 0.35) / 6
      leaves.push(mesh)
      world.add(mesh)
    }
  }

  const beanMat = new THREE.MeshStandardMaterial({ color: '#4A2A17', roughness: 0.48 })
  const creaseMat = new THREE.MeshStandardMaterial({ color: '#1E0F07', roughness: 0.8 })
  disposables.push(beanMat, creaseMat)
  const beanGeo = new THREE.SphereGeometry(1, 20, 14)
  const creaseGeo = new THREE.BoxGeometry(1.7, 0.08, 0.1)
  disposables.push(beanGeo, creaseGeo)
  const beanSpots = withBook
    ? [[-0.2, 1.65, 0.4], [0.35, 1.95, 2.1], [2.9, 0.8, 1.2], [2.85, -0.9, 0.2], [-0.55, -0.4, 1.4], [-3.2, 1.8, 0.7]]
    : [[1.9, 0.7, 0.4], [-1.9, 1.5, 2.2], [-2, -1.1, 1.0]]
  beanSpots.forEach(([x, z, r], i) => {
    const g = new THREE.Group()
    const bean = new THREE.Mesh(beanGeo, beanMat)
    bean.scale.set(0.15, 0.1, 0.1)
    const crease = new THREE.Mesh(creaseGeo, creaseMat)
    crease.scale.set(0.085, 0.08, 0.1)
    crease.position.y = 0.092
    crease.rotation.z = 0.0
    g.add(bean, crease)
    g.position.set(x, 0.1, z)
    g.rotation.y = r + i
    world.add(g)
  })

  // --- Estado, tamaño y bucle -------------------------------------------------
  let fillValue = clamp01(fill)
  let scroll = 0
  let active = true
  let disposed = false
  let raf = 0
  let last = performance.now()
  let time = reducedMotion ? 9 : 0
  const pointer = { x: 0, y: 0 }
  const view = { yaw: 0, pitch: 0, drag: 0, dragVel: 0 }
  const ripple = { v: 0.35 }

  function applyFill() {
    const y = lerp(0.42, 1.2, fillValue) + 0.08
    const r = innerRadiusAt(inner, y - 0.08) - 0.012
    coffee.position.y = y
    coffee.scale.set(r, r, 1)
    steam.position.y = y + 0.05
  }
  applyFill()

  const aim = new THREE.Vector3()
  function resize() {
    const parent = canvas.parentElement
    const w = Math.max(1, parent ? parent.clientWidth : canvas.clientWidth)
    const h = Math.max(1, parent ? parent.clientHeight : canvas.clientHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.75 : 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const needW = withBook ? 7.6 : 4.6
    const needH = withBook ? 5.6 : 4.4
    const dist = Math.max(needW / (2 * half * camera.aspect), needH / (2 * half), 8)
    const elev = withBook ? 0.93 : 1.0 // radianes sobre la mesa
    aim.set(withBook ? -0.45 : 0, withBook ? 0.3 : 0.55, withBook ? 0.15 : 0)
    camera.userData = { dist, elev }
    steamMat.uniforms.uSize.value = 300 * dpr * (h / 800)
    placeCamera()
    camera.updateProjectionMatrix()
    if (!active || reducedMotion) render()
  }

  function placeCamera() {
    const { dist, elev } = camera.userData
    const e = elev + scroll * 0.14
    camera.position.set(aim.x, aim.y + Math.sin(e) * dist, aim.z + Math.cos(e) * dist)
    camera.lookAt(aim)
  }

  function render() {
    renderer.render(scene, camera)
  }

  const ss = (a, b, x) => {
    const t = clamp01((x - a) / (b - a))
    return t * t * (3 - 2 * t)
  }

  function frame(now) {
    if (disposed) return
    raf = requestAnimationFrame(frame)
    if (!active) {
      last = now
      return
    }
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt

    view.drag += view.dragVel * dt * 60
    view.dragVel *= 0.93
    const yawTarget = pointer.x * 0.32 + view.drag + scroll * 0.7
    view.yaw += (yawTarget - view.yaw) * Math.min(1, dt * 3.5)
    view.pitch += (pointer.y * 0.05 - view.pitch) * Math.min(1, dt * 3)
    world.rotation.y = view.yaw
    world.rotation.x = view.pitch

    ripple.v += (0.35 - ripple.v) * Math.min(1, dt * 1.4)
    coffeeMat.uniforms.uTime.value = time
    coffeeMat.uniforms.uRipple.value = ripple.v
    steamMat.uniforms.uTime.value = time
    steamMat.uniforms.uLift.value = 0.85 + fillValue * 0.3

    leaves.forEach((l) => {
      const s = l.userData.seed
      const t = (time * 0.04 + s) % 1
      l.position.set(
        BOOK_X + (s - 0.5) * 1.8 + Math.sin(t * 6 + s * 9) * 0.6,
        0.55 + t * 3.1,
        BOOK_Z + Math.cos(t * 5 + s * 7) * 0.7,
      )
      l.rotation.set(t * 5 + s * 3, t * 4 + s, t * 3)
      l.material.opacity = Math.pow(Math.sin(Math.PI * t), 0.8) * 0.95
    })

    placeCamera()
    render()
  }

  // Interacción: parallax con el puntero y arrastre horizontal (en táctil se conserva el scroll vertical).
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect()
    pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2
    pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  let dragging = false
  let lastX = 0
  const onDown = (e) => {
    dragging = true
    lastX = e.clientX
    ripple.v = 1.4
    canvas.setPointerCapture?.(e.pointerId)
  }
  const onDrag = (e) => {
    if (e.pointerType === 'mouse' || !dragging) onMove(e)
    if (!dragging) return
    const dx = e.clientX - lastX
    lastX = e.clientX
    view.drag += dx * 0.006
    view.dragVel = dx * 0.0016
  }
  const onUp = (e) => {
    dragging = false
    canvas.releasePointerCapture?.(e.pointerId)
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onDrag)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)
  canvas.addEventListener('pointerleave', () => {
    pointer.x = 0
    pointer.y = 0
  })

  const ro = new ResizeObserver(resize)
  ro.observe(canvas.parentElement || canvas)
  resize()
  if (reducedMotion) render()
  else raf = requestAnimationFrame(frame)

  return {
    setFill(v) {
      fillValue = clamp01(v)
      applyFill()
      if (reducedMotion) render()
    },
    setScroll(v) {
      scroll = clamp01(v)
      if (reducedMotion) {
        placeCamera()
        render()
      }
    },
    setActive(v) {
      active = v
      last = performance.now()
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onDrag)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      disposables.forEach((d) => d.dispose?.())
      envTarget.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
