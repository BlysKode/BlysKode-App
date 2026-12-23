import { useEffect, useRef } from 'react'

// A closed trefoil with a fluted surface. The grooves follow the tube's
// arc length, so their spacing stays constant through the bends.
function sculpture(T, canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 30)
  camera.position.z = 12
  class Knot extends T.Curve {
    getPoint(u, out = new T.Vector3()) {
      const t = u * 2 * Math.PI
      return out.set(Math.sin(t) + 2 * Math.sin(2*t),
        Math.cos(t) - 2 * Math.cos(2*t), -1.12 * Math.sin(3*t))
    }
  }
  const geometry = new T.TubeGeometry(new Knot(), 480, 0.83, 64, true)
  const material = new T.ShaderMaterial({
    vertexShader: `
      varying vec3 n, pos;
      varying float phase;
      void main() {
        phase = uv.x * 180.0 * 6.2831853;
        vec3 p = position + normal * (0.017 * cos(phase));
        n = normalMatrix * normal;
        pos = (modelViewMatrix * vec4(p,1.)).xyz;
        gl_Position = projectionMatrix * vec4(pos,1.);
      }`,
    fragmentShader: `
      varying vec3 n, pos;
      varying float phase;
      void main() {
        vec3 N = normalize(n);
        vec3 T = normalize(cross(dFdx(pos),N)*dFdy(phase) - cross(dFdy(pos),N)*dFdx(phase));
        float groove = sin(phase) * (1. - smoothstep(1.8,4.,fwidth(phase)));
        vec3 F = normalize(N + 0.46 * groove * T);
        vec3 R = reflect(vec3(0.,0.,-1.),F);
        float key = clamp(dot(F,normalize(vec3(-.6,.85,.4))),0.,1.);
        float rim = pow(1.-abs(N.z),2.);
        float strip = pow(max(0.,1.-abs(R.y-.38)),5.);
        float edge = pow(max(0.,1.-abs(R.x+.68)),7.);
        vec3 c = mix(vec3(.075,.032,.25), vec3(.38,.24,.98), .5+.5*F.y);
        c += vec3(.43,.43,.32)*key*key;
        c += vec3(.65,.67,.75)*strip + vec3(.49,.38,.62)*edge;
        c += vec3(.32,.31,.7)*rim + vec3(.12,.04,.28)*max(0.,-R.y);
        c *= smoothstep(-15.,-10.6,pos.z) * .8 + .2;
        gl_FragColor = vec4(c,1.);
      }`,
  })
  const mesh = new T.Mesh(geometry, material)
  scene.add(mesh)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  mesh.rotation.set(.22, -.16, .5)
  let frame, last = 0, time = 0, visible = false, x = 0, y = 0
  function draw(now) {
    if (!visible || document.hidden || reduced.matches) return
    frame = requestAnimationFrame(draw)
    if (now - last < 1000 / 62) return
    time += Math.min(now-last, 50) / 1000
    last = now
    mesh.rotation.x += (.23 + .23*Math.sin(time*.56) + y - mesh.rotation.x)*.065
    mesh.rotation.y += (-.28 + .24*Math.cos(time*.42) + x - mesh.rotation.y)*.065
    mesh.rotation.z = .36 + .24*Math.sin(time*.32)
    renderer.render(scene, camera)
    canvas.classList.add('ready')
  }
  function resume() {
    cancelAnimationFrame(frame)
    if (reduced.matches) canvas.classList.remove('ready')
    draw(performance.now())
  }
  function move(e) {
    x = (e.clientX / innerWidth - .5)*.55
    y = (e.clientY / innerHeight - .5)*.45
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(1080, canvas.clientWidth * Math.min(2, devicePixelRatio))
    renderer.setSize(size, size, false)
  })
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    resume()
  })
  resize.observe(canvas)
  observer.observe(canvas)
  window.addEventListener('pointermove', move)
  document.addEventListener('visibilitychange', resume)
  reduced.addEventListener('change', resume)
  return () => {
    visible = false
    cancelAnimationFrame(frame)
    resize.disconnect()
    observer.disconnect()
    window.removeEventListener('pointermove', move)
    document.removeEventListener('visibilitychange', resume)
    reduced.removeEventListener('change', resume)
    canvas.classList.remove('ready')
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
}

export default function Orbit3D() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!canvas.getContext('webgl2', { alpha: true, antialias: true })) return
    let active = true
    let dispose
    import('three').then(T => {
      if (active) dispose = sculpture(T, canvas)
    }).catch(() => { /* Keep the static render if WebGL is unavailable. */ })
    return () => {
      active = false
      dispose?.()
    }
  }, [])
  return (
    <div className="sculpture" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  )
}
