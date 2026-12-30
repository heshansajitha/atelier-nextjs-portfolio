"use client";

import { useScene, type SceneFactory } from "@/components/three/useScene";

const vertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const fragment = `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec2 uPointer;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 17453.5); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 11.7;
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 p = vec2(vUv.x * uAspect, vUv.y) * 2.6 + uPointer * 0.25;
  vec2 warp = vec2(fbm(p + uTime * 0.07), fbm(p - uTime * 0.05 + 5.2));
  float n = fbm(p + warp * 2.2 - vec2(0.0, uTime * 0.06));
  float focus = smoothstep(0.75, 0.0, distance(vUv, vec2(uAspect > 1.0 ? 0.72 : 0.5, 0.42)));
  float smoke = pow(smoothstep(0.34, 0.86, n), 1.35) * (0.14 + focus * 0.82);
  float vein = smoothstep(0.022, 0.0, abs(n - 0.56)) * focus * 0.22;
  gl_FragColor = vec4(vec3(0.86, 0.85, 0.82), min(smoke + vein, 0.8));
}
`;

const factory: SceneFactory = (THREE) => {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = { uTime: { value: 8 }, uAspect: { value: 1.6 }, uPointer: { value: new THREE.Vector2() } };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  return {
    scene,
    camera,
    resize: (width, height) => {
      uniforms.uAspect.value = width / height;
    },
    update: (time, pointer) => {
      uniforms.uTime.value = time + 8;
      uniforms.uPointer.value.x += (pointer.x - uniforms.uPointer.value.x) * 0.04;
      uniforms.uPointer.value.y += (-pointer.y - uniforms.uPointer.value.y) * 0.04;
    },
  };
};

export function SmokeScene() {
  const ref = useScene({ factory, maxRatio: 0.5, fps: 40 });
  return <div ref={ref} className="scene absolute inset-0 -z-10" aria-hidden="true" />;
}
