"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  // 2D Simplex Noise (Ashima Arts / Ian McEwan)
  vec3 mod289(vec3 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }

  vec2 mod289(vec2 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }

  vec3 permute(vec3 x) {
    return mod289(((x * 34.0) + 1.0) * x);
  }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,  // (3.0 - sqrt(3.0)) / 6.0
      0.366025403784439,  // 0.5 * (sqrt(3.0) - 1.0)
     -0.577350269189626,  // -1.0 + 2.0 * C.x
      0.024390243902439   // 1.0 / 41.0
    );

    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);

    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;

    i = mod289(i);
    vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0)) +
      i.x + vec3(0.0, i1.x, 1.0)
    );

    vec3 m = max(
      0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
      0.0
    );
    m = m * m;
    m = m * m;

    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;

    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);

    for (int i = 0; i < 4; i++) {
      value += amplitude * snoise(p);
      p = rot * p * 2.02;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 st = (vUv - 0.5) * vec2(aspect, 1.0) * 1.45;
    vec2 mousePos = (u_mouse - 0.5) * vec2(aspect, 1.0) * 1.45;

    // Cursor reactivity: warp fluid ridges near the smoothed pointer position
    vec2 toMouse = st - mousePos;
    float mouseDist = length(toMouse);
    float mouseInfluence = 1.0 - smoothstep(0.0, 0.55, mouseDist);
    vec2 mouseDir = toMouse / max(mouseDist, 0.0001);
    vec2 mouseWarp = mouseDir * mouseInfluence * 0.22 + vec2(-mouseDir.y, mouseDir.x) * mouseInfluence * 0.14;

    float t = u_time * 0.065;
    vec2 p = st + mouseWarp;

    // Stage 1 domain warp (q)
    vec2 q = vec2(
      fbm(p + vec2(0.0, 0.0) + t * vec2(0.6, 0.4)),
      fbm(p + vec2(5.2, 1.3) - t * vec2(0.4, 0.5))
    );

    // Stage 2 domain warp (r)
    vec2 r = vec2(
      fbm(p + 3.2 * q + vec2(1.7, 9.2) + t * 0.75),
      fbm(p + 3.2 * q + vec2(8.3, 2.8) - t * 0.65)
    );

    // Final warped noise field normalized to [0, 1]
    float f = fbm(p + 2.8 * r);
    float swirl = clamp(f * 0.5 + 0.5, 0.0, 1.0);

    // Color palette (Cool Fog & Graphite)
    vec3 colBase   = vec3(0.9490, 0.9529, 0.9608); // #F2F3F5 soft mist
    vec3 colMid    = vec3(0.8863, 0.8941, 0.9098); // #E2E4E8 cool fog
    vec3 colShadow = vec3(0.8118, 0.8275, 0.8549); // #CFD3DA mineral grey
    vec3 colVein   = vec3(0.0784, 0.0784, 0.0941); // #141418 carbon ink

    // Blend base -> midtone -> mineral shadow
    vec3 color = mix(colShadow, colMid, smoothstep(0.18, 0.55, swirl));
    color = mix(color, colBase, smoothstep(0.48, 0.88, swirl));

    // Subtle ink vein highlights along the highest noise ridges
    float ridge = 1.0 - abs(f);
    float veinMask = smoothstep(0.88, 0.985, ridge) * smoothstep(0.42, 0.78, length(r));
    color = mix(color, colVein, veinMask * 0.28);

    // Soft outer vignette
    vec2 vigUv = vUv - 0.5;
    float vigDist = length(vigUv * vec2(1.0, 0.92));
    float vignette = smoothstep(0.32, 0.85, vigDist);
    color = mix(color, colShadow * 0.94, vignette * 0.42);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export interface LiquidSmokeBackgroundProps {
  className?: string;
}

export default function LiquidSmokeBackground({
  className = "",
}: LiquidSmokeBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      u_time: { value: 0 },
      u_resolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const smoothedMouse = new THREE.Vector2(0.5, 0.5);

    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetMouse.set(e.clientX / w, 1.0 - e.clientY / h);
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      uniforms.u_resolution.value.set(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    let animationFrameId = 0;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      uniforms.u_time.value = (performance.now() - startTime) * 0.001;
      smoothedMouse.lerp(targetMouse, 0.06);
      uniforms.u_mouse.value.copy(smoothedMouse);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`fixed inset-0 -z-10 pointer-events-none ${className}`.trim()}
    />
  );
}
