'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Card, MicroLabel } from '@/components/ui';

type FlowId = 'consumo' | 'salarios' | 'impuestos' | 'gasto' | 'export' | 'import' | 'transfer';

interface FlowDef {
  from: number;
  to: number;
  color: number;
  id: FlowId;
  label: string;
}

interface NodeDatum {
  name: string;
  color: number;
  pos: [number, number, number];
  info: string;
}

const NODE_DATA: NodeDatum[] = [
  {
    name: 'Hogares',
    color: 0x3b82f6,
    pos: [0, 0, 4],
    info: 'Los hogares consumen bienes, pagan impuestos y reciben salarios y transferencias. Su ahorro = ingresos - gastos - impuestos.',
  },
  {
    name: 'Empresas',
    color: 0x10b981,
    pos: [4, 0, 0],
    info: 'Las empresas producen bienes y servicios, pagan salarios, exportan e importan. El PIB se mide por su producción.',
  },
  {
    name: 'Gobierno',
    color: 0xef4444,
    pos: [0, 0, -4],
    info: 'El gobierno recauda impuestos, gasta en servicios públicos y hace transferencias. Su balance = impuestos - gasto - transferencias.',
  },
  {
    name: 'Sector Externo',
    color: 0x8b5cf6,
    pos: [-4, 0, 0],
    info: 'El comercio internacional. Exportaciones (dinero que entra) e importaciones (dinero que sale). Balance = X - M.',
  },
];

const FLOW_DEFS: FlowDef[] = [
  { from: 0, to: 1, color: 0x3b82f6, id: 'consumo', label: 'Consumo' },
  { from: 1, to: 0, color: 0x10b981, id: 'salarios', label: 'Salarios' },
  { from: 0, to: 2, color: 0xef4444, id: 'impuestos', label: 'Impuestos' },
  { from: 2, to: 1, color: 0xf59e0b, id: 'gasto', label: 'Gasto Público' },
  { from: 3, to: 1, color: 0x8b5cf6, id: 'export', label: 'Exportaciones' },
  { from: 1, to: 3, color: 0xec4899, id: 'import', label: 'Importaciones' },
  { from: 2, to: 0, color: 0x818cf8, id: 'transfer', label: 'Transferencias' },
];

type Flujos = Record<FlowId, number>;

const SCENARIOS: Record<string, Flujos> = {
  normal: { consumo: 65, salarios: 55, impuestos: 18, gasto: 15, export: 20, import: 22, transfer: 8 },
  recesion: { consumo: 35, salarios: 30, impuestos: 12, gasto: 20, export: 15, import: 18, transfer: 12 },
  boom: { consumo: 85, salarios: 75, impuestos: 25, gasto: 22, export: 30, import: 28, transfer: 10 },
  crisis: { consumo: 50, salarios: 40, impuestos: 10, gasto: 30, export: 18, import: 25, transfer: 15 },
};

const FLOW_LABELS: Record<FlowId, { desc: string; color: string; min: number; max: number }> = {
  consumo: { desc: 'Gasto de familias en bienes y servicios (Hogares → Empresas)', color: '#3b82f6', min: 0, max: 100 },
  salarios: { desc: 'Pago por trabajo y servicios (Empresas → Hogares)', color: '#10b981', min: 0, max: 100 },
  impuestos: { desc: 'Impuesto a la renta, IGV, etc. (Hogares → Gobierno)', color: '#FF4757', min: 0, max: 50 },
  gasto: { desc: 'Infraestructura, servicios, compras (Gobierno → Empresas)', color: '#F0A500', min: 0, max: 50 },
  export: { desc: 'Venta de productos al exterior (Ext. → Empresas)', color: '#8b5cf6', min: 0, max: 50 },
  import: { desc: 'Compra de productos del exterior (Empresas → Ext.)', color: '#ec4899', min: 0, max: 50 },
  transfer: { desc: 'Bonos, subsidios, pensiones (Gobierno → Hogares)', color: '#818cf8', min: 0, max: 30 },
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
  const particleSystemsRef = useRef<ParticleSystem[]>([]);
  const nodesRef = useRef<SceneNode[]>([]);

  const [flujos, setFlujos] = useState<Flujos>(SCENARIOS.normal);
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

  // Inicializa la escena Three.js una sola vez.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0f172a, 1);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 25;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;

    camera.position.set(12, 8, 12);
    controls.update();

    scene.add(new THREE.AmbientLight(0x404060, 0.6));
    const pointLight = new THREE.PointLight(0x4f46e5, 1.5, 50);
    pointLight.position.set(10, 15, 10);
    scene.add(pointLight);
    const pointLight2 = new THREE.PointLight(0xf59e0b, 1, 40);
    pointLight2.position.set(-10, -5, -10);
    scene.add(pointLight2);

    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 1500;
    const starsPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i++) {
      starsPositions[i] = (Math.random() - 0.5) * 100;
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    const starField = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0xffffff, size: 0.08 }));
    scene.add(starField);

    const nodes: SceneNode[] = [];
    const nodeMeshes: THREE.Mesh[] = [];

    NODE_DATA.forEach((data) => {
      const geometry = new THREE.SphereGeometry(0.8, 32, 32);
      const material = new THREE.MeshPhongMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.3,
        shininess: 100,
      });
      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(...data.pos);
      scene.add(sphere);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.1, 32),
        new THREE.MeshBasicMaterial({ color: data.color, transparent: true, opacity: 0.3, side: THREE.DoubleSide }),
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
      const count = 80;
      const positions = new Float32Array(count * 3);
      const offsets = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        offsets[i] = Math.random();
        const t = offsets[i];
        const p = new THREE.Vector3();
        p.lerpVectors(fromPos, toPos, t);
        p.y += Math.sin(t * Math.PI) * 1.5;
        positions[i * 3] = p.x;
        positions[i * 3 + 1] = p.y;
        positions[i * 3 + 2] = p.z;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: flow.color,
        size: 0.12,
        transparent: true,
        opacity: 0.8,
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
      mid.y += 1.5;

      const curve = new THREE.QuadraticBezierCurve3(fromPos, mid, toPos);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
      const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: flow.color, transparent: true, opacity: 0.15 }));
      scene.add(line);
    });

    let frameId = 0;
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
          const midY = Math.max(ps.fromPos.y, ps.toPos.y) + 1.5;
          const mt = 1 - t;

          positions[i * 3] = mt * mt * ps.fromPos.x + 2 * mt * t * ((ps.fromPos.x + ps.toPos.x) / 2) + t * t * ps.toPos.x;
          positions[i * 3 + 1] = mt * mt * ps.fromPos.y + 2 * mt * t * midY + t * t * ps.toPos.y;
          positions[i * 3 + 2] = mt * mt * ps.fromPos.z + 2 * mt * t * ((ps.fromPos.z + ps.toPos.z) / 2) + t * t * ps.toPos.z;
        }

        ps.mesh.geometry.attributes.position.needsUpdate = true;
      });

      nodes.forEach((node, i) => {
        node.ring.rotation.z = time * 0.5;
        node.mesh.position.y = node.data.pos[1] + Math.sin(time + i) * 0.1;
        node.ring.position.y = node.mesh.position.y;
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
          const mat = clicked.mesh.material as THREE.MeshPhongMaterial;
          mat.emissiveIntensity = 1;
          setTimeout(() => {
            mat.emissiveIntensity = 0.3;
          }, 500);
          setSelectedNode(clicked.data);
        }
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

  // Sincroniza la velocidad/tamaño/opacidad de las partículas con los sliders.
  useEffect(() => {
    particleSystemsRef.current.forEach((ps) => {
      const val = flujos[ps.flow.id];
      const { min, max } = FLOW_LABELS[ps.flow.id];
      const norm = (val - min) / (max - min || 1);
      ps.speed = 0.002 + norm * 0.012;
      ps.mesh.material.size = 0.06 + norm * 0.15;
      ps.mesh.material.opacity = 0.3 + norm * 0.7;
    });
  }, [flujos]);

  function aplicarEscenario(nombre: string) {
    setScenario(nombre);
    setFlujos(SCENARIOS[nombre]);
  }

  function actualizarFlujo(id: FlowId, valor: number) {
    setScenario('custom');
    setFlujos((prev) => ({ ...prev, [id]: valor }));
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
        <div>
          <div
            ref={containerRef}
            style={{
              width: '100%',
              height: '70vh',
              minHeight: 500,
              position: 'relative',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              border: '1px solid var(--border-hairline)',
            }}
          />
          {selectedNode && (
            <Card style={{ marginTop: 16 }}>
              <MicroLabel>{selectedNode.name}</MicroLabel>
              <p style={{ marginTop: 8, color: 'var(--text-muted)', fontSize: 13 }}>{selectedNode.info}</p>
            </Card>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
            {FLOW_DEFS.map((flow) => (
              <div key={flow.id} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: FLOW_LABELS[flow.id].color,
                    display: 'inline-block',
                  }}
                />
                {flow.label}
              </div>
            ))}
          </div>
        </div>

        <div>
          <Card style={{ marginBottom: 16 }}>
            <MicroLabel>Controles de flujo</MicroLabel>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0 16px' }}>
              {Object.keys(SCENARIOS).map((nombre) => (
                <button
                  key={nombre}
                  onClick={() => aplicarEscenario(nombre)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-pill)',
                    border: `1px solid ${scenario === nombre ? 'var(--brand)' : 'var(--border-hairline)'}`,
                    background: scenario === nombre ? 'var(--cyan-a12)' : 'transparent',
                    color: 'var(--text-primary)',
                    fontSize: 12,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                  }}
                >
                  {nombre}
                </button>
              ))}
            </div>

            {FLOW_DEFS.map((flow) => (
              <div key={flow.id} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: FLOW_LABELS[flow.id].color }}>{flow.label}</label>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: '2px 0 6px' }}>{FLOW_LABELS[flow.id].desc}</p>
                <input
                  type="range"
                  min={FLOW_LABELS[flow.id].min}
                  max={FLOW_LABELS[flow.id].max}
                  value={flujos[flow.id]}
                  onChange={(e) => actualizarFlujo(flow.id, Number(e.target.value))}
                  style={{ width: '100%', accentColor: FLOW_LABELS[flow.id].color }}
                />
                <div style={{ textAlign: 'right', fontSize: 12, fontWeight: 700, color: FLOW_LABELS[flow.id].color }}>
                  {flujos[flow.id]}
                </div>
              </div>
            ))}
          </Card>

          <Card>
            <MicroLabel>Indicadores</MicroLabel>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
              <StatMini label="PIB Aprox." value={stats.pib} color="var(--brand)" />
              <StatMini label="Ahorro" value={stats.ahorro} color={stats.ahorro >= 0 ? 'var(--data-up)' : 'var(--accent)'} />
              <StatMini
                label="Balance Fiscal"
                value={stats.balanceFiscal}
                color={stats.balanceFiscal >= 0 ? 'var(--data-up)' : 'var(--data-down)'}
                signed
              />
              <StatMini
                label="Bal. Comercial"
                value={stats.balanceComercial}
                color={stats.balanceComercial >= 0 ? 'var(--data-up)' : 'var(--data-down)'}
                signed
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatMini({ label, value, color, signed = false }: { label: string; value: number; color: string; signed?: boolean }) {
  return (
    <div style={{ background: 'var(--surface-well)', borderRadius: 'var(--radius)', padding: 12, textAlign: 'center' }}>
      <div style={{ fontSize: 20, fontWeight: 800, color }}>
        {signed && value >= 0 ? '+' : ''}
        {value}
      </div>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-tag)' }}>
        {label}
      </div>
    </div>
  );
}
