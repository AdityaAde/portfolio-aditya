"use client";

import { useMemo, useRef, useState, type PointerEvent } from "react";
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
import type { IconType } from "react-icons";
import { Euler, Vector3 } from "three";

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

const period = 24;
const phases = Array.from({ length: 49 }, (_, i) => (i / 48) * Math.PI * 2);
const timing = { dur: `${period}s`, repeatCount: "indefinite" } as const;

export function SkillsGlobe({ skills }: SkillsGlobeProps) {
  const sphere = useRef<SVGSVGElement>(null);
  const [pitch, setPitch] = useState(0.15);
  const [manualTime, setManualTime] = useState<number | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; pitch: number; time: number } | null>(null);
  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setManualTime(null);
    sphere.current?.unpauseAnimations();
  }
  const nodes = useMemo(() => createGlobeNodes(skills).map((node) => {
    const frames = phases.map((phase) => {
      const point = new Vector3(...node.position).applyEuler(new Euler(pitch, phase, 0));
      return {
        position: `${(250 + point.x * 78).toFixed(2)} ${(250 - point.y * 78).toFixed(2)}`,
        opacity: Math.max(0, Math.min(1, (point.z + 0.6) / 1.4)).toFixed(2),
      };
    });
    return { ...node, frames };
  }), [skills, pitch]);

  return (
    <div className="skills-globe-stage"
        onPointerDown={(event) => {
          const svg = sphere.current;
          if (!svg || drag.current || event.button !== 0) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          svg.pauseAnimations();
          setManualTime(svg.getCurrentTime());
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, pitch, time: svg.getCurrentTime() };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          const svg = sphere.current;
          if (!svg || !start || start.id !== event.pointerId) return;
          const width = svg.getBoundingClientRect().width;
          const time = start.time + (event.clientX - start.x) / width * period;
          setPitch(Math.max(-1.4, Math.min(1.4, start.pitch + (event.clientY - start.y) / width * Math.PI)));
          const phaseTime = ((time % period) + period) % period;
          svg.setCurrentTime(phaseTime);
          setManualTime(phaseTime);
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
    >
      <svg ref={sphere} className="skills-sphere" width="500" height="500" viewBox="10 10 480 480"
        role="img" aria-label={`Skills: ${skills.map(({ name }) => name).join(", ")}`}>
        <g transform="translate(250 250)" fill="none" stroke="#ff6338" strokeOpacity=".28">
          <circle r="166" fill="#1c1d1e" fillOpacity=".82" />
          {[-0.75, -0.42, 0, 0.42, 0.75].map(y => (
            <ellipse key={y} cy={166 * y * Math.cos(pitch)} rx={166 * Math.sqrt(1 - y * y)} ry={166 * Math.abs(Math.sin(pitch)) * Math.sqrt(1 - y * y)} />
          ))}
          {[0, 1, 2, 3, 4, 5].map(i => {
            const scales = phases.map(phase => `${Math.cos(phase + i * Math.PI / 6).toFixed(3)} 1`);
            return (
              <circle key={i} r="166" transform={`scale(${manualTime === null ? scales[0] : Math.cos(manualTime / period * Math.PI * 2 + i * Math.PI / 6) + " 1"})`} vectorEffect="non-scaling-stroke">
                {manualTime === null && <animateTransform attributeName="transform" type="scale" values={scales.join(";")} {...timing} />}
              </circle>
            );
          })}
        </g>
        {nodes.map(({ name, accent, frames, shortName, position }) => {
          const Icon = skillIcons[name];
          const point = manualTime === null ? null : new Vector3(...position).applyEuler(new Euler(pitch, manualTime / period * Math.PI * 2, 0));
          return (
            <g key={name} data-skill={name} transform={`translate(${point ? (250 + point.x * 78) + " " + (250 - point.y * 78) : frames[0].position})`} opacity={point ? Math.max(0, Math.min(1, (point.z + 0.6) / 1.4)) : frames[0].opacity}>
              {manualTime === null && <>
                <animateTransform attributeName="transform" type="translate" values={frames.map(f => f.position).join(";")} {...timing} />
                <animate attributeName="opacity" values={frames.map(f => f.opacity).join(";")} {...timing} />
              </>}
              <rect x="-17" y="-21" width="34" height="34" rx="4" fill="#202124" stroke={accent} />
              {Icon ? <Icon x={-11} y={-15} size={22} color={accent} /> :
                <text textAnchor="middle" fill={accent}>{shortName}</text>}
              <text y="28" textAnchor="middle" fontSize="12" fontWeight="650" fill="#e2e5eb"
                stroke="#202124" strokeWidth="3" paintOrder="stroke">{name}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
