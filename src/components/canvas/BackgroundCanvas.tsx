"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// 24 Car brands distributed across the viewport in a starry constellation
const BRAND_STARS = [
  { name: "BMW", x: 10, y: 8, duration: 4.2, delay: 0.2, size: "md" },
  { name: "Mercedes", x: 76, y: 11, duration: 5.3, delay: 1.1, size: "lg" },
  { name: "Volvo", x: 42, y: 6, duration: 3.8, delay: 2.3, size: "sm" },
  { name: "Seat", x: 89, y: 22, duration: 4.5, delay: 0.6, size: "sm" },
  { name: "Peugeot", x: 5, y: 24, duration: 5.6, delay: 3.1, size: "md" },
  { name: "Renault", x: 81, y: 34, duration: 4.1, delay: 1.7, size: "md" },
  { name: "Toyota", x: 26, y: 16, duration: 4.9, delay: 2.5, size: "lg" },
  { name: "Volkswagen", x: 60, y: 9, duration: 5.4, delay: 0.4, size: "lg" },
  { name: "Honda", x: 14, y: 38, duration: 3.9, delay: 3.4, size: "sm" },
  { name: "Audi", x: 68, y: 26, duration: 4.4, delay: 1.0, size: "md" },
  { name: "Fiat", x: 4, y: 50, duration: 5.1, delay: 2.7, size: "sm" },
  { name: "Ford", x: 91, y: 46, duration: 4.0, delay: 0.8, size: "md" },
  { name: "Opel", x: 12, y: 60, duration: 5.2, delay: 3.2, size: "sm" },
  { name: "Hyundai", x: 83, y: 58, duration: 3.7, delay: 1.5, size: "md" },
  { name: "Dacia", x: 7, y: 72, duration: 4.6, delay: 2.1, size: "sm" },
  { name: "Nissan", x: 73, y: 67, duration: 5.5, delay: 0.3, size: "lg" },
  { name: "Iveco", x: 17, y: 82, duration: 4.3, delay: 3.6, size: "sm" },
  { name: "Mazda", x: 87, y: 74, duration: 4.8, delay: 1.3, size: "md" },
  { name: "MG", x: 8, y: 91, duration: 3.6, delay: 2.9, size: "sm" },
  { name: "Mini", x: 64, y: 84, duration: 5.0, delay: 0.7, size: "sm" },
  { name: "Kia", x: 30, y: 90, duration: 4.7, delay: 3.3, size: "md" },
  { name: "Subaru", x: 77, y: 92, duration: 4.1, delay: 1.9, size: "md" },
  { name: "Suzuki", x: 48, y: 92, duration: 5.6, delay: 2.4, size: "sm" },
  { name: "Mitsubishi", x: 50, y: 20, duration: 4.5, delay: 1.4, size: "lg" },
];

const AMBIENT_STAR_POINTS = [
  { x: 20, y: 8, size: 1.5, duration: 3.2, delay: 0.5, opacity: 0.3 },
  { x: 85, y: 15, size: 2, duration: 4.5, delay: 1.2, opacity: 0.4 },
  { x: 35, y: 28, size: 1, duration: 2.8, delay: 2.1, opacity: 0.25 },
  { x: 92, y: 38, size: 2, duration: 5.1, delay: 0.9, opacity: 0.35 },
  { x: 10, y: 45, size: 1.5, duration: 3.7, delay: 1.8, opacity: 0.3 },
  { x: 60, y: 48, size: 1, duration: 4.2, delay: 3.0, opacity: 0.2 },
  { x: 25, y: 65, size: 2, duration: 4.8, delay: 0.3, opacity: 0.4 },
  { x: 80, y: 78, size: 1.5, duration: 3.4, delay: 2.5, opacity: 0.3 },
  { x: 40, y: 82, size: 2, duration: 5.3, delay: 1.7, opacity: 0.35 },
  { x: 70, y: 94, size: 1, duration: 3.1, delay: 0.8, opacity: 0.25 },
];

export default function BackgroundCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isMounted = true;
    let animationFrameId: number;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060709, 0.035);

    // 2. Camera setup with higher elevation to display the car higher on screen
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.85, 5.2);

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 4. Studio & Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0x0f172a, 2.2);
    scene.add(ambientLight);

    // Key Light (front-top-right)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
    keyLight.position.set(5, 7, 4);
    scene.add(keyLight);

    // Rim / Back Light (electric blue glow outlining the Lancer Evo contours)
    const rimLight = new THREE.DirectionalLight(0x3b82f6, 5.0);
    rimLight.position.set(-5, 5, -4);
    scene.add(rimLight);

    // Fill Light (soft cyan-blue tint from opposite side)
    const fillLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
    fillLight.position.set(-4, 3, 4);
    scene.add(fillLight);

    // Underbody / Ground bounce light
    const groundBounce = new THREE.PointLight(0x191970, 3.5, 12);
    groundBounce.position.set(0, -0.5, 0);
    scene.add(groundBounce);

    // 5. Model Loading & Centering (Positioned higher on screen)
    let carModel: THREE.Group | null = null;
    const modelPivot = new THREE.Group();
    // Raise model pivot vertically
    modelPivot.position.y = 0.28;
    scene.add(modelPivot);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    gltfLoader.load(
      "/mitsubishi_lancer_evolution_6.glb",
      (gltf) => {
        if (!isMounted) return;
        const model = gltf.scene;
        carModel = model;

        // Auto-center and normalize scale
        const bbox = new THREE.Box3().setFromObject(model);
        const center = bbox.getCenter(new THREE.Vector3());
        const size = bbox.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 3.6 / maxDim;

        model.position.x = -center.x * scale;
        // Raise model vertically inside pivot
        model.position.y = -bbox.min.y * scale - 0.25;
        model.position.z = -center.z * scale;
        model.scale.setScalar(scale);

        // Enhance materials
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.envMapIntensity = 1.5;
              if (mat.roughness !== undefined) {
                mat.roughness = Math.max(0.15, mat.roughness * 0.85);
              }
            }
          }
        });

        modelPivot.add(model);
        setIsLoaded(true);
      },
      undefined,
      (error) => {
        console.error("Error loading 3D GLB model:", error);
      }
    );

    // 6. Smooth Scroll Interpolation & Rotation
    let targetProgress = 0;
    let currentProgress = 0;
    const LERP_FACTOR = 0.06;

    // Resize handler with responsive camera positioning
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;

      // Adjust camera distance and position for mobile vs desktop
      if (width < 768) {
        camera.position.set(0, 0.95, 6.7);
        camera.fov = 48;
        modelPivot.position.y = 0.35;
      } else {
        camera.position.set(0, 0.85, 5.2);
        camera.fov = 45;
        modelPivot.position.y = 0.28;
      }

      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // 7. ScrollTrigger connection
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        targetProgress = self.progress;
      },
    });

    // 8. Animation & Render Loop
    let clock = new THREE.Clock();

    const animate = () => {
      if (!isMounted) return;

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth scroll progress LERP
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0001) {
        currentProgress += diff * LERP_FACTOR;
      } else {
        currentProgress = targetProgress;
      }

      // Elegant ping-pong oscillation angle across full page scroll
      const wave = (currentProgress * 1.5) % 2;
      const normalized = wave <= 1 ? wave : 2 - wave;
      
      // Calculate rotation with gentle idle breathing
      const targetRotationY = (normalized - 0.5) * Math.PI * 1.4 + Math.sin(elapsedTime * 0.4) * 0.05;
      const targetRotationX = Math.sin(elapsedTime * 0.3) * 0.02 + 0.02;

      modelPivot.rotation.y = THREE.MathUtils.lerp(modelPivot.rotation.y, targetRotationY, 0.08);
      modelPivot.rotation.x = THREE.MathUtils.lerp(modelPivot.rotation.x, targetRotationX, 0.05);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      isMounted = false;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      st.kill();
      dracoLoader.dispose();

      // Dispose Three.js scene & renderer
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#060709]">
      {/* 1. Subtle Twinkling Starfield of Car Brands (Behind the 3D model) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {BRAND_STARS.map((brand, idx) => (
          <div
            key={idx}
            className="brand-star absolute flex items-center gap-1.5 font-mono uppercase tracking-[0.25em] text-blue-200/50"
            style={{
              top: `${brand.y}%`,
              left: `${brand.x}%`,
              fontSize: brand.size === "sm" ? "10px" : brand.size === "lg" ? "12px" : "11px",
              // @ts-expect-error CSS variable
              "--duration": `${brand.duration}s`,
              "--delay": `${brand.delay}s`,
            }}
          >
            <span className="w-1 h-1 rounded-full bg-blue-400/80 shadow-[0_0_6px_#60a5fa] animate-pulse" />
            <span className="font-semibold drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]">
              {brand.name}
            </span>
          </div>
        ))}

        {/* Small scattered cosmic dust points */}
        {AMBIENT_STAR_POINTS.map((star, idx) => (
          <div
            key={`star-${idx}`}
            className="absolute rounded-full bg-white/40 animate-pulse"
            style={{
              top: `${star.y}%`,
              left: `${star.x}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* 2. 3D WebGL Canvas Container (In front of starfield) */}
      <div
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-1000 ${
          isLoaded ? "opacity-80" : "opacity-0"
        }`}
      />

      {/* 3. Cinematic gradient overlays for contrast and text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060709] via-transparent to-[#060709]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#060709]/30 to-[#060709]/90 pointer-events-none" />
    </div>
  );
}
