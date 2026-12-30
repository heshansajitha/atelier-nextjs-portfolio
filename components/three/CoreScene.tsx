"use client";

import { useMemo } from "react";
import { useScene, type SceneFactory } from "@/components/three/useScene";

function buildFactory(accent: string): SceneFactory {
  return (THREE) => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 5.2, 10.5);
    camera.lookAt(0, 0, 0);
    const rig = new THREE.Group();
    scene.add(rig);

    const green = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.42, metalness: 0.25 });
    const shell = new THREE.MeshStandardMaterial({ color: "#eef0ec", roughness: 0.35, metalness: 0.2 });
    const steel = new THREE.MeshStandardMaterial({ color: "#8d9690", roughness: 0.3, metalness: 0.65 });
    const dark = new THREE.MeshStandardMaterial({ color: "#27302a", roughness: 0.5, metalness: 0.4 });

    const add = (geometry: ConstructorParameters<typeof THREE.Mesh>[0], material: InstanceType<typeof THREE.Material>, y: number, parent = rig) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = y;
      parent.add(mesh);
      return mesh;
    };

    add(new THREE.CylinderGeometry(2.25, 2.45, 0.3, 48), shell, -0.9);
    add(new THREE.CylinderGeometry(2.55, 2.65, 0.14, 48), steel, -1.14);
    add(new THREE.CylinderGeometry(0.95, 1.15, 1.15, 40), steel, -0.2);
    add(new THREE.CylinderGeometry(0.72, 0.72, 0.5, 40), shell, 0.62);
    add(new THREE.CylinderGeometry(0.45, 0.58, 0.34, 32), dark, 1.04);
    add(new THREE.SphereGeometry(0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), green, 1.2);

    const fins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.34, 0.62), shell, 36);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 36; i += 1) {
      const angle = (i / 36) * Math.PI * 2;
      dummy.position.set(Math.sin(angle) * 1.65, -0.55, Math.cos(angle) * 1.65);
      dummy.rotation.y = angle;
      dummy.updateMatrix();
      fins.setMatrixAt(i, dummy.matrix);
    }
    rig.add(fins);

    const ring = add(new THREE.TorusGeometry(1.65, 0.09, 12, 96), green, -0.3);
    ring.rotation.x = Math.PI / 2;
    const orbit = add(new THREE.TorusGeometry(2.95, 0.035, 8, 128), green, -0.7);
    orbit.rotation.x = Math.PI / 2;

    const head = new THREE.Shape();
    [[0, -0.22], [0.9, -0.22], [0.9, -0.5], [1.55, 0], [0.9, 0.5], [0.9, 0.22], [0, 0.22]].forEach(([x = 0, y = 0], i) =>
      i ? head.lineTo(x, y) : head.moveTo(x, y),
    );
    const arrow = new THREE.ExtrudeGeometry(head, { depth: 0.18, bevelEnabled: false });
    for (let i = 0; i < 4; i += 1) {
      const pivot = new THREE.Group();
      pivot.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
      const mesh = new THREE.Mesh(arrow, i % 2 ? green : dark);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(2.45, -1.02, 0);
      pivot.add(mesh);
      rig.add(pivot);
    }

    const satellites = new THREE.Group();
    for (let i = 0; i < 4; i += 1) {
      const angle = (i / 4) * Math.PI * 2;
      const node = add(new THREE.BoxGeometry(0.34, 0.34, 0.34), i % 2 ? shell : green, 0, satellites);
      node.position.set(Math.sin(angle) * 2.95, 0, Math.cos(angle) * 2.95);
    }
    satellites.position.y = -0.7;
    rig.add(satellites);

    scene.add(new THREE.HemisphereLight("#ffffff", "#4a5744", 1.7));
    const sun = new THREE.DirectionalLight("#ffffff", 2.1);
    sun.position.set(4, 7, 5);
    scene.add(sun);

    return {
      scene,
      camera,
      resize: (width, height) => {
        camera.aspect = width / height;
        camera.zoom = Math.min(1.15, Math.max(0.62, camera.aspect * 0.86));
        camera.updateProjectionMatrix();
      },
      update: (time, pointer) => {
        fins.rotation.y = time * 0.35;
        satellites.rotation.y = -time * 0.55;
        rig.rotation.y += (pointer.x * 0.9 + time * 0.08 - rig.rotation.y) * 0.06;
        rig.rotation.x += (pointer.y * 0.25 - rig.rotation.x) * 0.05;
        ring.position.y = -0.3 + Math.sin(time * 1.4) * 0.18;
      },
    };
  };
}

export function CoreScene({ accent }: { accent: string }) {
  const factory = useMemo(() => buildFactory(accent), [accent]);
  const ref = useScene({ factory, maxRatio: 1.5, fps: 60 });
  return (
    <div ref={ref} className="scene relative h-[19rem] w-full sm:h-[26rem] lg:h-[30rem]" role="img" aria-label="Three dimensional model of a runtime core with orbiting service nodes" />
  );
}
