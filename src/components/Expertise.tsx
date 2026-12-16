import { useMemo, useState } from 'react';
import {
  Code2,
  Database,
  Cpu,
  Layers,
  Layout,
  TrendingUp,
  Workflow,
  Smartphone,
  Search,
  GitBranch,
  List,
  LayoutGrid,
  Check,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Compass,
} from 'lucide-react';
import { scrollToSection } from '@/lib/scroll';

type FilterMode = 'all' | 'engineering' | 'design-data';

export default function Expertise() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [activeDock, setActiveDock] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matches = useMemo(() => {
    return (text: string, group: 'engineering' | 'design-data', dockKey: string) => {
      const passGroup = filterMode === 'all' || filterMode === group;
      const passDock = !activeDock || activeDock === dockKey;
      const passQuery =
        !normalizedQuery || text.toLowerCase().includes(normalizedQuery);
      return passGroup && passDock && passQuery;
    };
  }, [filterMode, activeDock, normalizedQuery]);

  const handleGoProjects = () => {
    scrollToSection('projects');
  };

  const dockItems = [
    { key: 'web', label: 'Full-Stack Web', icon: Code2, bg: '#DBEAFE', color: '#1351AA' },
    { key: 'db', label: 'Database', icon: Database, bg: '#CCFBF1', color: '#0F766E' },
    { key: 'oop', label: 'OOP & SOLID', icon: Cpu, bg: '#FEF3C7', color: '#B45309' },
    { key: 'design', label: 'UI/UX Design', icon: Layout, bg: '#E0E7FF', color: '#3730A3' },
    { key: 'analytics', label: 'Data Analyst', icon: Layers, bg: '#E0F2FE', color: '#0369A1' },
    { key: 'roadmap', label: 'Data Science & Engineering', icon: TrendingUp, bg: '#E0E7FF', color: '#1351AA' },
    { key: 'mobile', label: 'Mobile Development', icon: Smartphone, bg: '#DCFCE7', color: '#15803D' },
  ];

  const isHighlighted = (text: string, group: 'engineering' | 'design-data', dockKey: string) =>
    matches(text, group, dockKey);

  return (
    <section className="relative pt-24 pb-16 sm:pb-20 bg-transparent overflow-hidden">
      <div className="w-full relative px-4 sm:px-6 lg:px-8 mx-auto max-w-[1380px]">
        {/* Compact Section Eyebrow on #1351AA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 mb-2.5 text-xs font-semibold tracking-wide rounded-full border border-white/25 bg-white/12 text-white">
              Core Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#E8E8E8] tracking-tight">
              Area of Expertise
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#E8E8E8]/80 max-w-md leading-relaxed">
            Combining engineering principles with modern frameworks to architect robust, scalable, and user-centric systems.
          </p>
        </div>

        {/* Main Interactive Board matching Reference Image 1 */}
        <div
          style={{ contain: 'layout style' }}
          className="rounded-[28px] sm:rounded-[34px] bg-[#F7F9FC] border border-white/80 shadow-[0_20px_48px_-14px_rgba(7,26,64,0.36)] overflow-hidden text-[#0F172A]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
            {/* LEFT MAIN CANVAS (Learning Plan / Node Map Style) */}
            <div className="relative p-6 sm:p-8 xl:p-9 flex flex-col justify-between bg-[#F7F9FC]">
              {/* Top Header Row: Title + Search Pill */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#0F172A]">
                    Engineering Roadmap
                  </h3>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#1351AA]/10 text-[#1351AA]">
                    <Compass size={18} strokeWidth={2.3} />
                  </span>
                </div>

                {/* Search Input Pill */}
                <div className="relative w-full sm:w-64 md:w-72">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search expertise..."
                    aria-label="Search area of expertise"
                    className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-[#EEF2F7] hover:bg-[#E6ECF5] focus:bg-white text-[#0F172A] placeholder:text-[#0F172A]/45 border border-transparent focus:border-[#1351AA]/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Board Content: Left Mini Vertical Rail + 2-Column Connected Cards */}
              <div className="flex gap-4 sm:gap-5 items-start">
                {/* Left Vertical Mini Rail (Desktop & Tablet) */}
                <div className="hidden md:flex flex-col items-center gap-2 p-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setFilterMode('all');
                      setActiveDock(null);
                    }}
                    title="All Competencies"
                    aria-label="Show all competencies"
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      filterMode === 'all' && !activeDock
                        ? 'bg-[#0F172A] text-white shadow-xs'
                        : 'text-[#0F172A]/55 hover:bg-slate-100 hover:text-[#1351AA]'
                    }`}
                  >
                    <GitBranch size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterMode('engineering');
                      setActiveDock(null);
                    }}
                    title="Engineering & Systems"
                    aria-label="Filter engineering and systems"
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      filterMode === 'engineering'
                        ? 'bg-[#1351AA] text-white shadow-xs'
                        : 'text-[#0F172A]/55 hover:bg-slate-100 hover:text-[#1351AA]'
                    }`}
                  >
                    <List size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterMode('design-data');
                      setActiveDock(null);
                    }}
                    title="Design & Data"
                    aria-label="Filter design and data"
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      filterMode === 'design-data'
                        ? 'bg-[#1351AA] text-white shadow-xs'
                        : 'text-[#0F172A]/55 hover:bg-slate-100 hover:text-[#1351AA]'
                    }`}
                  >
                    <LayoutGrid size={15} />
                  </button>
                </div>

                {/* Staggered 2-Column Connected Node Grid */}
                <div className="relative flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
                  {/* Decorative Dashed SVG Connector Lines between Left & Right Columns (Desktop only) */}
                  <svg
                    viewBox="0 0 64 380"
                    fill="none"
                    aria-hidden="true"
                    className="hidden md:block pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 w-10 h-[340px] z-0"
                  >
                    <path
                      d="M 4 36 C 28 36, 20 120, 44 120 M 4 210 C 28 210, 20 120, 44 120 M 4 210 C 28 210, 20 295, 44 295"
                      stroke="#1351AA"
                      strokeOpacity="0.28"
                      strokeWidth="1.75"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    <circle cx="4" cy="36" r="3.5" fill="#1351AA" fillOpacity="0.45" />
                    <circle cx="44" cy="120" r="3.5" fill="#14B8A6" fillOpacity="0.7" />
                    <circle cx="4" cy="210" r="3.5" fill="#1351AA" fillOpacity="0.55" />
                    <circle cx="44" cy="295" r="3.5" fill="#F59E0B" fillOpacity="0.75" />
                  </svg>

                  {/* COLUMN 1 (Left Nodes) */}
                  <div className="relative z-10 flex flex-col gap-5">
                    {/* Node 1: Full-Stack Web Development */}
                    <div
                      className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                        isHighlighted(
                          'Full-Stack Web Development responsive data-driven web applications UI backend APIs',
                          'engineering',
                          'web',
                        )
                          ? 'opacity-100'
                          : 'opacity-35'
                      }`}
                    >
                      {/* Floating Top-Right Circular Icon Badge */}
                      <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#DCFCE7] text-[#0F766E] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                        <Code2 size={17} strokeWidth={2.3} />
                      </span>

                      <h4 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                        Full-Stack Web Development
                      </h4>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#0F172A]/68 leading-relaxed">
                        Building responsive, data-driven web applications from dynamic UI components to secure backend APIs and relational databases.
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                          Flagship
                          <Sparkles size={11} />
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handleGoProjects}
                            aria-label="Explore Full-Stack Projects"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F1F5F9] hover:bg-[#1351AA]/10 text-[#0F172A]/75 hover:text-[#1351AA] transition-colors cursor-pointer"
                          >
                            Projects
                            <ArrowUpRight size={12} />
                          </button>
                          <span className="w-7 h-7 rounded-full bg-[#0F172A] text-white flex items-center justify-center">
                            <Check size={13} strokeWidth={2.6} />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Node 2: Highlight Tilted Card — UI/UX Design & Prototyping (Matches Tilted Lavender Card in Image 1!) */}
                    <div
                      className={`group relative rounded-[24px] bg-gradient-to-br from-[#DCEBFF] via-[#CFE3FF] to-[#BFD9FF] p-5 border border-[#1351AA]/15 shadow-[0_16px_34px_-12px_rgba(19,81,170,0.28)] transition-[transform,opacity] duration-300 ease-out md:-rotate-[1.8deg] hover:rotate-0 hover:-translate-y-1 ${
                        isHighlighted(
                          'UI/UX Design Prototyping intuitive user interfaces cohesive design systems Figma wireframes',
                          'design-data',
                          'design',
                        )
                          ? 'opacity-100'
                          : 'opacity-35'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] leading-snug">
                            UI/UX Design & Prototyping
                          </h4>
                          <p className="mt-2.5 text-sm sm:text-[15px] text-[#0F172A]/75 leading-relaxed">
                            Crafting intuitive user interfaces, cohesive design systems, and high-fidelity interactive wireframes in Figma.
                          </p>
                        </div>

                        {/* Play / Explore Circle (Matches Image 1) */}
                        <button
                          type="button"
                          onClick={handleGoProjects}
                          aria-label="Explore UI/UX Design Projects"
                          className="shrink-0 w-12 h-12 rounded-full bg-white/85 hover:bg-white text-[#1351AA] ring-4 ring-white/45 flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105 cursor-pointer"
                        >
                          <Layout size={19} strokeWidth={2.2} />
                        </button>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white text-[#1351AA] shadow-2xs">
                          Figma & Systems
                        </span>

                        {/* Overlapping Tech Badges (Matches Avatars on Tilted Card in Image 1) */}
                        <div className="flex items-center -space-x-2">
                          <div className="w-7 h-7 rounded-full bg-white ring-2 ring-white flex items-center justify-center shadow-xs">
                            <img
                              src="/icons/figma.svg"
                              alt="Figma"
                              loading="lazy"
                              decoding="async"
                              className="w-4 h-4 object-contain"
                            />
                          </div>
                          <div className="w-7 h-7 rounded-full bg-[#0F172A] ring-2 ring-white flex items-center justify-center shadow-xs">
                            <img
                              src="/icons/react.svg"
                              alt="React"
                              loading="lazy"
                              decoding="async"
                              className="w-4 h-4 object-contain"
                            />
                          </div>
                          <div className="w-7 h-7 rounded-full bg-[#1351AA] ring-2 ring-white flex items-center justify-center shadow-xs">
                            <img
                              src="/icons/tailwindcss.svg"
                              alt="Tailwind CSS"
                              loading="lazy"
                              decoding="async"
                              className="w-4 h-4 object-contain"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* COLUMN 2 (Top 3 Stat Tiles + Right Nodes) */}
                  <div className="relative z-10 flex flex-col gap-5">
                    {/* 3 Compact Stat Tiles (Matches 26 Total | 2 Completed | 23 Upcoming) */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-[#E0F2FE] px-3 py-3.5 text-center">
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-none">
                          6
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-[#0369A1]">
                          Domains
                        </div>
                      </div>
                      <div className="rounded-2xl bg-[#CCFBF1] px-3 py-3.5 text-center">
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-none">
                          4+
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-[#0F766E]">
                          Projects
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white border border-dashed border-[#1351AA]/30 px-3 py-3.5 text-center">
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#1351AA] leading-none">
                          10+
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-[#0F172A]/60">
                          Stacks
                        </div>
                      </div>
                    </div>

                    {/* Node 3: Database & Data Modeling */}
                    <div
                      className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                        isHighlighted(
                          'Database Data Modeling normalized relational schemas query indexation MySQL Supabase',
                          'engineering',
                          'db',
                        )
                          ? 'opacity-100'
                          : 'opacity-35'
                      }`}
                    >
                      <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#CCFBF1] text-[#0F766E] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                        <Database size={17} strokeWidth={2.2} />
                      </span>

                      <h4 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                        Database & Data Modeling
                      </h4>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#0F172A]/68 leading-relaxed">
                        Designing normalized relational schemas, query indexation, and real-time data flows using MySQL and Supabase.
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#CCFBF1] text-[#0F766E]">
                          Relational · SQL
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#0F172A] text-white flex items-center justify-center">
                          <Check size={13} strokeWidth={2.6} />
                        </span>
                      </div>
                    </div>

                    {/* Node 4: Object-Oriented Programming */}
                    <div
                      className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                        isHighlighted(
                          'Object-Oriented Programming structured modular software SOLID principles design patterns clean code Java',
                          'engineering',
                          'oop',
                        )
                          ? 'opacity-100'
                          : 'opacity-35'
                      }`}
                    >
                      <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#FEF3C7] text-[#B45309] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                        <Cpu size={17} strokeWidth={2.2} />
                      </span>

                      <h4 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                        Object-Oriented Programming
                      </h4>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#0F172A]/68 leading-relaxed">
                        Developing structured, modular software adhering to SOLID principles, design patterns, and clean code standards.
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FEF3C7] text-[#B45309]">
                          SOLID · Patterns
                        </span>
                        <button
                          type="button"
                          onClick={handleGoProjects}
                          aria-label="Explore OOP Projects"
                          className="w-7 h-7 rounded-full bg-[#F1F5F9] hover:bg-[#1351AA] text-[#0F172A]/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ArrowUpRight size={13} strokeWidth={2.4} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connected Learning Flow Cards — 100% Consistent with Roadmap Node Card Style */}
              <div className="mt-6 md:pl-14">
                <div className="flex items-center justify-between gap-2 mb-4 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#1351AA]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1351AA]">
                      Current & Next Learning Flow
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#0F172A]/45">
                    01 → 04 Path
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
                  {/* Step 01: Data Analyst */}
                  <div
                    className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                      isHighlighted(
                        'Data Analyst Coursera IBM Google SQL Python visualization analytics',
                        'design-data',
                        'analytics',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#E0F2FE] text-[#0369A1] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                      <Layers size={17} strokeWidth={2.2} />
                    </span>

                    <h4 className="text-lg font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                      Data Analyst
                    </h4>
                    <p className="mt-2 text-sm text-[#0F172A]/68 leading-relaxed">
                      IBM & Google Certificates on Coursera — SQL, Python, data cleaning & visual insights.
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#E0F2FE] text-[#0369A1]">
                        01 · Now · Coursera
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#0F172A] text-white flex items-center justify-center">
                        <ArrowRight size={13} strokeWidth={2.5} />
                      </span>
                    </div>
                  </div>

                  {/* Step 02: Data Science */}
                  <div
                    className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                      isHighlighted(
                        'Data Science statistics machine learning models predictive analytics Python',
                        'design-data',
                        'roadmap',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#E0E7FF] text-[#1351AA] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                      <TrendingUp size={17} strokeWidth={2.2} />
                    </span>

                    <h4 className="text-lg font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                      Data Science
                    </h4>
                    <p className="mt-2 text-sm text-[#0F172A]/68 leading-relaxed">
                      Statistical modeling, machine learning fundamentals, and predictive analytics.
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#E0E7FF] text-[#1351AA]">
                        02 · Next Track
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#F1F5F9] text-[#0F172A]/65 flex items-center justify-center">
                        <ArrowRight size={13} strokeWidth={2.4} />
                      </span>
                    </div>
                  </div>

                  {/* Step 03: Data Engineering */}
                  <div
                    className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                      isHighlighted(
                        'Data Engineering ETL ELT pipelines data warehousing infrastructure',
                        'engineering',
                        'roadmap',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#FEF3C7] text-[#B45309] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                      <Workflow size={17} strokeWidth={2.2} />
                    </span>

                    <h4 className="text-lg font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                      Data Engineering
                    </h4>
                    <p className="mt-2 text-sm text-[#0F172A]/68 leading-relaxed">
                      Scalable ETL/ELT pipelines, workflow automation, and data warehouse architecture.
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FEF3C7] text-[#B45309]">
                        03 · Next Goal
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#F1F5F9] text-[#0F172A]/65 flex items-center justify-center">
                        <ArrowRight size={13} strokeWidth={2.4} />
                      </span>
                    </div>
                  </div>

                  {/* Step 04: Mobile Development */}
                  <div
                    className={`group relative rounded-[22px] bg-white p-5 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] transition-[transform,opacity,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(19,81,170,0.18)] ${
                      isHighlighted(
                        'Mobile Dev Development Android iOS cross-platform app',
                        'engineering',
                        'mobile',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <span className="absolute -top-2.5 -right-2.5 w-10 h-10 rounded-full bg-[#DCFCE7] text-[#15803D] border-2 border-[#F7F9FC] flex items-center justify-center shadow-xs">
                      <Smartphone size={17} strokeWidth={2.2} />
                    </span>

                    <h4 className="text-lg font-bold tracking-tight text-[#0F172A] pr-8 leading-snug">
                      Mobile Development
                    </h4>
                    <p className="mt-2 text-sm text-[#0F172A]/68 leading-relaxed">
                      Exploring cross-platform Android & iOS mobile app development and smooth UI.
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                        04 · Exploring
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#F1F5F9] text-[#0F172A]/65 flex items-center justify-center">
                        <Sparkles size={13} strokeWidth={2.3} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Floating Dark Dock Bar (Matches Black Pill Toolbar in Image 1) */}
              <div className="mt-7 flex justify-center">
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 rounded-full bg-[#0F172A] shadow-[0_12px_28px_-8px_rgba(15,23,42,0.45)]">
                  {dockItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeDock === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        title={item.label}
                        aria-label={`Highlight ${item.label}`}
                        onClick={() =>
                          setActiveDock((prev) =>
                            prev === item.key ? null : item.key,
                          )
                        }
                        style={{
                          backgroundColor: item.bg,
                          color: item.color,
                        }}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-transform duration-200 cursor-pointer hover:scale-110 active:scale-95 ${
                          isActive ? 'ring-2 ring-white scale-110' : ''
                        }`}
                      >
                        <Icon size={17} strokeWidth={2.3} />
                      </button>
                    );
                  })}
                  {activeDock && (
                    <button
                      type="button"
                      onClick={() => setActiveDock(null)}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-white/85 hover:text-white cursor-pointer"
                    >
                      All
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR PANEL — Personal Learning Roadmap (Data Track + Mobile Interest) */}
            <div className="bg-[#F1F5FA] border-t lg:border-t-0 lg:border-l border-[#1351AA]/10 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
                    Learning Roadmap
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#1351AA]/10 text-[#1351AA]">
                    4 Tracks
                  </span>
                </div>

                {/* Sidebar Cards Stack: 1. Data Analyst -> 2. Data Science -> 3. Data Engineering -> 4. Mobile Dev */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                  {/* Stage 1: Data Analyst — IBM & Google on Coursera (Now) */}
                  <div
                    className={`rounded-[22px] bg-[#E0F2FE] border border-[#BAE6FD] p-4 transition-[transform,opacity] duration-300 hover:-translate-y-0.5 ${
                      isHighlighted(
                        'Data Analyst Coursera IBM Google certificate SQL Python Streamlit visualization analytics',
                        'design-data',
                        'analytics',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-white text-[#0284C7] flex items-center justify-center shadow-2xs">
                          <Layers size={15} strokeWidth={2.3} />
                        </span>
                        <span className="text-sm font-bold text-[#0F172A]">
                          Data Analyst
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-[#0369A1]">
                        Now · Coursera
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white/90 p-3.5 text-[13px] sm:text-sm text-[#0F172A]/75 leading-relaxed">
                      Currently pursuing <span className="font-semibold text-[#0F172A]">IBM & Google</span> Data Analytics Certificates on Coursera — focusing on SQL, Python, data cleaning, and visual insights.
                    </div>

                    <button
                      type="button"
                      onClick={handleGoProjects}
                      className="mt-3 w-full py-2 rounded-full bg-white hover:bg-[#1351AA] text-[#0F172A] hover:text-white text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      Explore Projects
                      <ArrowUpRight size={13} />
                    </button>
                  </div>

                  {/* Stage 2: Data Science (Next Track) */}
                  <div
                    className={`rounded-[22px] bg-[#E0E7FF] border border-[#C7D2FE] p-4 transition-[transform,opacity] duration-300 hover:-translate-y-0.5 ${
                      isHighlighted(
                        'Data Science statistical modeling machine learning predictive analytics Python experimentation',
                        'design-data',
                        'roadmap',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-white text-[#1351AA] flex items-center justify-center shadow-2xs">
                          <TrendingUp size={15} strokeWidth={2.3} />
                        </span>
                        <span className="text-sm font-bold text-[#0F172A]">
                          Data Science
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-[#1351AA]">
                        Next Track
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white/90 p-3.5 text-[13px] sm:text-sm text-[#0F172A]/75 leading-relaxed">
                      Advancing into statistical modeling, machine learning fundamentals, and predictive analytics to turn raw datasets into intelligent solutions.
                    </div>
                  </div>

                  {/* Stage 3: Data Engineering (Target Goal) */}
                  <div
                    className={`rounded-[22px] bg-[#FEF3C7] border border-[#FDE68A] p-4 transition-[transform,opacity] duration-300 hover:-translate-y-0.5 ${
                      isHighlighted(
                        'Data Engineering ETL ELT pipelines data warehouse architecture scalable infrastructure',
                        'engineering',
                        'roadmap',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-white text-[#B45309] flex items-center justify-center shadow-2xs">
                          <Workflow size={15} strokeWidth={2.3} />
                        </span>
                        <span className="text-sm font-bold text-[#0F172A]">
                          Data Engineering
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-[#B45309]">
                        Next Goal
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white/90 p-3.5 text-[13px] sm:text-sm text-[#0F172A]/75 leading-relaxed">
                      Progressing toward scalable ETL/ELT pipelines, automated data workflows, and reliable production data warehouse infrastructure.
                    </div>
                  </div>

                  {/* Track 4: Mobile Development (Exploring / Interested — Soft Mint Card like Reference Image 1) */}
                  <div
                    className={`rounded-[22px] bg-[#DCFCE7] border border-[#BBF7D0] p-4 transition-[transform,opacity] duration-300 lg:-rotate-[1deg] hover:rotate-0 hover:-translate-y-0.5 ${
                      isHighlighted(
                        'Mobile Developer Development iOS Android Flutter React Native cross-platform app',
                        'engineering',
                        'mobile',
                      )
                        ? 'opacity-100'
                        : 'opacity-35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-white text-[#15803D] flex items-center justify-center shadow-2xs">
                          <Smartphone size={15} strokeWidth={2.3} />
                        </span>
                        <span className="text-sm font-bold text-[#0F172A]">
                          Mobile Development
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-[#15803D]">
                        Exploring
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white/90 p-3.5 text-[13px] sm:text-sm text-[#0F172A]/75 leading-relaxed">
                      Interested in learning mobile app development — building smooth, responsive Android & iOS applications with modern cross-platform frameworks.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
