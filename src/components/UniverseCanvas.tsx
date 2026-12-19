import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { UniverseSection } from '../data/portfolioData';

interface UniverseCanvasProps {
  activeSection?: UniverseSection;
  introDone?: boolean;
}

const SECTION_COLORS: Record<UniverseSection, { primary: number; secondary: number }> = {
  hero: { primary: 0x8b5cf6, secondary: 0xe11d48 },
  profiles: { primary: 0xe11d48, secondary: 0x8b5cf6 },
  about: { primary: 0xa855f7, secondary: 0xf59e0b },
  skills: { primary: 0x38bdf8, secondary: 0x8b5cf6 },
  projects: { primary: 0xe11d48, secondary: 0xf59e0b },
  journey: { primary: 0xf59e0b, secondary: 0x8b5cf6 },
  achievements: { primary: 0x8b5cf6, secondary: 0x38bdf8 },
  contact: { primary: 0x7c3aed, secondary: 0xe11d48 },
};

/**
 * Interactive Three.js 3D background universe featuring:
 * - Atmospheric 3D particle starfield in neon violet, crimson & gold
 * - 3D spatial depth tunnel rings that the camera glides through on scroll
 * - Floating geometric neural core with wireframe + inner glow
 * - Cinematic camera fly-in when entering the universe
 * - Section-reactive lighting & mouse-responsive camera parallax
 */
export function UniverseCanvas({
  activeSection = 'hero',
  introDone = true,
}: UniverseCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetSectionRef = useRef<UniverseSection>(activeSection);
  const introDoneRef = useRef<boolean>(introDone);

  useEffect(() => {
    targetSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    introDoneRef.current = introDone;
  }, [introDone]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05030a, 0.04);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, introDoneRef.current ? 12 : 21);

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
    const particleCount = window.innerWidth < 768 ? 480 : 1350;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#e11d48'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#c4b5fd'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 44;
      positions[i3 + 1] = (Math.random() - 0.5) * 40;
      positions[i3 + 2] = (Math.random() - 0.5) * 38 - 6;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. Floating 3D Geometric Neural Core
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.5, 0.2, -3);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x3b0764,
      emissiveIntensity: 0.7,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.35, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.6,
      roughness: 0.25,
      metalness: 0.85,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const ringGeo = new THREE.TorusGeometry(3.5, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    coreGroup.add(ringMesh);

    // 3. Spatial Depth Tunnel Rings along Z-axis
    const tunnelRings: THREE.Mesh[] = [];
    const tunnelGeo = new THREE.TorusGeometry(7.5, 0.015, 8, 96);
    const tunnelMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.14,
    });

    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(tunnelGeo, tunnelMat);
      mesh.position.set(0, -i * 0.5, -4 - i * 4.5);
      scene.add(mesh);
      tunnelRings.push(mesh);
    }

    // 4. Mouse-Responsive & Section-Reactive Cinematic Lighting
    const ambient = new THREE.AmbientLight(0x2e1065, 1.25);
    scene.add(ambient);

    const primaryLight = new THREE.PointLight(0x8b5cf6, 20, 34);
    primaryLight.position.set(-5, 4, 6);
    scene.add(primaryLight);

    const secondaryLight = new THREE.PointLight(0xe11d48, 18, 34);
    secondaryLight.position.set(5, -3, 5);
    scene.add(secondaryLight);

    const targetPrimaryColor = new THREE.Color(0x8b5cf6);
    const targetSecondaryColor = new THREE.Color(0xe11d48);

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
      coreGroup.position.x = window.innerWidth < 768 ? 0 : 2.5;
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
      const paletteForSection = SECTION_COLORS[targetSectionRef.current];
      targetPrimaryColor.setHex(paletteForSection.primary);
      targetSecondaryColor.setHex(paletteForSection.secondary);
      primaryLight.color.lerp(targetPrimaryColor, 0.04);
      secondaryLight.color.lerp(targetSecondaryColor, 0.04);

      if (!prefersReducedMotion) {
        particles.rotation.y = elapsed * 0.024 + mouseX * 0.09;
        particles.rotation.x = elapsed * 0.01 + mouseY * 0.05;

        outerMesh.rotation.y = elapsed * 0.18;
        outerMesh.rotation.x = elapsed * 0.1;

        innerMesh.rotation.y = -elapsed * 0.32;
        innerMesh.rotation.z = elapsed * 0.2;

        ringMesh.rotation.z = elapsed * 0.16;

        tunnelRings.forEach((ring, idx) => {
          ring.rotation.z = elapsed * 0.03 * (idx % 2 === 0 ? 1 : -1);
        });

        primaryLight.position.x = -4.5 + mouseX * 3.8;
        primaryLight.position.y = 3 + mouseY * 3;
        secondaryLight.position.x = 4.5 - mouseX * 3.2;
        secondaryLight.position.y = -2 - mouseY * 2.5;

        const targetZ = introDoneRef.current ? 11.8 - scrollProgress * 5.2 : 20;
        camera.position.x += (mouseX * 0.95 - camera.position.x) * 0.045;
        camera.position.y += (mouseY * 0.6 - scrollProgress * 2.6 - camera.position.y) * 0.045;
        camera.position.z += (targetZ - camera.position.z) * 0.05;
        camera.lookAt(0, -scrollProgress * 1.6, -4);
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
      tunnelGeo.dispose();
      tunnelMat.dispose();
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
