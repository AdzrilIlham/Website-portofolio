"use client";

import { useState } from "react";
import { CornerDownLeft, RotateCw } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

type SkillGroup = "ALL" | "WEB" | "DATA" | "TOOLS";

interface TechSkill {
  id: string;
  keyCode: string;
  name: string;
  shortLabel: string;
  category: string;
  group: Exclude<SkillGroup, "ALL">;
  oledLine1: string;
  oledLine2: string;
  icon: string;
  // 3D Sculpted Keycap Color Palette (exact Reference Image 1!)
  skirtFrom: string;
  skirtTo: string;
  topFrom: string;
  topTo: string;
  labelColor: string;
  codeColor: string;
}

const GROUPS: SkillGroup[] = ["ALL", "WEB", "DATA", "TOOLS"];

const SKILLS: TechSkill[] = [
  // ================= ROW 1: WEB & FULL-STACK (7 Keys) =================
  {
    id: "react",
    keyCode: "01",
    name: "React",
    shortLabel: "REACT",
    category: "Frontend UI",
    group: "WEB",
    oledLine1: "REACT // FRONTEND SPA",
    oledLine2: "Modular component UI & interactive web apps (F.R.I.D.A.Y, ToDoo)",
    icon: "/icons/react.svg",
    skirtFrom: "#E5E7EB",
    skirtTo: "#CBD5E1",
    topFrom: "#FFFFFF",
    topTo: "#F3F4F6",
    labelColor: "#1351AA",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "typescript",
    keyCode: "02",
    name: "TypeScript",
    shortLabel: "TS",
    category: "Language",
    group: "WEB",
    oledLine1: "TYPESCRIPT // TYPE-SAFE JS",
    oledLine2: "Strongly-typed frontend architecture with predictable state",
    icon: "/icons/typescript.svg",
    skirtFrom: "#F5D5D0",
    skirtTo: "#DFB8B2",
    topFrom: "#FCEBE8",
    topTo: "#F5DBD7",
    labelColor: "#7F1D1D",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "javascript",
    keyCode: "03",
    name: "JavaScript",
    shortLabel: "JS",
    category: "Language",
    group: "WEB",
    oledLine1: "JAVASCRIPT // ES6+ WEB",
    oledLine2: "Dynamic browser workflows & asynchronous API integrations",
    icon: "/icons/javascript.svg",
    skirtFrom: "#EAB308",
    skirtTo: "#CA8A04",
    topFrom: "#FEF08A",
    topTo: "#FACC15",
    labelColor: "#713F12",
    codeColor: "rgba(30, 27, 24, 0.55)",
  },
  {
    id: "tailwind",
    keyCode: "04",
    name: "Tailwind CSS",
    shortLabel: "TAILWIND",
    category: "Styling",
    group: "WEB",
    oledLine1: "TAILWIND // DESIGN SYSTEM",
    oledLine2: "Responsive utility-first interfaces & tactile UI components",
    icon: "/icons/tailwindcss.svg",
    skirtFrom: "#DEC2F0",
    skirtTo: "#C29CD9",
    topFrom: "#F3E5FC",
    topTo: "#E7CCF7",
    labelColor: "#581C87",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "laravel",
    keyCode: "05",
    name: "Laravel",
    shortLabel: "LARAVEL",
    category: "Backend Framework",
    group: "WEB",
    oledLine1: "LARAVEL // REST API & MVC",
    oledLine2: "Decoupled REST APIs & full-stack apps (CleanWash, F.R.I.D.A.Y)",
    icon: "/icons/laravel.svg",
    skirtFrom: "#1351AA",
    skirtTo: "#0B3573",
    topFrom: "#2B74E4",
    topTo: "#165CC2",
    labelColor: "#E0EEFF",
    codeColor: "rgba(255, 255, 255, 0.65)",
  },
  {
    id: "php",
    keyCode: "06",
    name: "PHP",
    shortLabel: "PHP",
    category: "Backend Language",
    group: "WEB",
    oledLine1: "PHP 8 // SERVER-SIDE WEB",
    oledLine2: "Backend services, admin CMS portals & relational web logic",
    icon: "/icons/php.svg",
    skirtFrom: "#E5E7EB",
    skirtTo: "#CBD5E1",
    topFrom: "#FFFFFF",
    topTo: "#F3F4F6",
    labelColor: "#3730A3",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "mysql",
    keyCode: "07",
    name: "MySQL",
    shortLabel: "MYSQL",
    category: "Database",
    group: "DATA",
    oledLine1: "MYSQL // RELATIONAL SQL",
    oledLine2: "Normalized database schemas, indexing & analytical queries",
    icon: "/icons/mysql.svg",
    skirtFrom: "#15803D",
    skirtTo: "#14532D",
    topFrom: "#22C55E",
    topTo: "#16A34A",
    labelColor: "#DCFCE7",
    codeColor: "rgba(255, 255, 255, 0.7)",
  },

  // ================= ROW 2: DATA, STATS & LANGUAGES (7 Keys) =================
  {
    id: "python",
    keyCode: "08",
    name: "Python",
    shortLabel: "PYTHON",
    category: "Data & Backend",
    group: "DATA",
    oledLine1: "PYTHON 3.12 // DATA & SOA",
    oledLine2: "Applied statistics, CardioStat Lab, LaporJurnal & data pipelines",
    icon: "/icons/python.svg",
    skirtFrom: "#1351AA",
    skirtTo: "#0B3573",
    topFrom: "#2B74E4",
    topTo: "#165CC2",
    labelColor: "#E0EEFF",
    codeColor: "rgba(255, 255, 255, 0.65)",
  },
  {
    id: "streamlit",
    keyCode: "09",
    name: "Streamlit",
    shortLabel: "STREAMLIT",
    category: "Data Web Apps",
    group: "DATA",
    oledLine1: "STREAMLIT // INTERACTIVE DATA",
    oledLine2: "Analytics dashboards with Plotly charts & Excel multi-sheet export",
    icon: "/icons/streamlit.svg",
    skirtFrom: "#F28B7A",
    skirtTo: "#DC6A58",
    topFrom: "#FFAEA0",
    topTo: "#F79686",
    labelColor: "#7F1D1D",
    codeColor: "rgba(15, 23, 42, 0.5)",
  },
  {
    id: "r",
    keyCode: "10",
    name: "R Language",
    shortLabel: "R LANG",
    category: "Statistics",
    group: "DATA",
    oledLine1: "R // STATISTICAL COMPUTING",
    oledLine2: "Probability analysis, hypothesis testing & data exploration",
    icon: "/icons/r.svg",
    skirtFrom: "#E5E7EB",
    skirtTo: "#CBD5E1",
    topFrom: "#FFFFFF",
    topTo: "#F3F4F6",
    labelColor: "#1351AA",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "rstudio",
    keyCode: "11",
    name: "RStudio",
    shortLabel: "RSTUDIO",
    category: "Data IDE",
    group: "DATA",
    oledLine1: "RSTUDIO // ANALYTICS IDE",
    oledLine2: "Reproducible statistical scripts, data cleaning & reporting",
    icon: "/icons/rstudio.svg",
    skirtFrom: "#DEC2F0",
    skirtTo: "#C29CD9",
    topFrom: "#F3E5FC",
    topTo: "#E7CCF7",
    labelColor: "#581C87",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "java",
    keyCode: "12",
    name: "Java",
    shortLabel: "JAVA",
    category: "OOP & Desktop",
    group: "WEB",
    oledLine1: "JAVA // OOP & SOLID",
    oledLine2: "Smart Parking System, Design Patterns & Swing GUI apps",
    icon: "/icons/java.svg",
    skirtFrom: "#F2C6AA",
    skirtTo: "#DDA685",
    topFrom: "#FCE4D4",
    topTo: "#F6D1BA",
    labelColor: "#7C2D12",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "cpp",
    keyCode: "13",
    name: "C++",
    shortLabel: "C++",
    category: "Algorithms",
    group: "DATA",
    oledLine1: "C++ // ALGORITHMS & DSA",
    oledLine2: "Core data structures, algorithmic problem solving & memory logic",
    icon: "/icons/cpp.svg",
    skirtFrom: "#E5E7EB",
    skirtTo: "#CBD5E1",
    topFrom: "#FFFFFF",
    topTo: "#F3F4F6",
    labelColor: "#1351AA",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "figma",
    keyCode: "14",
    name: "Figma",
    shortLabel: "FIGMA",
    category: "UI/UX Design",
    group: "TOOLS",
    oledLine1: "FIGMA // UI/UX PROTOTYPE",
    oledLine2: "Cohesive design systems, user flows & interactive wireframes",
    icon: "/icons/figma.svg",
    skirtFrom: "#F2C6AA",
    skirtTo: "#DDA685",
    topFrom: "#FCE4D4",
    topTo: "#F6D1BA",
    labelColor: "#7C2D12",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },

  // ================= ROW 3: WORKFLOW, CONTAINERS & DEV TOOLS (7 Keys) =================
  {
    id: "docker",
    keyCode: "15",
    name: "Docker",
    shortLabel: "DOCKER",
    category: "Containers",
    group: "TOOLS",
    oledLine1: "DOCKER // CONTAINERIZATION",
    oledLine2: "Reproducible dev environments, Dockerfiles & isolated app services",
    icon: "/icons/docker.svg",
    skirtFrom: "#E5E7EB",
    skirtTo: "#CBD5E1",
    topFrom: "#FFFFFF",
    topTo: "#F3F4F6",
    labelColor: "#1351AA",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "bruno",
    keyCode: "16",
    name: "Bruno",
    shortLabel: "BRUNO",
    category: "API Client",
    group: "TOOLS",
    oledLine1: "BRUNO // FAST API TESTING",
    oledLine2: "Git-friendly offline REST API client for fast endpoint testing",
    icon: "/icons/bruno.svg",
    skirtFrom: "#EAB308",
    skirtTo: "#CA8A04",
    topFrom: "#FEF08A",
    topTo: "#FACC15",
    labelColor: "#713F12",
    codeColor: "rgba(30, 27, 24, 0.55)",
  },
  {
    id: "git",
    keyCode: "17",
    name: "Git",
    shortLabel: "GIT",
    category: "Version Control",
    group: "TOOLS",
    oledLine1: "GIT // VERSION CONTROL",
    oledLine2: "Branching strategies, clean commit history & team collaboration",
    icon: "/icons/git.svg",
    skirtFrom: "#F28B7A",
    skirtTo: "#DC6A58",
    topFrom: "#FFAEA0",
    topTo: "#F79686",
    labelColor: "#7F1D1D",
    codeColor: "rgba(15, 23, 42, 0.5)",
  },
  {
    id: "github",
    keyCode: "18",
    name: "GitHub",
    shortLabel: "GITHUB",
    category: "Collaboration",
    group: "TOOLS",
    oledLine1: "GITHUB // CODE & REPOS",
    oledLine2: "Pull requests, code reviews & open-source project hosting",
    icon: "/icons/github.svg",
    skirtFrom: "#15803D",
    skirtTo: "#14532D",
    topFrom: "#22C55E",
    topTo: "#16A34A",
    labelColor: "#DCFCE7",
    codeColor: "rgba(255, 255, 255, 0.7)",
  },
  {
    id: "postman",
    keyCode: "19",
    name: "Postman",
    shortLabel: "POSTMAN",
    category: "API Testing",
    group: "TOOLS",
    oledLine1: "POSTMAN // API TESTING",
    oledLine2: "REST endpoint verification, auth testing & API documentation",
    icon: "/icons/postman.svg",
    skirtFrom: "#F2C6AA",
    skirtTo: "#DDA685",
    topFrom: "#FCE4D4",
    topTo: "#F6D1BA",
    labelColor: "#7C2D12",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "vscode",
    keyCode: "20",
    name: "VS Code",
    shortLabel: "VSCODE",
    category: "Code Editor",
    group: "TOOLS",
    oledLine1: "VS CODE // PRIMARY IDE",
    oledLine2: "Daily driver configured for TypeScript, Python, Laravel & Git",
    icon: "/icons/vscode.svg",
    skirtFrom: "#F5D5D0",
    skirtTo: "#DFB8B2",
    topFrom: "#FCEBE8",
    topTo: "#F5DBD7",
    labelColor: "#7F1D1D",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
  {
    id: "netbeans",
    keyCode: "21",
    name: "Apache NetBeans",
    shortLabel: "NETBEANS",
    category: "Java IDE",
    group: "TOOLS",
    oledLine1: "NETBEANS // JAVA GUI IDE",
    oledLine2: "Desktop Java Swing interface design & OOP project builds",
    icon: "/icons/netbeans.svg",
    skirtFrom: "#E5E7EB",
    skirtTo: "#CBD5E1",
    topFrom: "#FFFFFF",
    topTo: "#F3F4F6",
    labelColor: "#1351AA",
    codeColor: "rgba(15, 23, 42, 0.45)",
  },
];

export default function IntegrationCardDemo() {
  const [selectedId, setSelectedId] = useState<string>("python");
  const [groupIdx, setGroupIdx] = useState(0);
  const [knobAngle, setKnobAngle] = useState(0);

  const activeGroup = GROUPS[groupIdx];
  const selectedSkill =
    SKILLS.find((s) => s.id === selectedId) ?? SKILLS[0];

  const cycleGroup = () => {
    const nextIdx = (groupIdx + 1) % GROUPS.length;
    setGroupIdx(nextIdx);
    setKnobAngle((prev) => prev + 90);
    const nextGroup = GROUPS[nextIdx];
    if (nextGroup !== "ALL") {
      const firstMatch = SKILLS.find((s) => s.group === nextGroup);
      if (firstMatch) setSelectedId(firstMatch.id);
    }
  };

  return (
    <div className="w-full max-w-[960px] mx-auto mt-6 sm:mt-8 px-2 sm:px-4">
      <div className="relative pt-4 sm:pt-5 pl-3 sm:pl-4 pr-3 sm:pr-5">
        {/* Left-Side Upper Blue Toggle Switch (Cycles Category Filter) */}
        <button
          type="button"
          onClick={cycleGroup}
          title="Filter Tech Group (ALL / WEB / DATA / TOOLS)"
          aria-label="Cycle tech group filter"
          className="absolute left-[3px] sm:left-[7px] top-[34%] w-[11px] h-14 sm:h-16 rounded-l-md bg-gradient-to-b from-[#3B82F6] via-[#1351AA] to-[#0B3573] shadow-[-3px_4px_8px_rgba(15,23,42,0.28)] cursor-pointer transition-transform duration-150 active:translate-x-[2px] z-0"
        />

        {/* Left-Side Lower Matte Cream Thumb Dial (Physical Detail from Image 1) */}
        <div
          aria-hidden="true"
          className="absolute -left-[3px] sm:left-[1px] top-[56%] w-[17px] h-11 sm:h-12 rounded-l-lg bg-gradient-to-b from-[#F7F5EE] via-[#E8E4D8] to-[#CCC7B6] border border-r-0 border-[#CFCAB9] shadow-[-4px_6px_12px_rgba(15,23,42,0.22)] z-0"
        />

        {/* Main Wide Matte Cream Mechanical Keyboard Chassis */}
        <div className="relative z-10 rounded-[30px] sm:rounded-[36px] p-4 sm:p-6 bg-gradient-to-b from-[#F7F5EE] via-[#EFECE2] to-[#E2DED1] border border-[#D8D4C5] shadow-[0_28px_56px_-18px_rgba(15,23,42,0.34),inset_0_2px_2px_rgba(255,255,255,0.9),inset_0_-6px_10px_rgba(15,23,42,0.12)]">
          {/* ================= TOP HARDWARE DECK: WIDE OLED + PROTRUDING ROTARY KNOB ================= */}
          <div className="relative flex items-start justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
            {/* Wide Recessed Dark OLED Dot-Matrix Display */}
            <div className="flex-1 min-h-[104px] sm:min-h-[112px] rounded-t-[20px] rounded-b-[12px] bg-[#1A1D1E] border-[3px] border-[#DBD7C9] px-4 sm:px-5 py-3 sm:py-3.5 flex flex-col justify-between shadow-[inset_0_3px_10px_rgba(0,0,0,0.75)] overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 uppercase tracking-wide">
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {selectedSkill.oledLine1}
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs text-[#C5D4CC] line-clamp-2 leading-relaxed normal-case tracking-normal">
                    {selectedSkill.oledLine2}
                  </p>
                </div>

                {/* Live Tech Icon Preview inside OLED */}
                <div className="hidden sm:flex w-11 h-11 rounded-xl bg-white/10 border border-white/15 items-center justify-center shrink-0">
                  <img
                    src={selectedSkill.icon}
                    alt={selectedSkill.name}
                    className="w-6 h-6 object-contain"
                  />
                </div>
              </div>

              {/* OLED Bottom Status Bar */}
              <div className="mt-2 pt-1.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-medium tracking-wide">
                <div className="flex items-center gap-3 text-[#94A3B8]">
                  <span>KEY {selectedSkill.keyCode}/{SKILLS.length}</span>
                  <span className="hidden sm:inline text-white/25">|</span>
                  <span className="text-[#60A5FA] font-semibold">
                    MODE: {activeGroup}
                  </span>
                </div>
                <span className="text-[#22C55E] font-bold">● READY</span>
              </div>
            </div>

            {/* Right Corner Spacer + Green Power LED */}
            <div className="w-[74px] sm:w-[92px] shrink-0 flex flex-col items-center justify-end pt-[80px] sm:pt-[86px]">
              <span
                title="Keyboard Active"
                className="w-3 h-3 rounded-full bg-gradient-to-br from-[#4ADE80] via-[#16A34A] to-[#14532D] shadow-[0_0_8px_rgba(34,197,94,0.65),inset_0_1px_1px_rgba(255,255,255,0.6)]"
              />
            </div>

            {/* Protruding Tactile Rotary Knob with Blue Ring (Cycles ALL / WEB / DATA / TOOLS) */}
            <button
              type="button"
              onClick={cycleGroup}
              title="Click knob to filter keys (ALL → WEB → DATA → TOOLS)"
              aria-label="Rotate dial to filter tech stack group"
              className="group/knob absolute -top-7 -right-6 sm:-top-8 sm:-right-8 w-[100px] h-[100px] sm:w-[116px] sm:h-[116px] rounded-full p-[5px] cursor-pointer select-none shadow-[0_14px_28px_-6px_rgba(15,23,42,0.38),0_2px_6px_rgba(15,23,42,0.2)] transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]"
              style={{
                background:
                  "repeating-conic-gradient(from 0deg, #E8E4D8 0deg 4deg, #C7C2B4 4deg 8deg)",
              }}
            >
              <div className="w-full h-full rounded-full bg-gradient-to-b from-[#FAF8F2] to-[#E6E2D5] p-[7px] flex items-center justify-center shadow-[inset_0_2px_3px_rgba(255,255,255,0.95)]">
                <div
                  style={{ transform: `rotate(${knobAngle}deg)` }}
                  className="w-full h-full rounded-full border-[3px] border-[#1351AA] bg-gradient-to-b from-[#FAF8F2] to-[#ECE8DC] flex flex-col items-center justify-center transition-transform duration-300 ease-out"
                >
                  <RotateCw
                    size={20}
                    strokeWidth={2}
                    className="text-[#0F172A] group-hover/knob:text-[#1351AA] transition-colors"
                  />
                  <span className="mt-0.5 text-[9px] font-extrabold tracking-wider text-[#1351AA]">
                    {activeGroup}
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* ================= FULL MECHANICAL KEYBOARD GRID (21 TECH KEYS: 7x3 DESKTOP / 3x7 MOBILE) ================= */}
          <div className="grid grid-cols-3 md:grid-cols-7 gap-2 sm:gap-2.5">
            {SKILLS.map((skill) => {
              const isSelected = selectedSkill.id === skill.id;
              const isDimmed =
                activeGroup !== "ALL" && skill.group !== activeGroup;

              return (
                <div
                  key={skill.id}
                  className={`rounded-[16px] sm:rounded-[18px] bg-[#16181A] p-[3px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.85)] transition-opacity duration-200 ${
                    isDimmed ? "opacity-35" : "opacity-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    onMouseEnter={() => setSelectedId(skill.id)}
                    aria-pressed={isSelected}
                    aria-label={`${skill.name} — ${skill.category}`}
                    style={{
                      background: `linear-gradient(180deg, ${skill.skirtFrom} 0%, ${skill.skirtTo} 100%)`,
                    }}
                    className={`group/key relative w-full aspect-square rounded-[13px] sm:rounded-[15px] p-[5px] sm:p-[6px] pb-[8px] sm:pb-[9px] flex flex-col cursor-pointer select-none transition-transform duration-150 ease-out active:translate-y-[3px] active:scale-[0.97] focus-visible:outline-none ${
                      isSelected
                        ? "translate-y-[1.5px] ring-2 ring-[#1351AA]"
                        : "hover:-translate-y-[1px]"
                    }`}
                  >
                    {/* Sculpted Concave Keycap Top Dish */}
                    <div
                      style={{
                        background: `linear-gradient(180deg, ${skill.topFrom} 0%, ${skill.topTo} 100%)`,
                      }}
                      className="relative flex-1 w-full rounded-[9px] sm:rounded-[11px] flex items-center justify-center shadow-[inset_0_2px_3px_rgba(255,255,255,0.72),inset_0_-2px_4px_rgba(15,23,42,0.12),0_2px_4px_rgba(15,23,42,0.16)]"
                    >
                      <span
                        style={{ color: skill.codeColor }}
                        className="absolute top-1 left-1.5 text-[8px] font-bold leading-none"
                      >
                        {skill.keyCode}
                      </span>

                      <img
                        src={skill.icon}
                        alt={skill.name}
                        loading="lazy"
                        decoding="async"
                        className="w-7 h-7 sm:w-8 sm:h-8 object-contain pointer-events-none select-none transition-transform duration-200 group-hover/key:scale-110"
                      />
                    </div>

                    {/* Micro Keycap Bottom Legend */}
                    <span
                      style={{ color: skill.labelColor }}
                      className="mt-1 text-center text-[8px] sm:text-[9px] font-extrabold tracking-wide leading-none truncate"
                    >
                      {skill.shortLabel}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* ================= ROW 4: MECHANICAL SPACEBAR ROW (FILTER MODIFIERS + WIDE SPACEBAR) ================= */}
          <div className="mt-2.5 sm:mt-3 grid grid-cols-1 md:grid-cols-[1fr_2.2fr_1fr] gap-2.5 items-center">
            {/* Left Filter Modifiers */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5">
              {GROUPS.map((g, idx) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGroupIdx(idx);
                    setKnobAngle((prev) => prev + 90);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide transition-colors cursor-pointer ${
                    activeGroup === g
                      ? "bg-[#1351AA] text-white shadow-xs"
                      : "bg-white/75 hover:bg-white text-[#0F172A]/70 hover:text-[#1351AA] border border-[#D8D4C5]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Center Wide Mechanical Spacebar ("EXPLORE PROJECTS ↵") */}
            <div className="rounded-[16px] sm:rounded-[18px] bg-[#16181A] p-[3px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.85)]">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                aria-label="Explore Projects"
                style={{
                  background:
                    "linear-gradient(180deg, #1351AA 0%, #0B3573 100%)",
                }}
                className="group/enter relative w-full rounded-[13px] sm:rounded-[15px] p-[5px] pb-[8px] flex flex-col cursor-pointer select-none transition-transform duration-150 ease-out hover:-translate-y-[1px] active:translate-y-[2.5px] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <div
                  style={{
                    background:
                      "linear-gradient(180deg, #2B74E4 0%, #165CC2 100%)",
                  }}
                  className="w-full py-2.5 px-4 rounded-[9px] sm:rounded-[11px] flex items-center justify-center gap-2 text-white shadow-[inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-2px_4px_rgba(15,23,42,0.22),0_2px_4px_rgba(15,23,42,0.2)]"
                >
                  <span className="text-xs sm:text-sm font-extrabold tracking-wide">
                    EXPLORE PROJECTS
                  </span>
                  <CornerDownLeft
                    size={15}
                    strokeWidth={2.5}
                    className="transition-transform duration-200 group-hover/enter:translate-x-0.5"
                  />
                </div>
              </button>
            </div>

            {/* Right Hardware Stamp */}
            <div className="text-center md:text-right">
              <span className="text-[11px] font-semibold tracking-wide text-[#0F172A]/50">
                ADZRIL-KB65 · {SKILLS.length} KEYS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
