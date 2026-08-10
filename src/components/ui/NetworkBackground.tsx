'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function NetworkBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Se captura el nodo ahora: para cuando corra la limpieza, mountRef.current
    // puede ser null o apuntar a otro elemento, y el canvas quedaría huérfano.
    const mountNode = mountRef.current;
    if (!mountNode) return;

    // Escena, cámara y renderizador
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountNode.appendChild(renderer.domElement);

    // Parámetros de la red económica (Súper optimizados para rendimiento global)
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const particleCount = isMobile ? 30 : 60; // Reducción drástica para eliminar el lag (O(N^2) math)
    const maxDistance = 40;
    const particles = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: THREE.Vector3[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 200;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
      particleVelocities.push(new THREE.Vector3((Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.2));
    }

    particles.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Material de los nodos (Cyan)
    const pMaterial = new THREE.PointsMaterial({
      color: 0x00C8E8,
      size: 1.5,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    });

    const particleSystem = new THREE.Points(particles, pMaterial);
    scene.add(particleSystem);

    // Líneas de conexión
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00C8E8,
      transparent: true,
      opacity: 0.15
    });
    
    const lineGeometry = new THREE.BufferGeometry();
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    camera.position.z = 120;

    // Interacción con el ratón
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.05;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Bucle de animación
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotación suave con el ratón
      scene.rotation.x += (mouseY * 0.01 - scene.rotation.x) * 0.05;
      scene.rotation.y += (mouseX * 0.01 - scene.rotation.y) * 0.05;
      scene.rotation.y += 0.001; // Rotación automática constante

      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      
      // Actualizar posiciones de nodos
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += particleVelocities[i].x;
        positions[i * 3 + 1] += particleVelocities[i].y;
        positions[i * 3 + 2] += particleVelocities[i].z;

        // Rebote en los bordes invisibles
        if (Math.abs(positions[i * 3]) > 100) particleVelocities[i].x *= -1;
        if (Math.abs(positions[i * 3 + 1]) > 100) particleVelocities[i].y *= -1;
        if (Math.abs(positions[i * 3 + 2]) > 100) particleVelocities[i].z *= -1;
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // Calcular y dibujar conexiones si están cerca
      const linePositions = [];
      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistance * maxDistance) {
            linePositions.push(
              positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
              positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
            );
          }
        }
      }
      lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      mountNode.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -2,
        pointerEvents: 'none',
        opacity: 0.35, // Sutil para no estorbar la lectura
      }}
    />
  );
}
