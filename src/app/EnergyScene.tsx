"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type EnergySceneProps = { variant?: "robot" | "crystal" | "lab"; className?: string };

export default function EnergyScene({ variant = "robot", className = "" }: EnergySceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      setFallback(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.15, variant === "lab" ? 8.7 : 7.5);
    const root = new THREE.Group();
    scene.add(root);

    scene.add(new THREE.HemisphereLight(0xdffaff, 0x1a2450, 2.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const blueLight = new THREE.PointLight(0x26caff, 18, 18);
    blueLight.position.set(-3, 0.5, 3);
    scene.add(blueLight);
    const violetLight = new THREE.PointLight(0x7b55ff, 12, 16);
    violetLight.position.set(3, -2, -1);
    scene.add(violetLight);

    const material = (color: string, metalness = 0.35, roughness = 0.25) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
    const white = material("#eaf8ff", 0.64, 0.24);
    const navy = material("#102b59", 0.62, 0.26);
    const blue = material("#159ce9", 0.55, 0.2);
    const cyan = new THREE.MeshStandardMaterial({ color: "#39e9ff", emissive: "#15a9e7", emissiveIntensity: 2.8, metalness: 0.35, roughness: 0.16 });
    const darkGlass = new THREE.MeshPhysicalMaterial({ color: "#07132f", metalness: 0.55, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08 });
    const gold = new THREE.MeshStandardMaterial({ color: "#ffc956", emissive: "#ff9c26", emissiveIntensity: 1.1, metalness: 0.6, roughness: 0.19 });

    const sphere = (geometry: THREE.BufferGeometry, mat: THREE.Material, position: [number, number, number], scale: [number, number, number] = [1, 1, 1]) => {
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      root.add(mesh);
      return mesh;
    };

    if (variant === "crystal") {
      const crystal = sphere(new THREE.OctahedronGeometry(1.22, 1), cyan, [0, 0, 0], [0.82, 1.22, 0.82]);
      crystal.rotation.set(0.2, 0.15, 0.15);
      const inner = sphere(new THREE.OctahedronGeometry(0.55, 0), gold, [0, 0, 0.04], [0.72, 1.1, 0.72]);
      inner.material = gold;
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.025, 10, 90), cyan);
      ringA.rotation.x = 0.95;
      root.add(ringA);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.018, 8, 90), gold);
      ringB.rotation.x = 1.6;
      ringB.rotation.y = 0.5;
      root.add(ringB);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.35, 0.2, 40), navy);
      base.position.y = -1.7;
      root.add(base);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.055, 12, 48), cyan);
      halo.position.y = -1.57;
      halo.rotation.x = Math.PI / 2;
      root.add(halo);
      root.userData.float = crystal;
    } else {
      const head = sphere(new THREE.SphereGeometry(0.68, 32, 24), white, [0, 0.83, 0], [1.03, 0.92, 0.8]);
      const face = sphere(new THREE.SphereGeometry(0.48, 32, 24), darkGlass, [0, 0.87, 0.49], [1.19, 0.62, 0.24]);
      const eyeMat = new THREE.MeshStandardMaterial({ color: "#68f5ff", emissive: "#20dfff", emissiveIntensity: 3.6 });
      sphere(new THREE.SphereGeometry(0.071, 18, 12), eyeMat, [-0.2, 0.91, 0.72], [0.85, 1.15, 0.5]);
      sphere(new THREE.SphereGeometry(0.071, 18, 12), eyeMat, [0.2, 0.91, 0.72], [0.85, 1.15, 0.5]);
      const earL = sphere(new THREE.CylinderGeometry(0.13, 0.17, 0.18, 12), blue, [-0.67, 0.83, 0], [1, 1.25, 1]);
      earL.rotation.z = Math.PI / 2;
      const earR = sphere(new THREE.CylinderGeometry(0.13, 0.17, 0.18, 12), blue, [0.67, 0.83, 0], [1, 1.25, 1]);
      earR.rotation.z = Math.PI / 2;
      const torso = sphere(new THREE.CylinderGeometry(0.48, 0.62, 1.05, 8), white, [0, -0.42, 0], [1, 1, 0.8]);
      torso.rotation.z = Math.PI;
      const chest = sphere(new THREE.OctahedronGeometry(0.28, 1), cyan, [0, -0.33, 0.46], [0.85, 1.15, 0.48]);
      chest.rotation.z = Math.PI / 4;
      const belt = sphere(new THREE.TorusGeometry(0.49, 0.045, 10, 36), blue, [0, -0.94, 0], [1, 0.56, 0.8]);
      belt.rotation.x = Math.PI / 2;
      const shoulderL = sphere(new THREE.SphereGeometry(0.24, 20, 16), blue, [-0.68, -0.1, 0], [1, 1, 0.92]);
      const shoulderR = sphere(new THREE.SphereGeometry(0.24, 20, 16), blue, [0.68, -0.1, 0], [1, 1, 0.92]);
      const armL = sphere(new THREE.CapsuleGeometry(0.15, 0.63, 5, 12), white, [-0.79, -0.54, 0], [1, 1, 0.85]);
      armL.rotation.z = -0.2;
      const armR = sphere(new THREE.CapsuleGeometry(0.15, 0.63, 5, 12), white, [0.79, -0.54, 0], [1, 1, 0.85]);
      armR.rotation.z = 0.2;
      const handL = sphere(new THREE.SphereGeometry(0.18, 16, 12), navy, [-0.84, -0.97, 0.03], [0.9, 1, 0.9]);
      const handR = sphere(new THREE.SphereGeometry(0.18, 16, 12), navy, [0.84, -0.97, 0.03], [0.9, 1, 0.9]);
      const thighL = sphere(new THREE.CapsuleGeometry(0.2, 0.48, 5, 12), white, [-0.32, -1.3, 0], [1, 1, 0.88]);
      const thighR = sphere(new THREE.CapsuleGeometry(0.2, 0.48, 5, 12), white, [0.32, -1.3, 0], [1, 1, 0.88]);
      const bootL = sphere(new THREE.BoxGeometry(0.48, 0.22, 0.68), navy, [-0.34, -1.72, 0.08], [1, 1, 1]);
      const bootR = sphere(new THREE.BoxGeometry(0.48, 0.22, 0.68), navy, [0.34, -1.72, 0.08], [1, 1, 1]);
      const bootGlowL = sphere(new THREE.BoxGeometry(0.31, 0.035, 0.08), cyan, [-0.34, -1.78, 0.43]);
      const bootGlowR = sphere(new THREE.BoxGeometry(0.31, 0.035, 0.08), cyan, [0.34, -1.78, 0.43]);
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.018, 8, 90), cyan);
      orbit.position.y = -0.1;
      orbit.rotation.x = 1.23;
      root.add(orbit);
      const shoulderLight = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), gold);
      shoulderLight.position.set(-0.69, -0.1, 0.2);
      root.add(shoulderLight);
      root.userData.parts = [head, face, torso, chest, shoulderL, shoulderR, armL, armR, handL, handR, thighL, thighR, bootL, bootR, bootGlowL, bootGlowR, orbit];
    }

    const particles = new THREE.Group();
    for (let index = 0; index < 34; index += 1) {
      const point = new THREE.Mesh(new THREE.SphereGeometry(index % 5 === 0 ? 0.035 : 0.018, 8, 6), index % 4 === 0 ? gold : cyan);
      point.position.set((Math.random() - 0.5) * 5.8, (Math.random() - 0.5) * 4.8, (Math.random() - 0.5) * 2.8 - 0.6);
      point.userData.phase = Math.random() * Math.PI * 2;
      particles.add(point);
    }
    scene.add(particles);

    const resize = () => {
      const width = Math.max(canvas.clientWidth, 1);
      const height = Math.max(canvas.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const clock = new THREE.Clock();
    let frame = 0;
    let animation = 0;
    const render = () => {
      const time = clock.getElapsedTime();
      if (variant === "crystal") {
        root.rotation.y = time * 0.26;
        root.rotation.z = Math.sin(time * 0.6) * 0.08;
      } else {
        root.rotation.y = Math.sin(time * 0.45) * 0.16;
        root.position.y = Math.sin(time * 1.45) * 0.07;
        const chest = root.children.find((item) => (item as THREE.Mesh).geometry?.type === "OctahedronGeometry") as THREE.Mesh | undefined;
        if (chest) chest.rotation.y = time * 0.7;
      }
      particles.children.forEach((particle) => {
        particle.position.y += Math.sin(time + Number(particle.userData.phase)) * 0.0008;
      });
      renderer.render(scene, camera);
      frame += 1;
      animation = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(animation);
      observer.disconnect();
      root.traverse((item) => {
        const object = item as THREE.Mesh;
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((entry) => entry.dispose());
        else object.material?.dispose();
      });
      particles.traverse((item) => {
        const object = item as THREE.Mesh;
        object.geometry?.dispose();
      });
      renderer.dispose();
      void frame;
    };
  }, [variant]);

  return (
    <div className={`energy-scene ${className}`} aria-label="Animasi 3D robot EVO dan kristal energi">
      {!fallback ? <canvas ref={canvasRef} /> : <div className="scene-fallback" aria-hidden="true"><span>🤖</span><i>✦</i></div>}
    </div>
  );
}
