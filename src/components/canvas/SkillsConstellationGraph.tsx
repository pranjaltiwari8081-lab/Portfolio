import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';

interface Node {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glowColor: string;
  proficiency: number;
  highlight?: boolean;
}

interface Edge {
  source: string;
  target: string;
  weight: number;
}

interface SkillsConstellationGraphProps {
  onSelectSkill: (skillName: string, category: string) => void;
  selectedSkillName?: string;
}

const CATEGORY_COLORS: Record<string, { color: string; glow: string }> = {
  Programming: { color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.7)' },
  'Machine Learning': { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.7)' },
  'Deep Learning': { color: '#f97316', glow: 'rgba(249, 115, 22, 0.7)' },
  'Generative AI': { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.7)' },
  'Agentic AI & Tools': { color: '#14b8a6', glow: 'rgba(20, 184, 166, 0.7)' },
  'Data Analysis': { color: '#10b981', glow: 'rgba(16, 185, 129, 0.7)' },
  'Backend & Developer Tools': { color: '#6366f1', glow: 'rgba(99, 102, 241, 0.7)' },
  'Core CS': { color: '#ec4899', glow: 'rgba(236, 72, 153, 0.7)' },
};

export const SkillsConstellationGraph: React.FC<SkillsConstellationGraphProps> = ({
  onSelectSkill,
  selectedSkillName,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const nodesRef = useRef<Node[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const isDraggingRef = useRef(false);
  const dragNodeRef = useRef<Node | null>(null);
  const hoveredNodeRef = useRef<Node | null>(null);
  const selectedSkillRef = useRef<string | undefined>(selectedSkillName);
  const onSelectSkillRef = useRef(onSelectSkill);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    selectedSkillRef.current = selectedSkillName;
  }, [selectedSkillName]);

  useEffect(() => {
    onSelectSkillRef.current = onSelectSkill;
  }, [onSelectSkill]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = Math.max(480, Math.min(560, window.innerHeight * 0.65)));

    // Build nodes only once on mount
    const nodes: Node[] = [];
    const categories = portfolioData.skillCategories;
    const numCategories = categories.length;
    const centerX = width / 2;
    const centerY = height / 2;
    const clusterRadius = Math.min(width, height) * 0.34;

    categories.forEach((cat, catIdx) => {
      const angle = (catIdx / numCategories) * Math.PI * 2 - Math.PI / 2;
      const catCenterX = centerX + Math.cos(angle) * clusterRadius;
      const catCenterY = centerY + Math.sin(angle) * (clusterRadius * 0.85);
      const palette = CATEGORY_COLORS[cat.category] || {
        color: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.7)',
      };

      cat.skills.forEach((sk, skIdx) => {
        const subAngle = (skIdx / cat.skills.length) * Math.PI * 2 + angle;
        const dist = 34 + (skIdx % 3) * 20;
        const nx = catCenterX + Math.cos(subAngle) * dist;
        const ny = catCenterY + Math.sin(subAngle) * dist;

        nodes.push({
          id: sk.name,
          name: sk.name,
          category: cat.category,
          x: Math.max(45, Math.min(width - 45, nx)),
          y: Math.max(45, Math.min(height - 45, ny)),
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          radius: sk.highlight ? 9.5 : 6.5,
          color: palette.color,
          glowColor: palette.glow,
          proficiency: sk.proficiency || 85,
          highlight: sk.highlight,
        });
      });
    });

    nodesRef.current = nodes;

    // Semantic edges
    const edges: Edge[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].category === nodes[j].category) {
          edges.push({ source: nodes[i].id, target: nodes[j].id, weight: 1.0 });
        }
      }
    }

    const crossDomainBridges = [
      ['Python', 'Scikit-Learn'],
      ['Python', 'XGBoost'],
      ['Python', 'TensorFlow'],
      ['Python', 'FastAPI'],
      ['Python', 'Pandas'],
      ['Scikit-Learn', 'Regression'],
      ['Scikit-Learn', 'Classification'],
      ['XGBoost', 'Feature Engineering'],
      ['TensorFlow', 'CNN'],
      ['Keras', 'Neural Networks'],
      ['CNN', 'Computer Vision'],
      ['Computer Vision', 'OpenCV'],
      ['LLMs', 'RAG'],
      ['RAG', 'Embeddings'],
      ['RAG', 'FAISS'],
      ['RAG', 'LangChain'],
      ['LangChain', 'AI Agents'],
      ['AI Agents', 'Tool/Function Calling'],
      ['Tool/Function Calling', 'LangGraph & MCP'],
      ['LLMs', 'Hugging Face'],
      ['LLMs', 'Ollama'],
      ['LLMs', 'Transformer Architecture'],
      ['Prompt Engineering', 'Gemini API'],
      ['FastAPI', 'REST APIs'],
      ['FastAPI', 'Gemini API'],
      ['Pandas', 'EDA'],
      ['NumPy', 'Computer Vision'],
      ['SQL', 'DBMS'],
      ['C++', 'DSA'],
      ['JavaScript', 'Node.js'],
      ['Node.js', 'Express.js'],
      ['Express.js', 'MongoDB'],
      ['Git', 'GitHub'],
      ['DSA', 'Problem-Solving'],
    ];

    crossDomainBridges.forEach(([src, tgt]) => {
      if (nodes.some((n) => n.id === src) && nodes.some((n) => n.id === tgt)) {
        edges.push({ source: src, target: tgt, weight: 1.5 });
      }
    });

    edgesRef.current = edges;

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = Math.max(480, Math.min(560, window.innerHeight * 0.65));
    };

    window.addEventListener('resize', handleResize);

    const getPos = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      const pos = getPos(e);

      if (isDraggingRef.current && dragNodeRef.current) {
        dragNodeRef.current.x = Math.max(25, Math.min(width - 25, pos.x));
        dragNodeRef.current.y = Math.max(25, Math.min(height - 25, pos.y));
        dragNodeRef.current.vx = 0;
        dragNodeRef.current.vy = 0;
        return;
      }

      let found: Node | null = null;
      for (const node of nodesRef.current) {
        const dx = node.x - pos.x;
        const dy = node.y - pos.y;
        if (Math.sqrt(dx * dx + dy * dy) < node.radius + 8) {
          found = node;
          break;
        }
      }

      if (hoveredNodeRef.current?.id !== found?.id) {
        hoveredNodeRef.current = found;
        setHoveredName(found ? found.name : null);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      const pos = getPos(e);
      for (const node of nodesRef.current) {
        const dx = node.x - pos.x;
        const dy = node.y - pos.y;
        if (Math.sqrt(dx * dx + dy * dy) < node.radius + 9) {
          isDraggingRef.current = true;
          dragNodeRef.current = node;
          onSelectSkillRef.current(node.name, node.category);
          break;
        }
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      dragNodeRef.current = null;
    };

    const handleMouseLeave = () => {
      hoveredNodeRef.current = null;
      setHoveredName(null);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseup', handleMouseUp);

    let pulsePhase = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      pulsePhase += 0.025;

      // Subtle concentric orbital rings
      const dynamicRadius = Math.min(width, height) * 0.34;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, dynamicRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(width / 2, height / 2, dynamicRadius * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.04)';
      ctx.stroke();

      const liveNodes = nodesRef.current;
      const liveEdges = edgesRef.current;
      const activeHover = hoveredNodeRef.current;
      const currentSelected = selectedSkillRef.current;

      // Gentle motion & soft boundaries
      liveNodes.forEach((n) => {
        if (n !== dragNodeRef.current) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 35 || n.x > width - 35) n.vx *= -1;
          if (n.y < 35 || n.y > height - 35) n.vy *= -1;

          const toCenterX = width / 2 - n.x;
          const toCenterY = height / 2 - n.y;
          n.vx += toCenterX * 0.000018;
          n.vy += toCenterY * 0.000018;

          n.vx *= 0.992;
          n.vy *= 0.992;

          // Keep a tiny ambient drift so graph stays alive
          if (Math.abs(n.vx) < 0.03) n.vx += (Math.random() - 0.5) * 0.02;
          if (Math.abs(n.vy) < 0.03) n.vy += (Math.random() - 0.5) * 0.02;
        }
      });

      const nodeMap = new Map<string, Node>();
      liveNodes.forEach((n) => nodeMap.set(n.id, n));

      // Draw Edges
      liveEdges.forEach((edge) => {
        const n1 = nodeMap.get(edge.source);
        const n2 = nodeMap.get(edge.target);
        if (!n1 || !n2) return;

        const isHighlighted =
          (activeHover && (activeHover.id === n1.id || activeHover.id === n2.id)) ||
          (currentSelected && (currentSelected === n1.id || currentSelected === n2.id));

        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);

        if (isHighlighted) {
          ctx.strokeStyle = n1.color;
          ctx.lineWidth = edge.weight > 1 ? 2.1 : 1.5;
          ctx.shadowBlur = 10;
          ctx.shadowColor = n1.glowColor;
          ctx.stroke();
          ctx.shadowBlur = 0;
        } else {
          ctx.strokeStyle = edge.weight > 1 ? 'rgba(245, 158, 11, 0.07)' : 'rgba(255, 255, 255, 0.055)';
          ctx.lineWidth = edge.weight > 1 ? 0.9 : 0.6;
          ctx.stroke();
        }
      });

      // Draw Nodes
      liveNodes.forEach((node) => {
        const isHovered = activeHover?.id === node.id;
        const isSelected = currentSelected === node.id;
        const isSpecial = isHovered || isSelected;
        const pulse = Math.sin(pulsePhase + node.x * 0.02) * 1.4;

        if (isSpecial || node.highlight) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + (isSpecial ? 9 + pulse : 4), 0, Math.PI * 2);
          ctx.fillStyle = node.glowColor.replace('0.7', isSpecial ? '0.32' : '0.12');
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + (isSpecial ? 2 : 0), 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = isSpecial ? 18 : 7;
        ctx.shadowColor = node.glowColor;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (node.highlight || isSpecial) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 0.38, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }

        if (node.highlight || isSpecial) {
          ctx.font = isSpecial
            ? '600 12px "JetBrains Mono", monospace'
            : '500 10px "Inter", sans-serif';
          ctx.fillStyle = isSpecial ? '#ffffff' : 'rgba(226, 232, 240, 0.85)';
          ctx.textAlign = 'center';
          ctx.fillText(node.name, node.x, node.y + node.radius + 14);
        }
      });

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseup', handleMouseUp);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-2xl border border-white/10 bg-surface-300/80 p-3 sm:p-5 backdrop-blur-xl overflow-hidden shadow-2xl"
    >
      {/* Top Bar Indicators */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-slate-200 font-semibold tracking-wider uppercase">
            Neural Skill Constellation Graph
          </span>
        </div>
        <div className="text-[11px] text-slate-400">
          {hoveredName ? (
            <span className="text-gold-300">Hovering: {hoveredName} — click to inspect</span>
          ) : (
            <span>Interactive: Drag nodes • Click node to inspect telemetry</span>
          )}
        </div>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className={`w-full block ${hoveredName ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}`}
      />

      {/* Bottom Category Legend */}
      <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-mono">
        {Object.entries(CATEGORY_COLORS).map(([cat, val]) => (
          <div key={cat} className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: val.color, boxShadow: `0 0 8px ${val.glow}` }}
            />
            <span className="text-slate-300">{cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
