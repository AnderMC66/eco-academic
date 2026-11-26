'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Fondo decorativo de red de nodos. Se monta desde el layout raíz, así que
 * corre en TODAS las páginas del sitio — de ahí tres decisiones:
 *
 * 1. El módulo se carga de forma diferida (ver `NetworkBackgroundLazy`): antes
 *    se importaba de forma estática y arrastraba three.js entero (~536 KB) a
 *    /login, /recursos y a cualquier ruta, para dibujar un adorno.
 * 2. Respeta `prefers-reduced-motion`. Los bloques CSS de globals.css no
 *    alcanzan a un bucle de requestAnimationFrame sobre WebGL: quien pidió
 *    menos movimiento seguía teniendo una animación 3D a pantalla completa.
 * 3. El devicePixelRatio se capa en 2 (igual que en Simulador3D). Sin tope, en
 *    un móvil de DPR 3 se renderizaban 9x los píxeles, a pantalla completa y
 *    en bucle permanente.
 */
const MAX_PIXEL_RATIO = 2;

export function NetworkBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Se captura el nodo ahora: para cuando corra la limpieza, mountRef.current
    // puede ser null o apuntar a otro elemento, y el canvas quedaría huérfano.
    const mountNode = mountRef.current;
    if (!mountNode) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    /** Monta la escena y devuelve su propia limpieza. */
    function arrancar(nodo: HTMLDivElement): () => void {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
      nodo.appendChild(renderer.domElement);

      // El cálculo de aristas es O(N²): de ahí que el número de nodos sea bajo.
      const isMobile = window.innerWidth < 768;
      const particleCount = isMobile ? 30 : 60;
      const maxDistance = 40;

      const particles = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particleCount * 3);
      const particleVelocities: THREE.Vector3[] = [];

      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 200;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
        particleVelocities.push(
          new THREE.Vector3(
            (Math.random() - 0.5) * 0.2,
            (Math.random() - 0.5) * 0.2,
            (Math.random() - 0.5) * 0.2,
          ),
        );
      }

      particles.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

      const pMaterial = new THREE.PointsMaterial({
        color: 0x00c8e8,
        size: 1.5,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
      });

      const particleSystem = new THREE.Points(particles, pMaterial);
      scene.add(particleSystem);

      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00c8e8,
        transparent: true,
        opacity: 0.15,
      });

      // El buffer de aristas se reserva UNA vez con el peor caso (todos los
      // pares conectados); luego solo se reescribe su contenido y su drawRange.
      // Antes se creaba un Float32BufferAttribute nuevo en cada frame —60
      // asignaciones por segundo, de forma permanente— sin liberar el anterior.
      const maxAristas = (particleCount * (particleCount - 1)) / 2;
      const lineVertices = new Float32Array(maxAristas * 6);
      const lineGeometry = new THREE.BufferGeometry();
      const lineAttribute = new THREE.BufferAttribute(lineVertices, 3);
      lineAttribute.setUsage(THREE.DynamicDrawUsage);
      lineGeometry.setAttribute('position', lineAttribute);

      const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lines);

      camera.position.z = 120;

      let mouseX = 0;
      let mouseY = 0;
      const handleMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX - window.innerWidth / 2) * 0.05;
        mouseY = (e.clientY - window.innerHeight / 2) * 0.05;
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
      };
      window.addEventListener('resize', handleResize);

      let animationFrameId = 0;
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        scene.rotation.x += (mouseY * 0.01 - scene.rotation.x) * 0.05;
        scene.rotation.y += (mouseX * 0.01 - scene.rotation.y) * 0.05;
        scene.rotation.y += 0.001; // Rotación automática constante

        const positions = particleSystem.geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          positions[i * 3] += particleVelocities[i].x;
          positions[i * 3 + 1] += particleVelocities[i].y;
          positions[i * 3 + 2] += particleVelocities[i].z;

          // Rebote en los bordes invisibles.
          if (Math.abs(positions[i * 3]) > 100) particleVelocities[i].x *= -1;
          if (Math.abs(positions[i * 3 + 1]) > 100) particleVelocities[i].y *= -1;
          if (Math.abs(positions[i * 3 + 2]) > 100) particleVelocities[i].z *= -1;
        }
        particleSystem.geometry.attributes.position.needsUpdate = true;

        let v = 0;
        for (let i = 0; i < particleCount; i++) {
          for (let j = i + 1; j < particleCount; j++) {
            const dx = positions[i * 3] - positions[j * 3];
            const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
            const dz = positions[i * 3 + 2] - positions[j * 3 + 2];

            if (dx * dx + dy * dy + dz * dz < maxDistance * maxDistance) {
              lineVertices[v++] = positions[i * 3];
              lineVertices[v++] = positions[i * 3 + 1];
              lineVertices[v++] = positions[i * 3 + 2];
              lineVertices[v++] = positions[j * 3];
              lineVertices[v++] = positions[j * 3 + 1];
              lineVertices[v++] = positions[j * 3 + 2];
            }
          }
        }
        lineAttribute.needsUpdate = true;
        lineGeometry.setDrawRange(0, v / 3);

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        // Sin esto quedaban colgando en la GPU la geometría y los materiales.
        particles.dispose();
        lineGeometry.dispose();
        pMaterial.dispose();
        lineMaterial.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === nodo) {
          nodo.removeChild(renderer.domElement);
        }
      };
    }

    // Se reevalúa si el usuario cambia la preferencia en caliente.
    let detener: (() => void) | null = null;

    const aplicarPreferencia = () => {
      detener?.();
      detener = null;
      // Con movimiento reducido no se monta nada: ni canvas, ni contexto WebGL,
      // ni bucle de animación.
      if (!motionQuery.matches) detener = arrancar(mountNode);
    };

    aplicarPreferencia();
    motionQuery.addEventListener('change', aplicarPreferencia);

    return () => {
      motionQuery.removeEventListener('change', aplicarPreferencia);
      detener?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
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
