"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import {
  SiAndroid,
  SiApple,
  SiDart,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGo,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { Skill } from "@/src/features/portfolio/data/portfolio";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import type { Group } from "three";
import { Vector3 } from "three";

type SkillsGlobeProps = {
  skills: Skill[];
};

type GlobeNode = Skill & {
  shortName: string;
  position: [number, number, number];
};

const categoryWeight: Record<Skill["category"], number> = {
  mobile: 1.18,
  frontend: 1.06,
  backend: 0.98,
  database: 0.92,
  tools: 0.86,
};

const skillIcons: Record<string, IconType> = {
  Android: SiAndroid,
  Dart: SiDart,
  Docker: SiDocker,
  Firebase: SiFirebase,
  Flutter: SiFlutter,
  Git: SiGit,
  Golang: SiGo,
  iOS: SiApple,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  "Next.js": SiNextdotjs,
  PostgreSQL: SiPostgresql,
  React: SiReact,
  Redis: SiRedis,
  Supabase: SiSupabase,
  Tailwind: SiTailwindcss,
  TypeScript: SiTypescript,
};

function createGlobeNodes(skills: Skill[]): GlobeNode[] {
  const radius = 2.28;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return skills.map((skill, index) => {
    const y = 1 - ((index + 0.5) / Math.max(skills.length, 1)) * 2;
    const radial = Math.sqrt(1 - y * y);
    const theta = (index + 0.35) * goldenAngle;
    const weightedRadius = radius * categoryWeight[skill.category];

    return {
      ...skill,
      shortName: skill.name
        .split(/[\s.]+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2),
      position: [
        Math.cos(theta) * radial * weightedRadius,
        y * weightedRadius * 0.78,
        Math.sin(theta) * radial * weightedRadius,
      ],
    };
  });
}

function SkillGlobeNode({ node }: { node: GlobeNode }) {
  const anchorRef = useRef<Group>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const { camera } = useThree();
  const worldPosition = useMemo(() => new Vector3(), []);
  const cameraDirection = useMemo(() => new Vector3(), []);
  const nodeDirection = useMemo(() => new Vector3(), []);
  const Icon = skillIcons[node.name];

  useFrame(() => {
    if (!anchorRef.current || !labelRef.current) {
      return;
    }

    anchorRef.current.getWorldPosition(worldPosition);
    cameraDirection.copy(camera.position).normalize();

    const facingCamera = nodeDirection.copy(worldPosition).normalize().dot(cameraDirection);
    const isFrontFacing = facingCamera > -0.28;
    const depthOpacity = Math.min(1, Math.max(0, (facingCamera + 0.28) / 0.62));

    labelRef.current.style.opacity = isFrontFacing ? String(depthOpacity) : "0";
    labelRef.current.style.pointerEvents = isFrontFacing ? "auto" : "none";
    labelRef.current.style.transform = `scale(${isFrontFacing ? 0.92 + depthOpacity * 0.08 : 0.88})`;
  });

  return (
    <group ref={anchorRef} position={node.position}>
      <Html center occlude={false}>
        <div
          className="globe-skill-card"
          ref={labelRef}
          style={{ "--skill-accent": node.accent } as CSSProperties}
        >
          <span>{Icon ? <Icon aria-hidden="true" /> : node.shortName}</span>
          <strong>{node.name}</strong>
        </div>
      </Html>
    </group>
  );
}

function GlobeScene({ skills }: SkillsGlobeProps) {
  const groupRef = useRef<Group>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const nodes = useMemo(() => createGlobeNodes(skills), [skills]);

  useFrame((_, delta) => {
    if (!groupRef.current || isInteracting) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.18;
    groupRef.current.rotation.x = Math.sin(Date.now() * 0.00025) * 0.08;
  });

  return (
    <>
      <ambientLight intensity={1.6} />
      <pointLight color="#ff6338" intensity={14} position={[3, 3, 4]} />
      <pointLight color="#3b82f6" intensity={8} position={[-4, -2, 3]} />

      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[2.08, 48, 48]} />
          <meshStandardMaterial color="#141414" transparent opacity={0.16} wireframe />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.18, 0.012, 12, 140]} />
          <meshBasicMaterial color="#ff6338" transparent opacity={0.36} />
        </mesh>
        <mesh rotation={[0.85, 0.3, 0.35]}>
          <torusGeometry args={[2.18, 0.01, 12, 140]} />
          <meshBasicMaterial color="#ff6338" transparent opacity={0.24} />
        </mesh>
        <mesh rotation={[-0.85, -0.3, 0.35]}>
          <torusGeometry args={[2.18, 0.01, 12, 140]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.18} />
        </mesh>

        {nodes.map((node) => (
          <SkillGlobeNode node={node} key={node.name} />
        ))}
      </group>

      <OrbitControls
        autoRotate={false}
        enableDamping
        enablePan={false}
        enableZoom={false}
        rotateSpeed={0.55}
        onEnd={() => setTimeout(() => setIsInteracting(false), 900)}
        onStart={() => setIsInteracting(true)}
      />
    </>
  );
}

export function SkillsGlobe({ skills }: SkillsGlobeProps) {
  return (
    <div className="skills-globe-stage">
      <Canvas camera={{ position: [0, 0, 7.4], fov: 36 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
        <GlobeScene skills={skills} />
      </Canvas>
    </div>
  );
}
