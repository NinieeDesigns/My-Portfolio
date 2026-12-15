"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useThemeAndSound } from "./ThemeAndSoundProvider";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uLightMode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

    // Subtle pointer parallax
    vec2 pointerShift = (uPointer - 0.5) * vec2(0.16, 0.08);
    float topMask = smoothstep(0.05, 1.0, uv.y);

    // Angled volumetric light shafts cascading from top center-left
    float rayCoord = p.x * 2.6 + (1.0 - uv.y) * 0.72 + pointerShift.x;
    float rayWave1 = sin(rayCoord * 2.4 + uTime * 0.18 + fbm(vec2(rayCoord * 0.6, uTime * 0.05)) * 2.0);
    float rayWave2 = cos(rayCoord * 4.1 - uTime * 0.12 + fbm(vec2(rayCoord * 1.1, uTime * 0.04)) * 1.6);

    float rayStrength = pow(max(0.0, rayWave1 * 0.5 + 0.5), 2.4) * 0.65
                      + pow(max(0.0, rayWave2 * 0.5 + 0.5), 3.0) * 0.35;

    // Gentle radial focus near upper hero
    float centerGlow = exp(-length(vec2(p.x - pointerShift.x * 0.8, (uv.y - 0.88) * 1.4)) * 1.85);
    float beam = (rayStrength * 0.55 + centerGlow * 0.75) * topMask;

    // Iridescent prismatic dispersion across warm gold, subtle violet, and cool cyan
    vec3 gold = vec3(0.96, 0.77, 0.32);
    vec3 violet = vec3(0.56, 0.42, 0.94);
    vec3 cyan = vec3(0.26, 0.78, 0.84);

    float prismPhase = uv.x * 2.5 + fbm(p * 1.8 + uTime * 0.05) * 1.3 + pointerShift.x;
    vec3 prism = mix(violet, gold, smoothstep(0.15, 0.55, sin(prismPhase) * 0.5 + 0.5));
    prism = mix(prism, cyan, smoothstep(0.55, 0.95, cos(prismPhase * 0.85) * 0.5 + 0.5) * 0.42);

    // Soft floating dust motes
    vec2 dustUv = p * 8.0 + vec2(uTime * 0.03, -uTime * 0.05);
    vec2 cell = floor(dustUv);
    vec2 local = fract(dustUv) - 0.5;
    float rnd = hash(cell);
    vec2 offset = vec2(hash(cell + 13.7), hash(cell + 29.3)) - 0.5;
    float dist = length(local - offset * 0.65);
    float sparkle = smoothstep(0.075, 0.0, dist) * step(0.86, rnd) * (0.4 + 0.6 * sin(uTime * 1.4 + rnd * 20.0));

    // Dark obsidian vs warm paper adaptation
    vec3 darkBase = vec3(0.043, 0.043, 0.051);
    vec3 lightBase = vec3(0.965, 0.957, 0.937);

    vec3 darkColor = darkBase + prism * beam * 0.24 + gold * sparkle * 0.22 * topMask;
    vec3 lightColor = lightBase - (vec3(1.0) - prism) * beam * 0.075 + gold * sparkle * 0.06 * topMask;

    vec3 color = mix(darkColor, lightColor, uLightMode);

    // Smooth vertical fade into page background near bottom
    float bottomFade = smoothstep(0.0, 0.34, uv.y);
    vec3 finalBg = mix(darkBase, lightBase, uLightMode);
    color = mix(finalBg, color, bottomFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function HeroShaderCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useThemeAndSound();
  const themeRef = useRef(theme);
  const uniformThemeRef = useRef<{ value: number } | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
    if (uniformThemeRef.current) {
      uniformThemeRef.current.value = theme === "light" ? 1.0 : 0.0;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let rafId = 0;
    let disposed = false;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          container.clientWidth || 1200,
          container.clientHeight || 640
        ),
      },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uLightMode: { value: themeRef.current === "light" ? 1.0 : 0.0 },
    };
    uniformThemeRef.current = uniforms.uLightMode;

    geometry = new THREE.PlaneGeometry(2, 2);
    material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const resize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const targetPointer = new THREE.Vector2(0.5, 0.5);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPointer.set(
        THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1),
        THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1)
      );
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    let paused = document.hidden;

    const renderFrame = () => {
      if (disposed || !renderer || !scene || !camera) return;
      if (!paused) {
        const dt = clock.getDelta();
        uniforms.uTime.value += Math.min(dt, 0.05);
        uniforms.uPointer.value.lerp(targetPointer, 0.04);
        renderer.render(scene, camera);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused) {
        clock.getDelta();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotion) {
      uniforms.uTime.value = 3.2;
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
      uniformThemeRef.current = null;
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(65% 55% at 50% 0%, rgba(245, 196, 81, 0.14) 0%, rgba(139, 92, 246, 0.08) 42%, transparent 78%)",
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
