"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";

export interface SceneHandle {
  scene: Three.Scene;
  camera: Three.Camera;
  update: (time: number, pointer: { x: number; y: number }) => void;
  resize?: (width: number, height: number) => void;
}

export type SceneFactory = (three: typeof Three, renderer: Three.WebGLRenderer) => SceneHandle;

interface Options {
  factory: SceneFactory;
  maxRatio: number;
  fps: number;
}

export function useScene({ factory, maxRatio, fps }: Options) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let started = false;
    let visible = false;
    let frame = 0;
    let cleanup = () => {};
    let play = () => {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const low = memory <= 4 || (navigator.hardwareConcurrency ?? 8) <= 4;

    const start = async () => {
      started = true;
      const THREE = await import("three");
      if (disposed) return;
      let renderer: Three.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !low, powerPreference: "low-power" });
      } catch {
        host.dataset.webgl = "off";
        return;
      }
      host.appendChild(renderer.domElement);
      const handle = factory(THREE, renderer);
      const pointer = { x: 0, y: 0 };
      let ratio = Math.min(window.devicePixelRatio || 1, low ? maxRatio * 0.7 : maxRatio);
      let last = 0;
      let elapsed = 0;
      let slow = 0;
      const interval = 1000 / (low ? Math.min(fps, 30) : fps);

      const size = () => {
        const { clientWidth, clientHeight } = host;
        if (!clientWidth || !clientHeight) return;
        renderer.setPixelRatio(ratio);
        renderer.setSize(clientWidth, clientHeight, false);
        handle.resize?.(clientWidth, clientHeight);
        handle.update(elapsed, pointer);
        renderer.render(handle.scene, handle.camera);
      };

      const loop = (now: number) => {
        if (!visible || document.hidden) {
          frame = 0;
          return;
        }
        frame = requestAnimationFrame(loop);
        const delta = now - last;
        if (delta < interval - 2) return;
        last = now;
        elapsed += Math.min(delta, 100) / 1000;
        slow = delta > interval * 1.8 && delta < 500 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 24 && ratio > 0.3) {
          ratio *= 0.75;
          slow = 0;
          size();
        }
        handle.update(elapsed, pointer);
        renderer.render(handle.scene, handle.camera);
      };

      play = () => {
        if (!frame && visible && !document.hidden && !reduced) {
          last = performance.now();
          frame = requestAnimationFrame(loop);
        }
      };

      const move = (event: PointerEvent) => {
        pointer.x = event.clientX / window.innerWidth - 0.5;
        pointer.y = event.clientY / window.innerHeight - 0.5;
      };
      const observer = new ResizeObserver(size);
      observer.observe(host);
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("visibilitychange", play);
      size();
      host.dataset.webgl = "on";
      play();

      cleanup = () => {
        observer.disconnect();
        window.removeEventListener("pointermove", move);
        document.removeEventListener("visibilitychange", play);
        handle.scene.traverse((object) => {
          const mesh = object as Three.Mesh;
          mesh.geometry?.dispose();
          const material = mesh.material;
          if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
          else material?.dispose();
        });
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    };

    const watcher = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible && !started) void start();
        else play();
      },
      { rootMargin: "120px" },
    );
    watcher.observe(host);

    return () => {
      disposed = true;
      watcher.disconnect();
      cancelAnimationFrame(frame);
      cleanup();
    };
  }, [factory, maxRatio, fps]);

  return ref;
}
