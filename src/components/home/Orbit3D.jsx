import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

// Orthographic ray/sphere intersection. Only shade the visible strip of Earth.
// Texture from https://github.com/vasturiano/three-globe/tree/master/example/img
const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D earth;
  uniform float aspect, longitude, tilt;
  void main(){
    float r = max(1.02*aspect, 2.1);
    vec2 p = vec2((vUv.x-.5)*aspect, vUv.y-.58+r);
    float d = length(p)-r;
    float sun = exp(-3.8*pow(abs(vUv.x-.48),2.));
    vec3 blue = vec3(.055,.31,1.);
    vec3 ice = vec3(.52,.88,1.);
    vec3 color;
    if(d>0.){
      color = blue*(.64*exp(-16.*d)+.26*exp(-5.*d))
            + ice*(.92*exp(-124.*d));
    } else {
      vec3 n = vec3(p/r, sqrt(max(0.,1.-dot(p,p)/(r*r))));
      n.yz = mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*n.yz;
      vec2 uv = vec2(.5 + atan(n.x,n.z)/6.2831853 + longitude,.5+asin(n.y)/3.14159265);
      vec3 map = texture2D(earth,uv).rgb;
      float lights = max(0.,map.r-.035);
      color = vec3(.015,.026,.07)+map.b*vec3(.04,.21,.5)
            + vec3(.85,1.32,1.85)*lights + lights*lights*vec3(1.5,.7,.2);
      color += blue*(.9*exp(13.*d)+.16*exp(4.*d)) + ice*exp(74.*d);
    }
    color *= .45+.65*sun;
    color += vec3(.39,.63,1.)*exp(-abs(d)*14.-50.*pow(abs(vUv.x-.5),2.));
    float opacity = (1.-smoothstep(.0,.39,d))*smoothstep(0.,.32,vUv.y);
    gl_FragColor = vec4(color,opacity);
  }`

function start(T, canvas, image, paused) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: false })
  const scene = new T.Scene()
  const camera = new T.Camera()
  const texture = new T.Texture(image)
  texture.wrapS = T.RepeatWrapping
  texture.needsUpdate = true
  const geometry = new T.PlaneGeometry(2, 2)
  const uniforms = {
    earth: { value: texture },
    aspect: { value: 1 },
    longitude: { value: 0.043 },
    tilt: { value: 0.43 },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    fragmentShader,
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}',
  })
  scene.add(new T.Mesh(geometry, material))
  let frame,
    last = 0,
    visible = false,
    x = 0,
    y = 0,
    shift = 0
  function render() {
    renderer.render(scene, camera)
    canvas.classList.add('ready')
  }
  function tick(now) {
    if (!visible || document.hidden || paused.current) return
    frame = requestAnimationFrame(tick)
    const elapsed = Math.min(64, now - last)
    if (elapsed < 30) return
    last = now
    const delta = (x - shift) * 0.05
    shift += delta
    uniforms.longitude.value += elapsed * 0.000004 + delta
    uniforms.tilt.value += (0.43 + y - uniforms.tilt.value) * 0.05
    render()
  }
  function resume() {
    cancelAnimationFrame(frame)
    tick(performance.now())
  }
  function move(e) {
    x = (e.clientX / innerWidth - 0.5) * 0.035
    y = (e.clientY / innerHeight - 0.5) * 0.08
  }
  const resize = new ResizeObserver(() => {
    const scale = Math.min(devicePixelRatio, 1.5, 2200 / canvas.clientWidth)
    uniforms.aspect.value = canvas.clientWidth / canvas.clientHeight
    renderer.setSize(canvas.clientWidth * scale, canvas.clientHeight * scale, false)
    render()
  })
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    resume()
  })
  resize.observe(canvas)
  observer.observe(canvas)
  window.addEventListener('pointermove', move)
  document.addEventListener('visibilitychange', resume)
  return {
    resume,
    dispose() {
      visible = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('visibilitychange', resume)
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
    },
  }
}

export default function Orbit3D() {
  const canvas = useRef(null)
  const paused = useRef(false)
  const animation = useRef(null)
  const [stopped, setStopped] = useState(false)
  const [ready, setReady] = useState(false)
  function pause(value) {
    paused.current = value
    setStopped(value)
    animation.current?.resume()
  }
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => pause(reduced.matches)
    update()
    const node = canvas.current
    if (reduced.matches || !node.getContext('webgl2', { alpha: true, premultipliedAlpha: false })) return
    let active = true
    const image = new Image()
    image.src = '/earth-night.jpg'
    Promise.all([import('three'), image.decode()])
      .then(([T]) => {
        if (!active) return
        animation.current = start(T, node, image, paused)
        setReady(true)
      })
      .catch(() => {
        /* The static horizon remains visible. */
      })
    reduced.addEventListener('change', update)
    return () => {
      active = false
      reduced.removeEventListener('change', update)
      animation.current?.dispose()
      animation.current = null
    }
  }, [])
  return (
    <>
      <div className="horizon" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      {ready && (
        <button
          className="motion-control"
          onClick={() => pause(!stopped)}
          aria-label={stopped ? 'Play Earth animation' : 'Pause Earth animation'}
        >
          {stopped ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </>
  )
}
