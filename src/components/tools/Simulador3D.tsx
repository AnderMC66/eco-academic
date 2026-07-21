'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Card, MicroLabel, Tag } from '@/components/ui';

type FlowId = 'consumo' | 'salarios' | 'impuestos' | 'gasto' | 'export' | 'import' | 'transfer';

interface FlowDef {
  from: number;
  to: number;
  color: number;
  id: FlowId;
  label: string;
}

interface NodeDatum {
  id: string;
  name: string;
  icon: string;
  color: number;
  pos: [number, number, number];
  info: string;
}

const NODE_DATA: NodeDatum[] = [
  {
    id: 'hogares',
    name: 'Hogares (Familias)',
    icon: '🏠',
    color: 0x3b82f6,
    pos: [0, 0, 4.5],
    info: 'Las familias reciben ingresos por su trabajo y los gastan en consumir bienes. Lo que no gastan ni pagan en impuestos, lo ahorran.',
  },
  {
    id: 'empresas',
    name: 'Empresas',
    icon: '🏭',
    color: 0x10b981,
    pos: [4.5, 0, 0],
    info: 'Las empresas producen todo lo que compramos. Contratan trabajadores (pagando salarios) e invierten para crecer.',
  },
  {
    id: 'gobierno',
    name: 'Estado / Gobierno',
    icon: '🏛️',
    color: 0xef4444,
    pos: [0, 0, -4.5],
    info: 'El gobierno recauda impuestos de todos para pagar colegios, hospitales, obras públicas y entregar ayudas (transferencias).',
  },
  {
    id: 'exterior',
    name: 'Sector Externo (Mundo)',
    icon: '🌍',
    color: 0x8b5cf6,
    pos: [-4.5, 0, 0],
    info: 'El resto de países con los que comerciamos. Les vendemos nuestros productos (Exportaciones) y les compramos (Importaciones).',
  },
];

const FLOW_DEFS: FlowDef[] = [
  { from: 0, to: 1, color: 0x3b82f6, id: 'consumo', label: 'Consumo Familiar' },
  { from: 1, to: 0, color: 0x10b981, id: 'salarios', label: 'Salarios y Rentas' },
  { from: 0, to: 2, color: 0xef4444, id: 'impuestos', label: 'Pago de Impuestos' },
  { from: 2, to: 1, color: 0xf59e0b, id: 'gasto', label: 'Gasto Público (Obras, compras)' },
  { from: 3, to: 1, color: 0x8b5cf6, id: 'export', label: 'Exportaciones (Ingresa dinero)' },
  { from: 1, to: 3, color: 0xec4899, id: 'import', label: 'Importaciones (Sale dinero)' },
  { from: 2, to: 0, color: 0x818cf8, id: 'transfer', label: 'Bonos y Ayudas Sociales' },
];

type Flujos = Record<FlowId, number>;

const SCENARIOS: Record<string, { flujos: Flujos; descripcion: string; titulo: string }> = {
  normal: { 
    titulo: 'Economía Estable',
    descripcion: 'Una situación equilibrada. Hay consumo constante, el gobierno gasta de forma moderada y el comercio exterior está balanceado. Ideal para el crecimiento sostenido.',
    flujos: { consumo: 65, salarios: 55, impuestos: 18, gasto: 15, export: 20, import: 22, transfer: 8 } 
  },
  recesion: { 
    titulo: 'Recesión / Crisis',
    descripcion: 'Las familias tienen miedo y consumen poco (baja la demanda). Las empresas, al no vender, bajan los salarios. El gobierno intenta compensar dando más ayudas (bonos).',
    flujos: { consumo: 35, salarios: 30, impuestos: 12, gasto: 20, export: 15, import: 18, transfer: 12 } 
  },
  boom: { 
    titulo: 'Boom Económico (Sobrecalentamiento)',
    descripcion: 'Todos tienen dinero y gastan mucho. Las empresas producen a tope y suben salarios. Sin embargo, puede generar inflación (subida de precios) si no se controla.',
    flujos: { consumo: 85, salarios: 75, impuestos: 25, gasto: 22, export: 30, import: 28, transfer: 10 } 
  },
};

const FLOW_LABELS: Record<FlowId, { desc: string; color: string; min: number; max: number }> = {
  consumo: { desc: 'Dinero de familias a empresas', color: '#3b82f6', min: 0, max: 100 },
  salarios: { desc: 'Dinero de empresas a familias', color: '#10b981', min: 0, max: 100 },
  impuestos: { desc: 'Dinero de familias al Estado', color: '#FF4757', min: 0, max: 50 },
  gasto: { desc: 'Dinero del Estado a empresas', color: '#F0A500', min: 0, max: 50 },
  export: { desc: 'Dinero del Mundo a empresas', color: '#8b5cf6', min: 0, max: 50 },
  import: { desc: 'Dinero de empresas al Mundo', color: '#ec4899', min: 0, max: 50 },
  transfer: { desc: 'Dinero del Estado a familias', color: '#818cf8', min: 0, max: 30 },
};

interface ParticleSystem {
  mesh: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  flow: FlowDef;
  offsets: Float32Array;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  speed: number;
}

interface SceneNode {
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
  data: NodeDatum;
}

export function Simulador3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelsContainerRef = useRef<HTMLDivElement>(null);
  const particleSystemsRef = useRef<ParticleSystem[]>([]);
  const nodesRef = useRef<SceneNode[]>([]);
  const labelsRef = useRef<HTMLDivElement[]>([]);

  const [flujos, setFlujos] = useState<Flujos>(SCENARIOS.normal.flujos);
  const [scenario, setScenario] = useState('normal');
  const [selectedNode, setSelectedNode] = useState<NodeDatum | null>(null);

  const stats = useMemo(() => {
    const { consumo, salarios, impuestos, gasto, export: exp, import: imp, transfer } = flujos;
    return {
      pib: consumo + gasto + (exp - imp),
      ahorro: salarios - consumo - impuestos + transfer,
      balanceFiscal: impuestos - gasto - transfer,
      balanceComercial: exp - imp,
    };
  }, [flujos]);

  // Generar Insights en lenguaje sencillo
  const insights = useMemo(() => {
    const mensajes = [];
    if (stats.balanceFiscal < 0) {
      mensajes.push({ tipo: 'alerta', texto: 'El Gobierno está gastando más de lo que recauda (Déficit Fiscal). Tendrá que endeudarse.' });
    } else if (stats.balanceFiscal > 5) {
      mensajes.push({ tipo: 'ok', texto: 'El Gobierno tiene excedentes (Superávit). Puede ahorrar o invertir más.' });
    }

    if (stats.balanceComercial < 0) {
      mensajes.push({ tipo: 'alerta', texto: 'Compramos más al mundo de lo que le vendemos (Déficit Comercial). Sale más dinero del país del que entra.' });
    }

    if (stats.ahorro < 0) {
      mensajes.push({ tipo: 'peligro', texto: '¡Cuidado! Las familias están gastando más de lo que ganan. Se están endeudando peligrosamente.' });
    } else if (stats.ahorro > 20) {
      mensajes.push({ tipo: 'ok', texto: 'Las familias tienen buen nivel de ahorro para enfrentar crisis o invertir.' });
    }

    if (mensajes.length === 0) {
      mensajes.push({ tipo: 'info', texto: 'La economía se ve balanceada. Los flujos de dinero son saludables.' });
    }
    return mensajes;
  }, [stats]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050e1a, 1); // Navy background match
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 10;
    controls.maxDistance = 30;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controls.maxPolarAngle = Math.PI / 2 + 0.2; // Evitar ir muy por debajo del suelo

    camera.position.set(12, 10, 16);
    controls.update();

    scene.add(new THREE.AmbientLight(0x404060, 0.8));
    const pointLight = new THREE.PointLight(0x00c8e8, 1.5, 50);
    pointLight.position.set(10, 15, 10);
    scene.add(pointLight);
    const pointLight2 = new THREE.PointLight(0xf0a500, 1, 40);
    pointLight2.position.set(-10, -5, -10);
    scene.add(pointLight2);

    const nodes: SceneNode[] = [];
    const nodeMeshes: THREE.Mesh[] = [];

    // Crear grilla de piso
    const grid = new THREE.GridHelper(20, 20, 0x00c8e8, 0x00c8e8);
    if (!Array.isArray(grid.material)) {
        grid.material.opacity = 0.05;
        grid.material.transparent = true;
    }
    grid.position.y = -1.5;
    scene.add(grid);

    NODE_DATA.forEach((data) => {
      // Usamos geometrías más modernas (Octaedros suavizados u esferas)
      const geometry = new THREE.SphereGeometry(1, 32, 32);
      const material = new THREE.MeshPhysicalMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.4,
        roughness: 0.2,
        metalness: 0.8,
        clearcoat: 1.0,
      });
      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(...data.pos);
      scene.add(sphere);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.2, 1.4, 32),
        new THREE.MeshBasicMaterial({ color: data.color, transparent: true, opacity: 0.4, side: THREE.DoubleSide }),
      );
      ring.position.copy(sphere.position);
      ring.rotation.x = Math.PI / 2;
      scene.add(ring);

      nodes.push({ mesh: sphere, ring, data });
      nodeMeshes.push(sphere);
    });
    nodesRef.current = nodes;

    const particleSystems: ParticleSystem[] = [];

    FLOW_DEFS.forEach((flow) => {
      const fromPos = new THREE.Vector3(...NODE_DATA[flow.from].pos);
      const toPos = new THREE.Vector3(...NODE_DATA[flow.to].pos);
      const count = 100;
      const positions = new Float32Array(count * 3);
      const offsets = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        offsets[i] = Math.random();
        const t = offsets[i];
        const p = new THREE.Vector3();
        p.lerpVectors(fromPos, toPos, t);
        p.y += Math.sin(t * Math.PI) * 2;
        positions[i * 3] = p.x;
        positions[i * 3 + 1] = p.y;
        positions[i * 3 + 2] = p.z;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: flow.color,
        size: 0.15,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      particleSystems.push({ mesh: points, flow, offsets, fromPos, toPos, speed: 0.005 });
    });
    particleSystemsRef.current = particleSystems;

    FLOW_DEFS.forEach((flow) => {
      const fromPos = new THREE.Vector3(...NODE_DATA[flow.from].pos);
      const toPos = new THREE.Vector3(...NODE_DATA[flow.to].pos);
      const mid = fromPos.clone().lerp(toPos, 0.5);
      mid.y += 2;

      const curve = new THREE.QuadraticBezierCurve3(fromPos, mid, toPos);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
      const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: flow.color, transparent: true, opacity: 0.2 }));
      scene.add(line);
    });

    let frameId = 0;
    const tempV = new THREE.Vector3();

    function animate() {
      frameId = requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      particleSystems.forEach((ps) => {
        const positions = ps.mesh.geometry.attributes.position.array as Float32Array;
        const count = positions.length / 3;

        for (let i = 0; i < count; i++) {
          ps.offsets[i] += ps.speed;
          if (ps.offsets[i] > 1) ps.offsets[i] -= 1;

          const t = ps.offsets[i];
          const midY = Math.max(ps.fromPos.y, ps.toPos.y) + 2;
          const mt = 1 - t;

          positions[i * 3] = mt * mt * ps.fromPos.x + 2 * mt * t * ((ps.fromPos.x + ps.toPos.x) / 2) + t * t * ps.toPos.x;
          positions[i * 3 + 1] = mt * mt * ps.fromPos.y + 2 * mt * t * midY + t * t * ps.toPos.y;
          positions[i * 3 + 2] = mt * mt * ps.fromPos.z + 2 * mt * t * ((ps.fromPos.z + ps.toPos.z) / 2) + t * t * ps.toPos.z;
        }

        ps.mesh.geometry.attributes.position.needsUpdate = true;
      });

      nodes.forEach((node, i) => {
        node.ring.rotation.z = time * 0.5;
        node.mesh.position.y = node.data.pos[1] + Math.sin(time * 2 + i) * 0.15;
        node.ring.position.y = node.mesh.position.y;
        
        // Proyectar coordenadas 3D a 2D para las etiquetas HTML
        if (labelsRef.current[i] && container) {
            tempV.copy(node.mesh.position);
            tempV.y += 1.5; // Offset arriba de la esfera
            tempV.project(camera);
            
            const x = (tempV.x *  .5 + .5) * container.clientWidth;
            const y = (tempV.y * -.5 + .5) * container.clientHeight;
            
            labelsRef.current[i].style.transform = `translate(-50%, -50%) translate(${x}px,${y}px)`;
            labelsRef.current[i].style.zIndex = tempV.z > 1 ? '-1' : '10'; // Ocultar si está detrás de la cámara
            labelsRef.current[i].style.opacity = tempV.z > 1 ? '0' : '1';
        }
      });

      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    function handleResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', handleResize);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    function handleClick(event: MouseEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);

      if (intersects.length > 0) {
        const clicked = nodes.find((n) => n.mesh === intersects[0].object);
        if (clicked) {
          const mat = clicked.mesh.material as THREE.MeshPhysicalMaterial;
          mat.emissiveIntensity = 1.2;
          setTimeout(() => {
            mat.emissiveIntensity = 0.4;
          }, 500);
          setSelectedNode(clicked.data);
        }
      } else {
        setSelectedNode(null);
      }
    }
    renderer.domElement.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', handleClick);
      cancelAnimationFrame(frameId);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          const material = obj.material;
          if (Array.isArray(material)) material.forEach((m) => m.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    particleSystemsRef.current.forEach((ps) => {
      const val = flujos[ps.flow.id];
      const { min, max } = FLOW_LABELS[ps.flow.id];
      const norm = (val - min) / (max - min || 1);
      ps.speed = 0.003 + norm * 0.012;
      ps.mesh.material.size = 0.08 + norm * 0.15;
      ps.mesh.material.opacity = 0.4 + norm * 0.6;
    });
  }, [flujos]);

  function aplicarEscenario(nombre: string) {
    setScenario(nombre);
    setFlujos(SCENARIOS[nombre].flujos);
  }

  function actualizarFlujo(id: FlowId, valor: number) {
    setScenario('custom');
    setFlujos((prev) => ({ ...prev, [id]: valor }));
  }

  const getInsightColor = (tipo: string) => {
    switch (tipo) {
      case 'alerta': return 'var(--accent)';
      case 'peligro': return 'var(--data-down)';
      case 'ok': return 'var(--data-up)';
      default: return 'var(--brand)';
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24, marginTop: 16 }}>
      
      {/* Selector de Escenarios Didáctico */}
      <Card padding={24} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
            <MicroLabel>Contexto Económico</MicroLabel>
            <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', margin: '8px 0' }}>¿Qué pasa en la economía cuando...?</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                Selecciona una situación para ver cómo reacciona el dinero en el país. El <b>PIB</b> mide toda la riqueza producida.
            </p>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {Object.entries(SCENARIOS).map(([key, data]) => (
            <button
                key={key}
                onClick={() => aplicarEscenario(key)}
                style={{
                padding: '10px 18px',
                borderRadius: 'var(--radius)',
                border: `1px solid ${scenario === key ? 'var(--brand)' : 'var(--border-strong)'}`,
                background: scenario === key ? 'var(--cyan-a12)' : 'var(--surface-input)',
                color: 'var(--text-primary)',
                fontSize: 14,
                fontWeight: scenario === key ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flex: 1,
                minWidth: 160
                }}
            >
                {data.titulo}
            </button>
            ))}
        </div>
        {scenario !== 'custom' && (
            <div style={{ padding: 16, background: 'var(--cyan-a05)', borderRadius: 'var(--radius)', borderLeft: '3px solid var(--brand)', fontSize: 14 }}>
                {SCENARIOS[scenario].descripcion}
            </div>
        )}
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24, alignItems: 'start' }}>
        {/* Contenedor del Simulador 3D */}
        <div style={{ position: 'relative' }}>
          <div
            ref={containerRef}
            style={{
              width: '100%',
              height: '65vh',
              minHeight: 450,
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              border: '1px solid var(--border-hairline)',
              boxShadow: 'var(--shadow-card)'
            }}
          />
          {/* Capa HTML sobre el Canvas para los Labels 3D */}
          <div ref={labelsContainerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
             {NODE_DATA.map((node, i) => (
                 <div 
                    key={node.id} 
                    ref={(el) => { if (el) labelsRef.current[i] = el; }}
                    style={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        background: 'rgba(5, 14, 26, 0.85)',
                        backdropFilter: 'blur(4px)',
                        border: `1px solid #${node.color.toString(16).padStart(6, '0')}`,
                        padding: '4px 10px',
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'white',
                        whiteSpace: 'nowrap',
                        boxShadow: `0 0 10px rgba(0,0,0,0.5)`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6
                    }}
                 >
                     <span style={{ fontSize: 14 }}>{node.icon}</span>
                     {node.name}
                 </div>
             ))}
          </div>

          {selectedNode && (
            <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
                <Card cornerAccent style={{ borderColor: `#${selectedNode.color.toString(16).padStart(6, '0')}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 24 }}>{selectedNode.icon}</span>
                    <h3 style={{ fontSize: 16, fontFamily: 'var(--font-display)', margin: 0 }}>{selectedNode.name}</h3>
                </div>
                <p style={{ marginTop: 8, color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.5 }}>{selectedNode.info}</p>
                </Card>
            </div>
          )}
        </div>

        {/* Panel Lateral: Diagnóstico y Controles Manuales */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          <Card>
            <MicroLabel>Diagnóstico Actual</MicroLabel>
            
            {/* Indicadores Clave Simplificados */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, margin: '16px 0' }}>
              <StatMini label="Tamaño Economía (PIB)" value={stats.pib} color="var(--brand)" />
              <StatMini label="Ahorro Familias" value={stats.ahorro} color={stats.ahorro >= 0 ? 'var(--data-up)' : 'var(--data-down)'} />
            </div>

            {/* Panel de Insights (Lenguaje Natural) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {insights.map((insight, idx) => (
                    <div key={idx} style={{ 
                        display: 'flex', 
                        gap: 12, 
                        alignItems: 'flex-start',
                        padding: 12,
                        background: 'var(--surface-well)',
                        borderLeft: `3px solid ${getInsightColor(insight.tipo)}`,
                        borderRadius: '0 4px 4px 0'
                    }}>
                        <span style={{ fontSize: 16, marginTop: -2 }}>
                            {insight.tipo === 'ok' ? '✅' : insight.tipo === 'alerta' ? '⚠️' : insight.tipo === 'peligro' ? '🚨' : '💡'}
                        </span>
                        <span style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                            {insight.texto}
                        </span>
                    </div>
                ))}
            </div>
          </Card>

          <Card>
            <MicroLabel>Modificar Flujos Manualmente</MicroLabel>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16, marginTop: 4 }}>
                Mueve los controles para ver cómo una decisión afecta a los demás actores en tiempo real.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {FLOW_DEFS.map((flow) => (
                <div key={flow.id} style={{ background: 'var(--surface-well)', padding: 12, borderRadius: 'var(--radius)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <label style={{ fontSize: 13, fontWeight: 600, color: FLOW_LABELS[flow.id].color }}>{flow.label}</label>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', background: 'var(--surface-card)', padding: '2px 6px', borderRadius: 4 }}>
                            {flujos[flow.id]}
                        </span>
                    </div>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: '0 0 10px 0', minHeight: 30 }}>
                        {FLOW_LABELS[flow.id].desc}
                    </p>
                    <input
                        type="range"
                        min={FLOW_LABELS[flow.id].min}
                        max={FLOW_LABELS[flow.id].max}
                        value={flujos[flow.id]}
                        onChange={(e) => actualizarFlujo(flow.id, Number(e.target.value))}
                        style={{ width: '100%', accentColor: FLOW_LABELS[flow.id].color }}
                    />
                </div>
                ))}
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}

function StatMini({ label, value, color, signed = false }: { label: string; value: number; color: string; signed?: boolean }) {
  return (
    <div style={{ background: 'var(--surface-input)', borderRadius: 'var(--radius)', padding: '16px 12px', textAlign: 'center', border: '1px solid var(--border-soft)' }}>
      <div style={{ fontSize: 24, fontWeight: 800, color, fontFamily: 'var(--font-mono)' }}>
        {signed && value >= 0 ? '+' : ''}
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-primary)', fontWeight: 600, marginTop: 4 }}>
        {label}
      </div>
    </div>
  );
}
