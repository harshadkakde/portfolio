import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D background universe featuring:
 * - Atmospheric 3D particle starfield in neon violet, crimson & gold
 * - Floating geometric neural core with wireframe + inner glow
 * - Mouse-responsive lighting & camera parallax
 * - Scroll-driven depth progression
 */
export function UniverseCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05030a, 0.045);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      antialias: window.innerWidth >= 768,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.35 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x05030a, 0);
    container.appendChild(renderer.domElement);

    // 1. Atmospheric 3D Particle Starfield
    const particleCount = window.innerWidth < 768 ? 450 : 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#8b5cf6'), // Neon violet
      new THREE.Color('#e11d48'), // Crimson
      new THREE.Color('#f59e0b'), // Subtle gold
      new THREE.Color('#c4b5fd'), // Soft lavender
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 42;
      positions[i3 + 1] = (Math.random() - 0.5) * 38;
      positions[i3 + 2] = (Math.random() - 0.5) * 32 - 4;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. Floating 3D Geometric Neural Core
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.4, 0.2, -2.5);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.5, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x3b0764,
      emissiveIntensity: 0.65,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.35, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.85,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const ringGeo = new THREE.TorusGeometry(3.4, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    coreGroup.add(ringMesh);

    // 3. Mouse-Responsive Cinematic Lighting
    const ambient = new THREE.AmbientLight(0x2e1065, 1.2);
    scene.add(ambient);

    const violetLight = new THREE.PointLight(0x8b5cf6, 18, 30);
    violetLight.position.set(-5, 4, 6);
    scene.add(violetLight);

    const crimsonLight = new THREE.PointLight(0xe11d48, 16, 30);
    crimsonLight.position.set(5, -3, 5);
    scene.add(crimsonLight);

    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      coreGroup.position.x = window.innerWidth < 768 ? 0 : 2.4;
    };

    handleResize();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(animate);
        return;
      }
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        particles.rotation.y = elapsed * 0.025 + mouseX * 0.08;
        particles.rotation.x = elapsed * 0.01 + mouseY * 0.05;

        outerMesh.rotation.y = elapsed * 0.18;
        outerMesh.rotation.x = elapsed * 0.1;

        innerMesh.rotation.y = -elapsed * 0.32;
        innerMesh.rotation.z = elapsed * 0.2;

        ringMesh.rotation.z = elapsed * 0.15;

        // Smooth mouse-responsive light & camera depth
        violetLight.position.x = -4 + mouseX * 3.5;
        violetLight.position.y = 3 + mouseY * 3;
        crimsonLight.position.x = 4 - mouseX * 3;
        crimsonLight.position.y = -2 - mouseY * 2.5;

        camera.position.x += (mouseX * 0.85 - camera.position.x) * 0.04;
        camera.position.y += (mouseY * 0.55 - scrollProgress * 2.2 - camera.position.y) * 0.04;
        camera.position.z += (12 - scrollProgress * 3.5 - camera.position.z) * 0.04;
        camera.lookAt(0, -scrollProgress * 1.4, -2);
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      particleGeo.dispose();
      particleMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
