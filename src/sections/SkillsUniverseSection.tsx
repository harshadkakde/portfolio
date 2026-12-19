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
    accent: '#4D8DFF',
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
    accent: '#8CCBFF',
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
    accent: '#4D8DFF',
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
    accent: '#8CCBFF',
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
    accent: '#8CCBFF',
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
    accent: '#4D8DFF',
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
    accent: '#8CCBFF',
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
          <span className="font-mono text-xs tracking-[0.25em] text-[#4D8DFF] uppercase">
            04 // SKILLS UNIVERSE
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-[#F2F6FC] sm:text-5xl">
            Digital Brain Constellation
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs text-[#9EACC3]">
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
                  ? 'border-[#4D8DFF] bg-[#4D8DFF]/20 text-[#F2F6FC] shadow-[0_0_16px_rgba(77,141,255,0.3)]'
                  : 'border-[#1D2C46] bg-[#0B1426] text-[#9EACC3] hover:border-[#4D8DFF] hover:text-[#F2F6FC]'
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
            className="cinema-glass relative h-[380px] overflow-hidden rounded-3xl p-4 sm:h-[430px]"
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
                      stroke={isLit ? '#8CCBFF' : '#4D8DFF'}
                      strokeOpacity={isLit ? 0.85 : 0.25}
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
                  className={`absolute rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold whitespace-nowrap transition-all duration-300 sm:px-4 sm:py-2 sm:text-xs ${
                    !matchesFilter
                      ? 'border-[#1D2C46] bg-[#0B1426]/60 text-[#9EACC3]/40 opacity-45'
                      : isActive
                        ? 'z-20 scale-110 border-[#8CCBFF] bg-gradient-to-r from-[#4D8DFF] to-[#2563EB] text-[#F2F6FC] shadow-[0_0_26px_rgba(77,141,255,0.65)]'
                        : isConnected
                          ? 'z-10 border-[#4D8DFF] bg-[#101E35] text-[#F2F6FC] shadow-[0_0_16px_rgba(77,141,255,0.35)]'
                          : 'border-[#1D2C46] bg-[#0B1426]/90 text-[#9EACC3] hover:border-[#4D8DFF] hover:text-[#F2F6FC]'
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
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8CCBFF]">
                <Cpu className="h-4 w-4 text-[#4D8DFF]" />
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

            <h3 className="font-display mt-4 text-3xl font-bold text-[#F2F6FC]">
              {activeNode.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#9EACC3]">
              {activeNode.description}
            </p>
          </div>

          <div className="mt-6 border-t border-[#1D2C46] pt-4">
            <span className="mb-2 block font-mono text-[11px] text-[#8CCBFF] uppercase">
              ADDITIONAL TOOLS &amp; FOUNDATIONS
            </span>
            <div className="flex flex-wrap gap-2">
              {['C', 'VS Code', 'Claude', 'MS Office'].map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#1D2C46] bg-[#0B1426] px-3 py-1 font-mono text-[11px] text-[#9EACC3]"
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
