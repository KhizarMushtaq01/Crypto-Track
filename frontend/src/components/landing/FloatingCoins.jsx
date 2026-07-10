import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const FloatingCoins = ({ width = 500, height = 400 }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Create coin meshes
    const coins = [];
    const coinColors = [0x00d4ff, 0x7b2ff7, 0x00ff88, 0xff8c00, 0xff4757, 0xf7c32a];
    
    for (let i = 0; i < 8; i++) {
      const geometry = new THREE.CylinderGeometry(0.6, 0.6, 0.08, 32);
      const material = new THREE.MeshPhongMaterial({
        color: coinColors[i % coinColors.length],
        emissive: coinColors[i % coinColors.length],
        emissiveIntensity: 0.2,
        shininess: 100,
        specular: 0xffffff,
      });
      const coin = new THREE.Mesh(geometry, material);
      
      coin.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 3
      );
      coin.rotation.x = Math.random() * Math.PI;
      coin.rotation.z = Math.random() * Math.PI * 0.3;
      
      // Random orbit data
      coin.userData = {
        orbitRadius: 1.5 + Math.random() * 2,
        orbitSpeed: (0.3 + Math.random() * 0.5) * (Math.random() > 0.5 ? 1 : -1),
        orbitOffset: Math.random() * Math.PI * 2,
        floatSpeed: 0.5 + Math.random() * 0.5,
        floatOffset: Math.random() * Math.PI * 2,
        rotSpeed: (0.01 + Math.random() * 0.02) * (Math.random() > 0.5 ? 1 : -1),
        baseY: coin.position.y,
      };
      
      scene.add(coin);
      coins.push(coin);
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    const light1 = new THREE.PointLight(0x00d4ff, 2, 20);
    light1.position.set(5, 5, 5);
    scene.add(light1);
    const light2 = new THREE.PointLight(0x7b2ff7, 1.5, 20);
    light2.position.set(-5, -5, 5);
    scene.add(light2);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const count = 300;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particlesMat = new THREE.PointsMaterial({ color: 0x00d4ff, size: 0.04, transparent: true, opacity: 0.4 });
    scene.add(new THREE.Points(particlesGeometry, particlesMat));

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      coins.forEach(coin => {
        const { floatSpeed, floatOffset, rotSpeed, baseY } = coin.userData;
        coin.position.y = baseY + Math.sin(t * floatSpeed + floatOffset) * 0.3;
        coin.rotation.y += rotSpeed;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [width, height]);

  return <div ref={mountRef} style={{ width, height }} />;
};

export default FloatingCoins;
