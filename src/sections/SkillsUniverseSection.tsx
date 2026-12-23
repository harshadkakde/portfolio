import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

interface BrainNode {
  id: string;
  name: string;
  category: string;
  description: string;
  x: number; // %
  y: number; // %
  connections: string[];
  accent: string;
}

const BRAIN_NODES: BrainNode[] = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'CORE INTELLIGENCE',
    description:
      'B.Tech AIML specialization focused on root-cause reasoning, pattern intelligence, and AI-assisted systems.',
    x: 50,
    y: 44,
    connections: ['ml', 'python', 'web'],
    accent: '#9C5368',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'AI & ML',
    description:
      'Exploring machine learning foundations, structured data analysis, and repeat-pattern detection.',
    x: 24,
    y: 26,
    connections: ['ai', 'python'],
    accent: '#C58A9A',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'PROGRAMMING',
    description:
      'Harvard CS50P certified — primary language for AI/ML experiments, scripting, and problem-solving.',
    x: 76,
    y: 24,
    connections: ['ai', 'ml', 'cpp', 'git'],
    accent: '#F4EBDD',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'PROGRAMMING',
    description:
      'Object-oriented programming, algorithms, and foundational systems logic alongside C.',
    x: 82,
    y: 66,
    connections: ['python', 'github'],
    accent: '#C58A9A',
  },
  {
    id: 'web',
    name: 'Web Development',
    category: 'DEVELOPMENT',
    description:
      'Building responsive, interactive interfaces with React, TypeScript, Tailwind CSS, and modern 3D motion.',
    x: 20,
    y: 68,
    connections: ['ai', 'git', 'github'],
    accent: '#9C5368',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'WORKFLOW',
    description:
      'Version control, branching, and clean commit history for collaborative engineering.',
    x: 42,
    y: 78,
    connections: ['web', 'github', 'python'],
    accent: '#C58A9A',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'PLATFORM',
    description:
      'Hosting repositories, CI/CD Vercel deployments, and open-source portfolio builds (@harshadkakde).',
    x: 64,
    y: 80,
    connections: ['git', 'cpp', 'web'],
    accent: '#F4EBDD',
  },
];

const SKILL_FILTERS = ['ALL', 'CORE INTELLIGENCE', 'AI & ML', 'PROGRAMMING', 'DEVELOPMENT', 'WORKFLOW', 'PLATFORM'] as const;

export function SkillsUniverseSection() {
  const [activeId, setActiveId] = useState<string>('ai');
  const [activeFilter, setActiveFilter] = useState<(typeof SKILL_FILTERS)[number]>('ALL');
  const activeNode = BRAIN_NODES.find((n) => n.id === activeId) ?? BRAIN_NODES[0];

  // Subtle 3D camera shift based on hovered node position
  const tiltX = ((activeNode.y - 50) / 50) * -5;
  const tiltY = ((activeNode.x - 50) / 50) * 6;

  return (
    <section
      id="skills"
      aria-label="Futuristic Skills Universe"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-[#C58A9A] uppercase">
            04 // SKILLS UNIVERSE
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-[#F4EBDD] sm:text-5xl">
            Digital Brain Constellation
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs text-[#B8A59D]">
          Hover or tap any node to illuminate neural connections and inspect capabilities.
        </p>
      </div>

      {/* Category Filter Strip */}
      <div className="mb-6 flex flex-wrap gap-2">
        {SKILL_FILTERS.map((filter) => {
          const isSelected = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                if (filter !== 'ALL') {
                  const firstMatch = BRAIN_NODES.find((n) => n.category === filter);
                  if (firstMatch) setActiveId(firstMatch.id);
                }
              }}
              className={`rounded-full border px-3.5 py-1 font-mono text-[11px] transition ${
                isSelected
                  ? 'border-[#9C5368] bg-[#651D32]/55 text-[#F4EBDD] shadow-[0_0_16px_rgba(156,83,104,0.35)]'
                  : 'border-[#4A2632] bg-[#2A0B16] text-[#B8A59D] hover:border-[#9C5368] hover:text-[#F4EBDD]'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive 3D Constellation Map */}
        <div style={{ perspective: 1200 }} className="lg:col-span-8">
          <motion.div
            animate={{ rotateX: tiltX, rotateY: tiltY }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="cinema-glass relative h-[330px] overflow-hidden rounded-3xl p-4 sm:h-[420px]"
          >
            {/* Glowing Neural Connections */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {BRAIN_NODES.flatMap((node) =>
                node.connections.map((targetId) => {
                  if (node.id > targetId) return null;
                  const target = BRAIN_NODES.find((n) => n.id === targetId);
                  if (!target) return null;
                  const isLit =
                    activeNode.id === node.id ||
                    activeNode.id === target.id ||
                    activeNode.connections.includes(node.id) &&
                      activeNode.connections.includes(target.id);
                  return (
                    <line
                      key={`${node.id}-${target.id}`}
                      x1={node.x}
                      y1={node.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={isLit ? '#F4EBDD' : '#9C5368'}
                      strokeOpacity={isLit ? 0.85 : 0.28}
                      strokeWidth={isLit ? 0.65 : 0.35}
                      strokeDasharray={isLit ? 'none' : '1.5 1.5'}
                    />
                  );
                })
              )}
            </svg>

            {/* Floating Skill Nodes */}
            {BRAIN_NODES.map((node, idx) => {
              const isActive = activeNode.id === node.id;
              const isConnected = activeNode.connections.includes(node.id);
              const matchesFilter = activeFilter === 'ALL' || node.category === activeFilter;
              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setActiveId(node.id)}
                  onFocus={() => setActiveId(node.id)}
                  onClick={() => setActiveId(node.id)}
                  animate={{ y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                  transition={{
                    duration: 3.5 + (idx % 3),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap transition-all duration-300 sm:px-4 sm:py-2 sm:text-xs ${
                    !matchesFilter
                      ? 'border-[#4A2632] bg-[#2A0B16]/60 text-[#B8A59D]/40 opacity-45'
                      : isActive
                        ? 'z-20 scale-110 border-[#F4EBDD] bg-gradient-to-r from-[#651D32] to-[#9C5368] text-[#F4EBDD] shadow-[0_0_26px_rgba(156,83,104,0.6)]'
                        : isConnected
                          ? 'z-10 border-[#9C5368] bg-[#421321] text-[#F4EBDD] shadow-[0_0_16px_rgba(156,83,104,0.35)]'
                          : 'border-[#4A2632] bg-[#2A0B16]/90 text-[#E6D8C8] hover:border-[#9C5368] hover:text-[#F4EBDD]'
                  }`}
                >
                  {node.name}
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Active Node Inspector */}
        <div className="cinema-glass flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#C58A9A]">
                <Cpu className="h-4 w-4 text-[#C58A9A]" />
                {activeNode.category}
              </span>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: activeNode.accent,
                  boxShadow: `0 0 12px ${activeNode.accent}`,
                }}
              />
            </div>

            <h3 className="font-display mt-4 text-3xl font-bold text-[#F4EBDD]">
              {activeNode.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E6D8C8]/90">
              {activeNode.description}
            </p>
          </div>

          <div className="mt-6 border-t border-[#4A2632] pt-4">
            <span className="mb-2 block font-mono text-[11px] text-[#C58A9A] uppercase">
              ADDITIONAL TOOLS &amp; FOUNDATIONS
            </span>
            <div className="flex flex-wrap gap-2">
              {['C', 'VS Code', 'Claude', 'MS Office'].map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#4A2632] bg-[#2A0B16] px-3 py-1 font-mono text-[11px] text-[#E6D8C8]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
