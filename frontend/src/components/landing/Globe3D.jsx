import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const Globe3D = ({ size = 300 }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = size, h = size;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 2.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Globe
    const globeGeometry = new THREE.SphereGeometry(1, 64, 64);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x0d1117,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.05,
      wireframe: false,
      transparent: true,
      opacity: 0.9,
    });
    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    scene.add(globe);

    // Wireframe overlay
    const wireGeometry = new THREE.SphereGeometry(1.001, 24, 24);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
    scene.add(wireframe);

    // Atmosphere glow
    const atmosGeometry = new THREE.SphereGeometry(1.15, 32, 32);
    const atmosMaterial = new THREE.MeshPhongMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
    });
    const atmosphere = new THREE.Mesh(atmosGeometry, atmosMaterial);
    scene.add(atmosphere);

    // Glowing dots on globe surface (city nodes)
    const nodePositions = [
      [40.7128, -74.0060], [51.5074, -0.1278], [35.6762, 139.6503],
      [31.2304, 121.4737], [1.3521, 103.8198], [48.8566, 2.3522],
      [-33.8688, 151.2093], [55.7558, 37.6173], [19.0760, 72.8777],
      [25.2048, 55.2708], [-23.5505, -46.6333], [37.5665, 126.9780],
    ];

    nodePositions.forEach(([lat, lon]) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -(Math.sin(phi) * Math.cos(theta));
      const z = Math.sin(phi) * Math.sin(theta);
      const y = Math.cos(phi);

      const dotGeometry = new THREE.SphereGeometry(0.015, 8, 8);
      const dotMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);
      dot.position.set(x, y, z);
      globe.add(dot);

      // Pulse ring
      const ringGeometry = new THREE.RingGeometry(0.02, 0.035, 16);
      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.set(x * 1.01, y * 1.01, z * 1.01);
      ring.lookAt(0, 0, 0);
      globe.add(ring);
    });

    // Orbiting particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = 1.3 + Math.random() * 0.3;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.008, transparent: true, opacity: 0.6 });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0x00d4ff, 1);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);
    const backLight = new THREE.DirectionalLight(0x7b2ff7, 0.5);
    backLight.position.set(-5, -3, -5);
    scene.add(backLight);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    const handleMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / w - 0.5) * 2;
      mouseY = -((e.clientY - rect.top) / h - 0.5) * 2;
    };
    mount.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      globe.rotation.y += 0.003;
      wireframe.rotation.y += 0.003;
      particles.rotation.y -= 0.001;
      particles.rotation.x += 0.0005;
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      mount.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [size]);

  return <div ref={mountRef} style={{ width: size, height: size, cursor: 'grab' }} />;
};

export default Globe3D;
