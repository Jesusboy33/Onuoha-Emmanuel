import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Renderer, Plane, Program, Mesh, Texture } from 'ogl'

export interface SilkPortraitHandle {
  ripple: () => void
}

interface Props {
  src: string
  alt: string
  onRipple?: () => void
}

const vertexShader = /* glsl */ `
  attribute vec3 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uImageAspect;
  uniform float uPlaneAspect;
  uniform vec2 uPointer;
  uniform vec2 uVelocity;
  uniform float uHover;
  uniform float uTime;
  uniform vec4 uRipples[8];
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 offset = vec2(0.0);
    vec2 p = (uv - uPointer) * vec2(uPlaneAspect, 1.0);
    float influence = exp(-dot(p, p) * 16.0) * uHover;

    offset -= uVelocity * influence * 0.22;
    float silkWave = sin(length(p) * 42.0 - uTime * 2.8) * 0.0016 * influence;
    offset += normalize(p + vec2(0.0001)) * silkWave;

    float glow = 0.0;
    for (int i = 0; i < 8; i++) {
      vec4 rp = uRipples[i];
      float age = uTime - rp.z;
      if (rp.w > 0.001 && age >= 0.0 && age < 3.2) {
        vec2 dvec = (uv - rp.xy) * vec2(uPlaneAspect, 1.0);
        float d = length(dvec);
        float radius = age * 0.34;
        float band = exp(-pow((d - radius) * 23.0, 2.0));
        float fade = pow(1.0 - age / 3.2, 2.0);
        float pulse = sin((d - radius) * 72.0) * band;
        offset += normalize(dvec + vec2(0.00001)) * pulse * 0.017 * fade * rp.w;
        glow += band * fade * rp.w * 0.12;
      }
    }

    vec2 sampleUv = uv - 0.5 + offset;
    if (uPlaneAspect > uImageAspect) {
      sampleUv.y *= uImageAspect / uPlaneAspect;
      sampleUv.y += 0.018;
    } else {
      sampleUv.x *= uPlaneAspect / uImageAspect;
    }
    sampleUv += 0.5;
    sampleUv = clamp(sampleUv, vec2(0.003), vec2(0.997));

    vec3 color = texture2D(uTexture, sampleUv).rgb;
    color += vec3(1.0, 0.83, 0.55) * glow;
    float vignette = smoothstep(0.86, 0.24, length((vUv - 0.5) * vec2(0.9, 1.0)));
    color *= mix(0.86, 1.03, vignette);
    gl_FragColor = vec4(color, 1.0);
  }
`

export const SilkPortrait = forwardRef<SilkPortraitHandle, Props>(function SilkPortrait({ src, alt, onRipple }, ref) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const rippleFnRef = useRef<(x: number, y: number, strength: number) => void>(() => undefined)
  const onRippleRef = useRef(onRipple)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [cssRipples, setCssRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const rippleIdRef = useRef(0)
  const failedRef = useRef(false)

  useEffect(() => { onRippleRef.current = onRipple }, [onRipple])
  useEffect(() => { failedRef.current = failed }, [failed])

  const spawnCssRipple = (x: number, y: number) => {
    const id = ++rippleIdRef.current
    setCssRipples((prev) => [...prev.slice(-5), { id, x, y }])
    window.setTimeout(() => setCssRipples((prev) => prev.filter((r) => r.id !== id)), 1200)
  }

  const rippleAtCenter = () => {
    if (failedRef.current) spawnCssRipple(50, 44)
    rippleFnRef.current(0.5, 0.58, 1.25)
    onRipple?.()
  }

  const onFallbackMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!failedRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    e.currentTarget.style.setProperty('--mx', nx.toFixed(3))
    e.currentTarget.style.setProperty('--my', ny.toFixed(3))
  }

  const onFallbackClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.detail > 0 ? ((e.clientX - rect.left) / rect.width) * 100 : 50
    const y = e.detail > 0 ? ((e.clientY - rect.top) / rect.height) * 100 : 44
    spawnCssRipple(x, y)
    onRippleRef.current?.()
  }

  useImperativeHandle(ref, () => ({ ripple: rippleAtCenter }))

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    try {
      const probe = document.createElement('canvas')
      const supported = Boolean(probe.getContext('webgl2') || probe.getContext('webgl'))
      if (!supported) {
        setFailed(true)
        return
      }
    } catch {
      setFailed(true)
      return
    }

    let renderer: Renderer | null = null
    let raf = 0
    let disposed = false
    let ro: ResizeObserver | null = null
    const startTime = performance.now()

    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 2), alpha: true, antialias: false })
      const gl = renderer.gl
      gl.canvas.className = 'portrait-webgl'
      gl.canvas.setAttribute('aria-hidden', 'true')
      wrap.appendChild(gl.canvas)

      const resize = () => {
        if (!renderer || !wrap) return
        const rect = wrap.getBoundingClientRect()
        renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height))
      }
      resize()
      ro = new ResizeObserver(resize)
      ro.observe(wrap)

      const texture = new Texture(gl, {
        generateMipmaps: false,
        minFilter: gl.LINEAR,
        magFilter: gl.LINEAR,
        width: 720,
        height: 1080,
      })

      const geometry = new Plane(gl, { width: 2, height: 2 })
      const rippleUniforms: number[] = new Array(32).fill(0)
      const program = new Program(gl, {
        vertex: vertexShader,
        fragment: fragmentShader,
        uniforms: {
          uTexture: { value: texture },
          uImageAspect: { value: 720 / 1080 },
          uPlaneAspect: { value: wrap.clientWidth / Math.max(1, wrap.clientHeight) },
          uPointer: { value: [0.5, 0.5] },
          uVelocity: { value: [0, 0] },
          uHover: { value: 0 },
          uTime: { value: 0 },
          uRipples: { value: rippleUniforms },
        },
      })
      const mesh = new Mesh(gl, { geometry, program })
      const pointer = { x: 0.5, y: 0.52, tx: 0.5, ty: 0.52, hover: 0, targetHover: 0 }
      let rippleIndex = 0
      const currentTime = () => (performance.now() - startTime) / 1000

      rippleFnRef.current = (x, y, strength) => {
        const idx = rippleIndex % 8
        rippleUniforms[idx * 4] = x
        rippleUniforms[idx * 4 + 1] = y
        rippleUniforms[idx * 4 + 2] = currentTime()
        rippleUniforms[idx * 4 + 3] = strength
        rippleIndex += 1
      }

      const image = new Image()
      image.decoding = 'async'
      image.src = src
      image.onload = () => {
        if (disposed) return
        texture.image = image
        texture.needsUpdate = true
        setReady(true)
        setTimeout(() => {
          const canvas = wrap.querySelector('canvas')
          if (canvas) canvas.classList.add('is-ready')
        }, 30)
        rippleFnRef.current(0.5, 0.6, 0.75)
      }
      image.onerror = () => setFailed(true)

      const stage = wrap.parentElement || wrap
      const onPointerMove = (e: PointerEvent) => {
        const rect = wrap.getBoundingClientRect()
        pointer.tx = (e.clientX - rect.left) / rect.width
        pointer.ty = 1 - (e.clientY - rect.top) / rect.height
      }
      const onPointerEnter = () => { pointer.targetHover = 1 }
      const onPointerLeave = () => { pointer.targetHover = 0; pointer.tx = 0.5; pointer.ty = 0.52 }
      const onPointerDown = (e: PointerEvent) => {
        const rect = wrap.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = 1 - (e.clientY - rect.top) / rect.height
        rippleFnRef.current(x, y, 1.2)
        onRippleRef.current?.()
      }

      stage.addEventListener('pointermove', onPointerMove)
      stage.addEventListener('pointerenter', onPointerEnter)
      stage.addEventListener('pointerleave', onPointerLeave)
      stage.addEventListener('pointerdown', onPointerDown)

      const loop = () => {
        if (disposed || !renderer) return
        const prevX = pointer.x
        const prevY = pointer.y
        pointer.x += (pointer.tx - pointer.x) * 0.11
        pointer.y += (pointer.ty - pointer.y) * 0.11
        pointer.hover += (pointer.targetHover - pointer.hover) * 0.08
        const vx = (pointer.x - prevX) * 5
        const vy = (pointer.y - prevY) * 5
        const u = program.uniforms
        u.uPointer.value = [pointer.x, pointer.y]
        u.uVelocity.value = [
          (u.uVelocity.value[0] as number) * 0.9 + vx * 0.1,
          (u.uVelocity.value[1] as number) * 0.9 + vy * 0.1,
        ]
        u.uHover.value = pointer.hover
        u.uPlaneAspect.value = wrap.clientWidth / Math.max(1, wrap.clientHeight)
        u.uTime.value = currentTime()
        renderer.render({ scene: mesh, frustumCull: false })
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)

      return () => {
        disposed = true
        cancelAnimationFrame(raf)
        ro?.disconnect()
        stage.removeEventListener('pointermove', onPointerMove)
        stage.removeEventListener('pointerenter', onPointerEnter)
        stage.removeEventListener('pointerleave', onPointerLeave)
        stage.removeEventListener('pointerdown', onPointerDown)
        geometry.remove()
        program.remove()
        if (texture.texture) gl.deleteTexture(texture.texture)
        renderer?.gl.getExtension('WEBGL_lose_context')?.loseContext()
        renderer?.gl.canvas.remove()
      }
    } catch {
      setFailed(true)
      renderer?.gl.canvas.remove()
    }
  }, [src])

  return (
    <div className="silk-portrait-wrap" onPointerMove={onFallbackMove} onPointerLeave={(e) => { e.currentTarget.style.setProperty('--mx', '0'); e.currentTarget.style.setProperty('--my', '0') }}>
      <div ref={wrapRef} className={`silk-portrait-canvas ${failed ? 'has-failed' : ''}`}>
        <img
          src={src}
          alt={alt}
          className={`portrait-fallback ${ready && !failed ? 'is-under-webgl' : ''}`}
          draggable={false}
        />
        {cssRipples.map((r) => (
          <span key={r.id} className="css-ripple-ring" style={{ left: `${r.x}%`, top: `${r.y}%` }} aria-hidden="true" />
        ))}
      </div>
      <button
        type="button"
        className="portrait-tap-layer"
        onClick={(e) => { if (failedRef.current) onFallbackClick(e); else if (e.detail === 0) rippleAtCenter() }}
        aria-label="Touch the portrait to send a ripple"
        data-cursor="Ripple"
      >
        <span className="portrait-touch-hint">
          <span className="pulse-dot" aria-hidden="true" />
          Touch the silk · it responds
        </span>
      </button>
    </div>
  )
})
