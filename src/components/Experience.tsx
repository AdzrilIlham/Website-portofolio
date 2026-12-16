import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  BookOpen,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Award,
  Eye,
  X,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Certificate {
  id: string;
  tabLabel: string;
  year: string;
  title: string;
  issuer: string;
  period: string;
  category: string;
  description: string;
  image: string;
  skills: string[];
  credentialId?: string;
  verifyUrl?: string;
}

const certificates: Certificate[] = [
  // Deck 1: IBM Data Analytics & Data Science (6 Certificates)
  {
    id: 'ibm-intro-da',
    tabLabel: 'Intro Data',
    year: '2026',
    title: 'Introduction to Data Analytics',
    issuer: 'IBM · Coursera',
    period: 'Okt 2026',
    category: 'Data Analytics',
    description:
      'Mastered the end-to-end data analytics ecosystem, data roles, lifecycle workflows, and foundational methodologies for turning raw data into business insights.',
    image: '/certificates/cert-ibm-intro-data-analytics.webp',
    skills: ['Data Analytics', 'Data Ecosystem', 'Data Lifecycle', 'Business Insights'],
    credentialId: 'G5YVG7CK53SD',
    verifyUrl: 'https://coursera.org/verify/G5YVG7CK53SD',
  },
  {
    id: 'ibm-excel-da',
    tabLabel: 'Excel Data',
    year: '2026',
    title: 'Excel Basics for Data Analysis',
    issuer: 'IBM · Coursera',
    period: 'Okt 2026',
    category: 'Spreadsheets',
    description:
      'Applied spreadsheet data wrangling, cleaning, filtering, lookup formulas, and PivotTables in Microsoft Excel to structure analytical datasets.',
    image: '/certificates/cert-ibm-excel-basics.webp',
    skills: ['Microsoft Excel', 'Data Cleaning', 'PivotTables', 'Data Wrangling'],
    credentialId: '4VS5WEDUDNHI',
    verifyUrl: 'https://coursera.org/verify/4VS5WEDUDNHI',
  },
  {
    id: 'ibm-viz-cognos',
    tabLabel: 'Data Viz',
    year: '2026',
    title: 'Data Visualization & Dashboards with Excel and Cognos',
    issuer: 'IBM · Coursera',
    period: 'Okt 2026',
    category: 'Visualization',
    description:
      'Designed interactive KPI dashboards, visual storytelling charts, and executive reporting views using Excel and IBM Cognos Analytics.',
    image: '/certificates/cert-ibm-data-viz-cognos.webp',
    skills: ['IBM Cognos', 'Data Visualization', 'KPI Dashboards', 'Data Storytelling'],
    credentialId: 'H2IZ4A9XOCMA',
    verifyUrl: 'https://coursera.org/verify/H2IZ4A9XOCMA',
  },
  {
    id: 'ibm-python-ds',
    tabLabel: 'Python AI',
    year: '2026',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    period: 'Okt 2026',
    category: 'Python & AI',
    description:
      'Built strong Python programming proficiency with Pandas, NumPy, REST APIs, and web scraping pipelines tailored for data science workflows.',
    image: '/certificates/cert-ibm-python-ds-ai.webp',
    skills: ['Python', 'Pandas & NumPy', 'REST APIs', 'Web Scraping'],
    credentialId: '5GYHM9RNZERG',
    verifyUrl: 'https://coursera.org/verify/5GYHM9RNZERG',
  },
  {
    id: 'ibm-python-proj',
    tabLabel: 'Py Project',
    year: '2026',
    title: 'Python Project for Data Science',
    issuer: 'IBM · Coursera',
    period: 'Okt 2026',
    category: 'Data Project',
    description:
      'Completed a hands-on Python data science capstone extracting financial datasets, transforming time-series records, and visualizing analytical dashboards.',
    image: '/certificates/cert-ibm-python-project-ds.webp',
    skills: ['Python Capstone', 'Data Extraction', 'Jupyter Notebook', 'Plotly'],
    credentialId: '79OGCVBA8VJY',
    verifyUrl: 'https://coursera.org/verify/79OGCVBA8VJY',
  },
  {
    id: 'ibm-sql-ds',
    tabLabel: 'SQL & DB',
    year: '2026',
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM · Coursera',
    period: 'Okt 2026',
    category: 'SQL & Databases',
    description:
      'Wrote relational SQL queries, joins, aggregations, and subqueries integrated directly with Python notebooks to analyze real-world databases.',
    image: '/certificates/cert-ibm-sql-data-science.webp',
    skills: ['SQL', 'Relational DB', 'Python DB-API', 'Query Optimization'],
    credentialId: 'TACEB1GGNWZ9',
    verifyUrl: 'https://coursera.org/verify/TACEB1GGNWZ9',
  },
  // Deck 2: Software Engineering & Leadership (6 Certificates)
  {
    id: 'uiux-unissula',
    tabLabel: 'UI/UX',
    year: '2025',
    title: 'Finalis Perlombaan UI/UX',
    issuer: 'HIMA TIF UNISSULA',
    period: 'Juli 2025',
    category: 'Competition',
    description:
      'Recognized as a finalist in national UI/UX competition, crafting user-centered wireframes, interactive Figma prototypes, and research-backed flows.',
    image: '/certificates/cert-uiux-unissula.webp',
    skills: ['UI/UX Design', 'Design Thinking', 'User Research', 'Figma Prototyping'],
    credentialId: '59/PESERTA/INFORMATICS EVENT/HM-TIF/FTI/SA/VII/2025',
  },
  {
    id: 'java-oop',
    tabLabel: 'Java OOP',
    year: '2024',
    title: 'Java for Object Oriented Programming',
    issuer: 'Wajar.id & UPI',
    period: 'Desember 2024',
    category: 'OOP & Java',
    description:
      'Completed intensive training in Java Object-Oriented Programming covering encapsulation, inheritance, polymorphism, and clean SOLID architecture.',
    image: '/certificates/cert-java-oop.webp',
    skills: ['Java', 'OOP Architecture', 'SOLID Principles', 'Design Patterns'],
  },
  {
    id: 'backend-myskill',
    tabLabel: 'Backend',
    year: '2024',
    title: 'Backend Development Fundamental',
    issuer: 'MySkill Short Class',
    period: 'September 2024',
    category: 'Backend',
    description:
      'Mastered core backend engineering fundamentals including RESTful API design, server-side request lifecycles, and relational database modeling.',
    image: '/certificates/cert-backend-myskill.webp',
    skills: ['Backend Architecture', 'RESTful API', 'Server Logic', 'Database Design'],
    credentialId: '186940/WEB/LM/09/2024',
  },
  {
    id: 'algo-ruangkoding',
    tabLabel: 'Algorithms',
    year: '2024',
    title: 'Algoritma Pemrograman Course',
    issuer: 'Ruang Koding',
    period: '2024',
    category: 'Algorithms',
    description:
      'Strengthened computational thinking, structured control flows, data structures, and systematic algorithmic problem-solving foundations.',
    image: '/certificates/cert-algo-ruangkoding.webp',
    skills: ['Algorithms', 'Logic & Flow', 'Data Structures', 'Problem Solving'],
  },
  {
    id: 'dies-natalis-rpl',
    tabLabel: 'Dies Natalis',
    year: '2025',
    title: 'Ketua Logistik Dies Natalis RPL ke-6',
    issuer: 'HIMA RPL UPI Cibiru',
    period: 'Juni 2025',
    category: 'Leadership',
    description:
      'Led the Logistics Division for the 6th Software Engineering Anniversary at UPI Kampus Cibiru, coordinating equipment procurement and venue readiness.',
    image: '/certificates/cert-dies-natalis-rpl.webp',
    skills: ['Leadership', 'Logistics Ops', 'Event Management', 'Team Coordination'],
    credentialId: 'T-343/C1/H.RPL/2025',
  },
  {
    id: 'rpl-gts-2025',
    tabLabel: 'GTS 2025',
    year: '2025',
    title: 'Staff Divisi Acara RPL Goes to School 2025',
    issuer: 'HIMA RPL UPI Cibiru',
    period: 'September 2025',
    category: 'Leadership',
    description:
      'Served on the Event Division for RPL Goes to School 2025 outreach program, orchestrating rundowns, interactive sessions, and audience engagement.',
    image: '/certificates/cert-rpl-gts-2025.webp',
    skills: ['Event Planning', 'Public Speaking', 'Outreach', 'Collaboration'],
    credentialId: 'T-594/C1/H.RPL/2025',
  },
];

const certificateDecks: { id: string; label: string; items: Certificate[] }[] = [
  {
    id: 'deck-left',
    label: 'IBM Data Analytics & Science',
    items: certificates.slice(0, 6),
  },
  {
    id: 'deck-right',
    label: 'Engineering & Leadership',
    items: certificates.slice(6, 12),
  },
];

interface EducationItem {
  id: string;
  tabLabel: string;
  degree: string;
  institution: string;
  period: string;
  summary: string;
  coursework: string[];
  logo?: string;
  theme: 'blue' | 'cream';
  tabAlign: 'left' | 'right';
}

const education: EducationItem[] = [
  {
    id: 'sman10',
    tabLabel: 'SMA Negeri 10 Bekasi',
    degree: 'Natural Sciences Track (Jurusan IPA)',
    institution: 'SMA Negeri 10 Bekasi',
    period: '2021 – 2024',
    summary:
      'Built a strong analytical foundation in mathematics, natural sciences, and structured problem-solving before specializing in software engineering.',
    coursework: [
      'Mathematics',
      'Physics',
      'Analytical Problem Solving',
      'Scientific Reasoning',
    ],
    logo: '/icons/sman10.webp',
    theme: 'cream',
    tabAlign: 'left',
  },
  {
    id: 'upi',
    tabLabel: 'UPI · Software Engineering',
    degree: 'Undergraduate in Software Engineering (Rekayasa Perangkat Lunak)',
    institution: 'Universitas Pendidikan Indonesia (UPI)',
    period: 'Nov 2024 – 2028',
    summary:
      'Pursuing an undergraduate degree in Software Engineering with hands-on projects in full-stack web architecture, relational databases, and applied statistical web systems.',
    coursework: [
      'Object-Oriented Programming',
      'Database Systems',
      'Web Application Development',
      'Data Structures & Algorithms',
    ],
    logo: '/icons/upi.webp',
    theme: 'blue',
    tabAlign: 'right',
  },
];

const experiences = [
  {
    id: 'hima',
    role: 'Staff of Advocacy Department',
    organization: 'HIMA RPL UPI',
    category: 'Leadership & Org',
    period: 'Feb 2025 - Feb 2026',
    year: '2025 – 2026',
    points: [
      'Facilitated communication between students and faculty leadership to address academic and departmental concerns.',
      'Served as Head of Logistics Division for the 4th Software Engineering Anniversary, managing equipment procurement and venue operations.',
      'Served as Event Coordinator & MC for the Goes To School (GTS) outreach initiative.',
    ],
  },
  {
    id: 'parking',
    role: 'Smart Parking Management System',
    organization: 'Object-Oriented Programming Project',
    category: 'OOP & Java',
    period: '2025',
    year: '2025',
    points: [
      'Developed a Smart Parking Management System as an implementation of Object-Oriented Programming concepts.',
      'Applied object-oriented concepts to organize system components and parking management processes.',
      'Designed the system to manage parking-related data and operations.',
    ],
  },
  {
    id: 'clinic',
    role: 'Clinic Information System',
    organization: 'Database & SQL Project',
    category: 'Database & SQL',
    period: '2025',
    year: '2025',
    points: [
      'Designed and developed a database for a clinic management system using SQL.',
      'Created data structures for doctors, administrators, staff, patients, schedules, polyclinics, visits, medical records, prescriptions, and transactions.',
      'Implemented relationships between entities to support the clinic’s operational processes.',
    ],
  },
  {
    id: 'laravel',
    role: 'Web Development Project',
    organization: 'Laravel',
    category: 'Full-Stack Web',
    period: '2025',
    year: '2025',
    points: [
      'Implemented a web-based application based on a previously designed UI/UX prototype.',
      'Developed the website using Laravel.',
      'Connected the interface with application logic and database functionality.',
    ],
  },
  {
    id: 'cleanwash',
    role: 'CleanWash',
    organization: 'Human-Computer Interaction / UI/UX',
    category: 'HCI & UI/UX',
    period: '2025',
    year: '2025',
    points: [
      'Designed a UI/UX concept for CleanWash by applying Human-Computer Interaction principles.',
      'Focused on creating an intuitive interface and user flow.',
      'Developed the prototype as a representation of the proposed user experience.',
    ],
  },
  {
    id: 'creativeos',
    role: 'Creative.OS',
    organization: 'Operating System Project',
    category: 'Systems & OS',
    period: '2025',
    year: '2025',
    points: [
      'Developed Creative.OS, a customized operating-system distribution designed around video-editing needs.',
      'Explored operating-system concepts through the configuration and development of the distribution.',
    ],
  },
  {
    id: 'foodwaste',
    role: 'Food Waste Management Website',
    organization: 'Design Thinking & UI/UX',
    category: 'Design Thinking',
    period: '2024',
    year: '2024',
    points: [
      'Identified the problem of food waste among students and newly married couples.',
      'Applied the Design Thinking process to explore user problems and develop potential solutions.',
      'Designed a website prototype that provides ideas for processing leftover ingredients into meals.',
      'Included a concept for monitoring the expiration dates of food ingredients.',
    ],
  },
  {
    id: 'journal',
    role: 'LaporJurnal — Scientific Journal Integrity Platform',
    organization: 'Python & Service-Oriented Architecture (SOA)',
    category: 'Python & SOA',
    period: '2025',
    year: '2025',
    points: [
      'Developed LaporJurnal to detect and report predatory and hijacked academic journals with dual interface (Streamlit GUI & CLI).',
      'Engineered resilient data layer with atomic writes and cross-process file locking for concurrent CSV data integrity.',
      'Implemented Service-Oriented Architecture (SOA) and robust security with PBKDF2-HMAC-SHA256 password hashing.',
    ],
  },
  {
    id: 'dsa',
    role: 'Data Structures & Algorithms',
    organization: 'Academic Experience',
    category: 'Algorithms',
    period: '2024',
    year: '2024',
    points: [
      'Learned how to store, organize, and manage data efficiently.',
      'Studied fundamental algorithms including searching and sorting.',
      'Applied data structure and algorithm concepts through programming exercises.',
    ],
  },
];

// Pushpin SVG Icon (How-It-Works visual style)
const Pin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
  </svg>
);

// Static lightweight Circuit Cable Bridge connecting Card A to Card B (0% idle CPU)
const CircuitBridge = () => {
  return (
    <div className="flex-shrink-0 flex items-center justify-center w-8 sm:w-12 self-center relative pointer-events-none -mx-1">
      <svg className="w-full h-8 overflow-visible" viewBox="0 0 48 24">
        <path
          d="M 0 12 H 48"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="text-primary/35"
          fill="none"
        />
        <circle cx="2" cy="12" r="3" fill="var(--color-primary)" />
        <circle cx="46" cy="12" r="3" fill="var(--color-primary)" />
      </svg>
    </div>
  );
};

export default function Experience() {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeEduId, setActiveEduId] = useState<string | null>('upi');
  const [activeCertTab, setActiveCertTab] = useState<Record<string, number>>({
    'deck-left': 0,
    'deck-right': 0,
  });
  const toggleEduFolder = (id: string) => {
    setActiveEduId((prev) => (prev === id ? null : id));
  };

  // Body scroll lock & ESC key listener for certificate modal
  useEffect(() => {
    if (!selectedCert) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const halfWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startXRef = useRef(0);
  const initialScrollLeftRef = useRef(0);

  // Duplicate for continuous seamless infinite loop
  const loopExperiences = [...experiences, ...experiences];

  // Measure and cache halfWidth without layout thrashing
  const updateMetrics = useCallback(() => {
    if (scrollRef.current) {
      halfWidthRef.current = scrollRef.current.scrollWidth / 2;
    }
  }, []);

  useEffect(() => {
    updateMetrics();
    // Re-check after images/fonts settle
    const timer = setTimeout(updateMetrics, 400);
    window.addEventListener('resize', updateMetrics);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateMetrics);
    };
  }, [updateMetrics]);

  // Pause temporary when user manually scrolls or touches, then resume
  const markUserInteraction = useCallback(() => {
    isInteractingRef.current = true;
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }
    interactionTimeoutRef.current = setTimeout(() => {
      isInteractingRef.current = false;
      if (scrollRef.current) {
        scrollPosRef.current = scrollRef.current.scrollLeft;
      }
    }, 1200);
  }, []);

  // Cleanup interaction timeout on unmount (0% idle CPU — manual & touch scroll only)
  useEffect(() => {
    return () => {
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);

  // Handle native scroll (Trackpad two-finger, mouse wheel, or touch swipe)
  const handleScroll = () => {
    if (!scrollRef.current || halfWidthRef.current <= 50) return;
    const el = scrollRef.current;

    // Wrap around seamlessly
    if (el.scrollLeft >= halfWidthRef.current) {
      el.scrollLeft -= halfWidthRef.current;
      scrollPosRef.current = el.scrollLeft;
    } else if (el.scrollLeft <= 0) {
      el.scrollLeft += halfWidthRef.current;
      scrollPosRef.current = el.scrollLeft;
    } else {
      scrollPosRef.current = el.scrollLeft;
    }
  };

  // Button navigation
  const scrollManual = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    markUserInteraction();
    const delta = scrollRef.current.clientWidth < 640 ? 320 : 400;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -delta : delta,
      behavior: 'smooth',
    });
  };

  // Pointer drag handling (Desktop mouse drag + touch)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!scrollRef.current) return;
    isInteractingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    initialScrollLeftRef.current = scrollRef.current.scrollLeft;
    scrollRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !scrollRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    const el = scrollRef.current;
    const halfWidth = el.scrollWidth / 2;

    let target = initialScrollLeftRef.current - deltaX;
    if (target >= halfWidth) {
      target -= halfWidth;
      initialScrollLeftRef.current -= halfWidth;
    } else if (target < 0) {
      target += halfWidth;
      initialScrollLeftRef.current += halfWidth;
    }

    el.scrollLeft = target;
    scrollPosRef.current = target;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!scrollRef.current) return;
    if (scrollRef.current.hasPointerCapture(e.pointerId)) {
      scrollRef.current.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    markUserInteraction();
  };

  return (
    <section className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="container px-4 sm:px-6 mx-auto md:px-12 max-w-6xl relative z-10 space-y-16 sm:space-y-20">

        {/* ================= 1. EDUCATION (FOUNDATION ROOT) ================= */}
        <div id="education" className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-6 flex items-center gap-3.5"
          >
            <div className="p-2.5 bg-[#1351AA]/10 text-[#1351AA] rounded-xl border border-[#1351AA]/20 shadow-xs">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Education</h2>
              <p className="text-[#0F172A]/70 text-xs sm:text-sm">
                Academic foundation and core curriculum in Software Engineering
              </p>
            </div>
          </motion.div>

          <div className="relative">
            {/* Minimalist Two-Tone Stacked File Folders (Royal Blue & Cream) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="relative pt-2"
            >
              <div className="flex flex-col">
                {education.map((edu, index) => {
                  const isActive = activeEduId === edu.id;
                  const isBlue = edu.theme === 'blue';
                  const isRightTab = edu.tabAlign === 'right';
                  const isLast = index === education.length - 1;

                  const tabBg = isBlue ? '#1351AA' : '#F6F5F0';
                  const bodyBgStyle = isBlue
                    ? {
                      background:
                        'linear-gradient(165deg, #1659BA 0%, #1351AA 52%, #0F428C 100%)',
                    }
                    : {
                      background:
                        'linear-gradient(165deg, #FAF9F5 0%, #F6F5F0 55%, #EEECE3 100%)',
                    };

                  return (
                    <div
                      key={edu.id}
                      style={{ zIndex: index + 1 }}
                      className={cn(
                        'relative transition-transform duration-300 ease-out',
                        index > 0 && '-mt-5 sm:-mt-6',
                        !isActive && 'hover:-translate-y-1.5'
                      )}
                    >
                      {/* Folder Tab Row */}
                      <div
                        className={cn(
                          'flex items-end',
                          isRightTab ? 'justify-end' : 'justify-start'
                        )}
                      >
                        {/* Concave Left Curve (for Right-aligned tab) */}
                        {isRightTab && (
                          <svg
                            viewBox="0 0 28 28"
                            className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 -mr-px pointer-events-none select-none"
                            aria-hidden="true"
                          >
                            <path
                              d="M28 0 C17 0 14 28 0 28 L28 28 Z"
                              fill={tabBg}
                            />
                          </svg>
                        )}

                        {/* Clickable Folder Tab */}
                        <button
                          type="button"
                          onClick={() => toggleEduFolder(edu.id)}
                          aria-expanded={isActive}
                          aria-controls={`edu-folder-${edu.id}`}
                          className={cn(
                            'group relative flex items-center justify-between gap-2.5 px-5 sm:px-7 h-11 sm:h-12 min-w-[210px] sm:min-w-[270px] max-w-[78%] sm:max-w-[52%] rounded-t-[18px] cursor-pointer select-none transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1351AA]',
                            isBlue
                              ? 'bg-[#1351AA] text-white shadow-[0_-6px_18px_-8px_rgba(15,23,42,0.35)]'
                              : 'bg-[#F6F5F0] text-[#1351AA] shadow-[0_-6px_18px_-8px_rgba(15,23,42,0.22)]'
                          )}
                        >
                          {/* Subtle top highlight line on tab */}
                          <span
                            className={cn(
                              'pointer-events-none absolute inset-x-3 top-0 h-px rounded-full',
                              isBlue ? 'bg-white/25' : 'bg-white/90'
                            )}
                          />
                          <span className="truncate text-xs sm:text-sm font-bold tracking-tight">
                            {edu.tabLabel}
                          </span>
                          <span
                            className={cn(
                              'shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300',
                              isBlue
                                ? 'bg-white/15 text-white/90'
                                : 'bg-[#1351AA]/10 text-[#1351AA]',
                              isActive && 'rotate-180'
                            )}
                          >
                            <ChevronDown size={13} />
                          </span>
                        </button>

                        {/* Concave Right Curve (for Left-aligned tab) */}
                        {!isRightTab && (
                          <svg
                            viewBox="0 0 28 28"
                            className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 -ml-px pointer-events-none select-none"
                            aria-hidden="true"
                          >
                            <path
                              d="M0 0 C11 0 14 28 28 28 L0 28 Z"
                              fill={tabBg}
                            />
                          </svg>
                        )}
                      </div>

                      {/* Folder Body */}
                      <div
                        style={bodyBgStyle}
                        className={cn(
                          'relative overflow-hidden transition-shadow duration-300',
                          isRightTab
                            ? 'rounded-tl-[22px] rounded-tr-none'
                            : 'rounded-tr-[22px] rounded-tl-none',
                          isLast ? 'rounded-b-[24px]' : 'rounded-b-[14px]',
                          isBlue
                            ? 'border border-[#0E3B7C]/80 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.42),0_14px_30px_-14px_rgba(19,81,170,0.38)]'
                            : 'border border-[#1351AA]/15 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.24),0_12px_26px_-14px_rgba(15,23,42,0.16)]'
                        )}
                      >
                        {/* Authentic Front-Sheet Paper Crease Line */}
                        <div
                          className={cn(
                            'w-full h-[6px] border-b',
                            isBlue
                              ? 'bg-white/[0.04] border-white/15'
                              : 'bg-[#1351AA]/[0.03] border-[#1351AA]/12'
                          )}
                        />

                        {/* Clickable Collapsed Strip Header */}
                        <button
                          type="button"
                          onClick={() => toggleEduFolder(edu.id)}
                          className={cn(
                            'w-full text-left px-5 sm:px-8 flex items-center justify-between gap-4 cursor-pointer transition-all duration-300',
                            isActive
                              ? 'pt-5 sm:pt-6 pb-2'
                              : isLast
                                ? 'py-5 sm:py-6'
                                : 'pt-4 pb-8 sm:pt-5 sm:pb-10'
                          )}
                        >
                          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                            {edu.logo ? (
                              <div
                                className={cn(
                                  'shrink-0 w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-white shadow-sm flex items-center justify-center p-1.5 overflow-hidden border',
                                  isBlue
                                    ? 'border-white/30'
                                    : 'border-[#1351AA]/15'
                                )}
                              >
                                <img
                                  src={edu.logo}
                                  alt={edu.institution}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            ) : (
                              <div
                                className={cn(
                                  'shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border',
                                  isBlue
                                    ? 'bg-white/12 border-white/20 text-white'
                                    : 'bg-[#1351AA]/10 border-[#1351AA]/18 text-[#1351AA]'
                                )}
                              >
                                <GraduationCap size={20} />
                              </div>
                            )}

                            <div className="min-w-0">
                              <h3
                                className={cn(
                                  'font-bold leading-snug truncate sm:whitespace-normal transition-colors',
                                  isActive
                                    ? 'text-base sm:text-xl'
                                    : 'text-sm sm:text-base',
                                  isBlue ? 'text-white' : 'text-[#0F172A]'
                                )}
                              >
                                {edu.degree}
                              </h3>
                              <p
                                className={cn(
                                  'text-xs sm:text-sm font-medium truncate',
                                  isBlue
                                    ? 'text-white/80'
                                    : 'text-[#1351AA]/85'
                                )}
                              >
                                {edu.institution}
                              </p>
                            </div>
                          </div>

                          <span
                            className={cn(
                              'shrink-0 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full border',
                              isBlue
                                ? 'bg-white/12 border-white/20 text-white/95'
                                : 'bg-[#1351AA]/8 border-[#1351AA]/18 text-[#1351AA]'
                            )}
                          >
                            <Calendar size={12} />
                            <span>{edu.period}</span>
                          </span>
                        </button>

                        {/* Smooth Animated Expandable Content */}
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              id={`edu-folder-${edu.id}`}
                              key="content"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                height: {
                                  duration: 0.38,
                                  ease: [0.22, 1, 0.36, 1],
                                },
                                opacity: { duration: 0.24, ease: 'easeOut' },
                              }}
                              className="overflow-hidden"
                            >
                              <div
                                className={cn(
                                  'px-5 sm:px-8 pt-2',
                                  isLast ? 'pb-7 sm:pb-8' : 'pb-11 sm:pb-12'
                                )}
                              >
                                <p
                                  className={cn(
                                    'text-xs sm:text-sm leading-relaxed mb-5 max-w-3xl',
                                    isBlue
                                      ? 'text-white/85'
                                      : 'text-[#0F172A]/75'
                                  )}
                                >
                                  {edu.summary}
                                </p>

                                <div
                                  className={cn(
                                    'pt-4 border-t',
                                    isBlue
                                      ? 'border-white/15'
                                      : 'border-[#1351AA]/15'
                                  )}
                                >
                                  <div
                                    className={cn(
                                      'flex items-center gap-1.5 text-xs font-bold mb-2.5',
                                      isBlue ? 'text-white/95' : 'text-[#1351AA]'
                                    )}
                                  >
                                    <BookOpen size={14} />
                                    <span>Relevant Coursework & Focus</span>
                                  </div>
                                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {edu.coursework.map((course, i) => (
                                      <span
                                        key={i}
                                        className={cn(
                                          'px-3 py-1 text-xs font-medium rounded-lg border transition-colors',
                                          isBlue
                                            ? 'bg-white/12 hover:bg-white/20 text-white border-white/20'
                                            : 'bg-white hover:bg-[#1351AA]/8 text-[#1351AA] border-[#1351AA]/18 shadow-2xs'
                                        )}
                                      >
                                        {course}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* ================= LICENSES & CERTIFICATIONS ================= */}
            <div className="mt-12">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-6 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 bg-[#1351AA]/10 text-[#1351AA] rounded-xl border border-[#1351AA]/20 shadow-xs">
                    <Award size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Licenses & Certifications</h2>
                    <p className="text-[#0F172A]/70 text-xs sm:text-sm">
                      Verified credentials, achievements, and technical specializations
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-[#1351AA]/10 text-[#1351AA] text-xs font-bold rounded-full border border-[#1351AA]/20">
                  <Sparkles size={13} />
                  {certificates.length} Verified Credentials
                </span>
              </motion.div>

              {/* 2-Deck Physical Ring-Binder Cards with Fused Tabs & Realistic Page-Turn */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-9 items-stretch pl-3">
                {certificateDecks.map((deck, deckIdx) => {
                  const activeIndex = activeCertTab[deck.id] ?? 0;
                  const cert = deck.items[activeIndex] ?? deck.items[0];
                  const isBlueSheet = activeIndex % 2 === 1;
                  const sheetBg = isBlueSheet ? '#1351AA' : '#F6F5F0';
                  const tabCount = deck.items.length;
                  const stepDeck = (delta: number) => {
                    setActiveCertTab((prev) => ({
                      ...prev,
                      [deck.id]:
                        ((prev[deck.id] ?? 0) + delta + tabCount) % tabCount,
                    }));
                  };

                  return (
                    <motion.div
                      key={deck.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.4, delay: deckIdx * 0.08 }}
                      className="relative flex items-stretch h-[515px] sm:h-[545px]"
                    >
                      {/* Left Spiral Binder Rings (Fixed Hinge Overlay) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -left-3.5 top-0 bottom-0 w-9 z-40 flex flex-col justify-between py-6"
                      >
                        <span className="absolute left-[7px] top-3 bottom-3 w-[5px] rounded-full bg-[#DCE8FA] border border-[#0E3B7C]/55" />
                        {Array.from({ length: 8 }).map((_, ringIdx) => (
                          <div
                            key={ringIdx}
                            className="relative flex items-center h-4"
                          >
                            <span
                              className={cn(
                                'absolute left-[21px] w-3.5 h-3.5 rounded-full border-[1.5px] transition-colors duration-300',
                                isBlueSheet
                                  ? 'bg-[#0A2C5E] border-white/45'
                                  : 'bg-[#E2E8F0] border-[#0E3B7C]/55'
                              )}
                            />
                            <span className="relative z-10 w-[27px] h-[9px] rounded-full bg-[#F4F8FF] border-[1.5px] border-[#0E3B7C]/80 shadow-[0_1.5px_2px_rgba(15,23,42,0.22)]" />
                          </div>
                        ))}
                      </div>

                      {/* Static Stacked Binder Base (Always Visible Underneath — Zero Blank Void) */}
                      <div className="relative flex-1 flex items-stretch">
                        {/* Underneath Paper Stack Backing */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 right-9 sm:right-10 rounded-[22px] bg-[#E8ECF4] border border-[#1351AA]/12 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.18)] z-0"
                        />

                        {/* Static Clickable Right Tab Rail (All Inactive Tabs Stay Stacked Behind) */}
                        <div className="absolute top-0 bottom-0 right-0 w-9 sm:w-10 flex flex-col z-10 select-none">
                          {deck.items.map((item, idx) => {
                            const isSelected = idx === activeIndex;
                            const isBlueTab = idx % 2 === 1;
                            const tabFill = isBlueTab ? '#1351AA' : '#F6F5F0';

                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() =>
                                  setActiveCertTab((prev) => ({
                                    ...prev,
                                    [deck.id]: idx,
                                  }))
                                }
                                aria-pressed={isSelected}
                                title={item.title}
                                className={cn(
                                  'relative flex-1 w-full flex items-center justify-center cursor-pointer transition-transform duration-200 focus:outline-none',
                                  idx > 0 && '-mt-2.5',
                                  isSelected
                                    ? 'opacity-0 pointer-events-none'
                                    : 'z-10 hover:translate-x-0.5'
                                )}
                              >
                                {idx === 0 && (
                                  <span
                                    aria-hidden="true"
                                    style={{ backgroundColor: tabFill }}
                                    className="pointer-events-none absolute top-0 bottom-3 -left-6 w-7 rounded-tl-md"
                                  />
                                )}
                                <svg
                                  viewBox="0 0 40 96"
                                  preserveAspectRatio="none"
                                  className="absolute inset-0 w-full h-full pointer-events-none"
                                  aria-hidden="true"
                                >
                                  <path
                                    d={
                                      idx === 0
                                        ? 'M0,0 L28,0 Q40,0 40,10 L40,78 Q40,86 32,89 L0,96 Z'
                                        : 'M0,0 L32,8 Q40,10 40,18 L40,78 Q40,86 32,89 L0,96 Z'
                                    }
                                    fill={tabFill}
                                  />
                                </svg>
                                <span
                                  style={{ writingMode: 'vertical-rl' }}
                                  className={cn(
                                    'relative z-10 text-[10px] sm:text-[11px] font-extrabold tracking-wide whitespace-nowrap',
                                    isBlueTab ? 'text-white' : 'text-[#0F172A]'
                                  )}
                                >
                                  {item.tabLabel}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* 3D Page-Turn Stage: Active Sheet + Its Own Attached Tab Flip Together as ONE Rigid Page */}
                        <div
                          style={{ perspective: '1400px' }}
                          className="relative flex-1 h-full z-20 pointer-events-none"
                        >
                          <AnimatePresence initial={false} mode="popLayout">
                            <motion.div
                              key={cert.id}
                              initial={{ rotateY: 0, opacity: 1, zIndex: 20 }}
                              animate={{ rotateY: 0, opacity: 1, zIndex: 20 }}
                              exit={{
                                rotateY: -78,
                                opacity: 0,
                                zIndex: 30,
                                transition: {
                                  rotateY: {
                                    duration: 0.45,
                                    ease: [0.32, 0.72, 0, 1],
                                  },
                                  opacity: {
                                    duration: 0.36,
                                    delay: 0.08,
                                    ease: 'easeOut',
                                  },
                                },
                              }}
                              style={{
                                transformOrigin: 'left center',
                                backfaceVisibility: 'hidden',
                              }}
                              className="absolute inset-0 flex items-stretch pointer-events-none"
                            >
                              {/* Rigid Paper Sheet Body */}
                              <div
                                style={{ backgroundColor: sheetBg }}
                                className={cn(
                                  'relative flex-1 min-w-0 h-full pl-8 sm:pl-9 pr-5 sm:pr-6 py-5 sm:py-6 flex flex-col justify-between overflow-hidden pointer-events-auto',
                                  'rounded-l-[22px] rounded-br-[22px]',
                                  activeIndex === 0
                                    ? 'rounded-tr-none'
                                    : 'rounded-tr-[22px]',
                                  isBlueSheet
                                    ? 'shadow-[6px_14px_28px_-12px_rgba(15,23,42,0.34)]'
                                    : 'shadow-[6px_14px_28px_-12px_rgba(15,23,42,0.18)]'
                                )}
                              >
                                {/* Deck Category Header + Counter */}
                                <div className="flex items-center justify-between gap-2 mb-3">
                                  <span
                                    className={cn(
                                      'text-[11px] font-bold tracking-wide uppercase',
                                      isBlueSheet
                                        ? 'text-white/75'
                                        : 'text-[#1351AA]/80'
                                    )}
                                  >
                                    {deck.label}
                                  </span>
                                  <span
                                    className={cn(
                                      'text-[11px] font-bold px-2 py-0.5 rounded-full',
                                      isBlueSheet
                                        ? 'bg-white/14 text-white'
                                        : 'bg-[#1351AA]/10 text-[#1351AA]'
                                    )}
                                  >
                                    {activeIndex + 1} / {tabCount}
                                  </span>
                                </div>

                                <div className="flex flex-col flex-1 justify-between">
                                  <div>
                                    {/* Large Rounded Certificate Frame */}
                                    <button
                                      type="button"
                                      onClick={() => setSelectedCert(cert)}
                                      aria-label={`Preview sertifikat ${cert.title}`}
                                      className={cn(
                                        'group relative block w-full aspect-[16/10] rounded-[16px] overflow-hidden bg-white p-2 mb-4 cursor-pointer transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]',
                                        isBlueSheet
                                          ? 'border border-white/25 shadow-sm'
                                          : 'border border-[#0F172A]/10 shadow-2xs'
                                      )}
                                    >
                                      <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300 select-none"
                                        loading="lazy"
                                        decoding="async"
                                      />
                                      <div className="absolute inset-0 bg-[#0F172A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#1351AA] text-xs font-bold shadow-md">
                                          <Eye size={14} />
                                          Preview Certificate
                                        </span>
                                      </div>
                                    </button>

                                    {/* Bold Editorial Title + Issuer/Period */}
                                    <div className="mb-2">
                                      <h3
                                        onClick={() => setSelectedCert(cert)}
                                        className={cn(
                                          'text-base sm:text-lg font-extrabold tracking-tight leading-snug line-clamp-2 min-h-[2.75rem] sm:min-h-[3.1rem] cursor-pointer hover:underline underline-offset-4',
                                          isBlueSheet
                                            ? 'text-white'
                                            : 'text-[#1351AA]'
                                        )}
                                      >
                                        {cert.title}
                                      </h3>
                                      <p
                                        className={cn(
                                          'text-xs sm:text-[13px] font-bold mt-1 truncate',
                                          isBlueSheet
                                            ? 'text-white/80'
                                            : 'text-[#0F172A]/75'
                                        )}
                                      >
                                        ({cert.issuer} · {cert.period})
                                      </p>
                                    </div>

                                    {/* Clean Editorial Description */}
                                    <p
                                      className={cn(
                                        'text-xs sm:text-[13px] leading-relaxed line-clamp-3 min-h-[3.6rem] sm:min-h-[3.9rem]',
                                        isBlueSheet
                                          ? 'text-white/85'
                                          : 'text-[#0F172A]/75'
                                      )}
                                    >
                                      {cert.description}
                                    </p>
                                  </div>

                                  {/* Bottom Stepper & Preview CTA */}
                                  <div
                                    className={cn(
                                      'pt-3.5 border-t flex items-center justify-between gap-2',
                                      isBlueSheet
                                        ? 'border-white/15'
                                        : 'border-[#0F172A]/10'
                                    )}
                                  >
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => stepDeck(-1)}
                                        aria-label="Sertifikat sebelumnya"
                                        className={cn(
                                          'w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer',
                                          isBlueSheet
                                            ? 'bg-white/14 hover:bg-white/25 text-white'
                                            : 'bg-[#1351AA]/10 hover:bg-[#1351AA]/20 text-[#1351AA]'
                                        )}
                                      >
                                        <ChevronLeft size={14} />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => stepDeck(1)}
                                        aria-label="Sertifikat berikutnya"
                                        className={cn(
                                          'w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer',
                                          isBlueSheet
                                            ? 'bg-white/14 hover:bg-white/25 text-white'
                                            : 'bg-[#1351AA]/10 hover:bg-[#1351AA]/20 text-[#1351AA]'
                                        )}
                                      >
                                        <ChevronRight size={14} />
                                      </button>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => setSelectedCert(cert)}
                                      className={cn(
                                        'group/btn shrink-0 inline-flex items-center gap-1 text-xs font-bold transition-colors cursor-pointer',
                                        isBlueSheet
                                          ? 'text-white hover:text-[#FDE68A]'
                                          : 'text-[#1351AA] hover:text-[#0E3B7C]'
                                      )}
                                    >
                                      <span>Preview</span>
                                      <ArrowRight
                                        size={14}
                                        className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                                      />
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Fused Active Tab — Physically Turns With This Page! */}
                              <div className="relative w-9 sm:w-10 shrink-0 -ml-[2px] flex flex-col select-none pointer-events-none">
                                {deck.items.map((item, idx) => {
                                  const isThisTab = idx === activeIndex;
                                  return (
                                    <div
                                      key={item.id}
                                      className={cn(
                                        'relative flex-1 w-full flex items-center justify-center',
                                        idx > 0 && '-mt-2.5',
                                        isThisTab ? 'opacity-100' : 'opacity-0'
                                      )}
                                    >
                                      {isThisTab && (
                                        <>
                                          <svg
                                            viewBox="0 0 40 96"
                                            preserveAspectRatio="none"
                                            className="absolute inset-0 w-full h-full"
                                            aria-hidden="true"
                                          >
                                            <path
                                              d={
                                                idx === 0
                                                  ? 'M0,0 L28,0 Q40,0 40,10 L40,78 Q40,86 32,89 L0,96 Z'
                                                  : 'M0,0 L32,8 Q40,10 40,18 L40,78 Q40,86 32,89 L0,96 Z'
                                              }
                                              fill={sheetBg}
                                            />
                                          </svg>
                                          <span
                                            style={{ writingMode: 'vertical-rl' }}
                                            className={cn(
                                              'relative z-10 text-[10px] sm:text-[11px] font-extrabold tracking-wide whitespace-nowrap',
                                              isBlueSheet
                                                ? 'text-white'
                                                : 'text-[#0F172A]'
                                            )}
                                          >
                                            {item.tabLabel}
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Circuit cable dropping down from Education into timeline */}
            <div className="flex flex-col items-center justify-center my-6">
              <div className="w-[2px] h-10 bg-linear-to-b from-primary/30 to-primary" />
              <div className="flex items-center gap-1.5 px-3 py-1 bg-primary text-white text-[10px] font-bold tracking-wider uppercase rounded-full shadow-xs">
                <Layers size={12} />
                <span>Interconnected Pipeline</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 2. INTERCONNECTED EXPERIENCE PIPELINE ================= */}
        <div>
          {/* Header with Navigation Buttons */}
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <div className="inline-flex p-2.5 bg-[#1351AA]/10 text-[#1351AA] rounded-xl border border-[#1351AA]/20 shadow-xs mb-2">
                <Briefcase size={24} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Experience & Projects</h2>
              <p className="text-[#0F172A]/70 text-xs sm:text-sm mt-0.5">
                Automatically running pipeline — hover to pause, or drag / scroll to explore freely
              </p>
            </div>

            {/* Manual Navigation Controls (Left / Right Buttons) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollManual('left')}
                aria-label="Scroll left"
                className="p-2.5 sm:p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border border-[#0F172A]/20 bg-white text-[#0F172A] hover:bg-[#1351AA] hover:text-white shadow-xs transition-all duration-200 cursor-pointer active:scale-95"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollManual('right')}
                aria-label="Scroll right"
                className="p-2.5 sm:p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border border-[#0F172A]/20 bg-white text-[#0F172A] hover:bg-[#1351AA] hover:text-white shadow-xs transition-all duration-200 cursor-pointer active:scale-95"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Connected Pipeline Track with Edge Fade Gradients */}
          <div className="relative overflow-hidden w-full rounded-3xl py-2">
            {/* Shared SVG Defs for all circuit bridges (Zero CPU overhead, single GPU gradient) */}
            <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
              <defs>
                <linearGradient
                  id="experience-wire-pulse"
                  x1="0"
                  y1="12"
                  x2="48"
                  y2="12"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="var(--color-primary)" stopOpacity={1} />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>

            {/* Fade Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#E8E8E8] to-transparent pointer-events-none z-30" />
            <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#E8E8E8] to-transparent pointer-events-none z-30" />

            {/* Continuous Running & Fully Draggable Track */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={markUserInteraction}
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
                setActiveCardId(null);
              }}
              style={{ scrollBehavior: 'auto' }}
              className={cn(
                "relative w-full py-6 overflow-x-auto overflow-y-hidden scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
                isDragging ? "cursor-grabbing" : "cursor-grab"
              )}
            >
              {/* Linked Card Train with Interconnecting Circuit Cables */}
              <div className="flex items-center whitespace-normal px-4" style={{ width: 'max-content' }}>
                {loopExperiences.map((exp, index) => {
                  const uniqueKey = `${exp.id}-${index}`;
                  const isActive = activeCardId === uniqueKey;

                  return (
                    <div key={uniqueKey} className="flex items-center">
                      {/* Experience Card with Pinned How-It-Works Visual Style */}
                      <div
                        onMouseEnter={() => setActiveCardId(uniqueKey)}
                        className={cn(
                          "relative flex-shrink-0 w-[84vw] sm:w-[350px] md:w-[380px] flex flex-col group select-none transition-transform duration-300",
                          "rotate-0",
                          "hover:scale-[1.02]"
                        )}
                      >
                        {/* Left Cable Input Port */}
                        <div
                          className={cn(
                            "absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center z-20 shadow-xs transition-all duration-200 pointer-events-none",
                            isActive ? "border-primary ring-2 ring-primary/30 scale-110" : "border-primary/40"
                          )}
                        >
                          <div className={cn("w-1.5 h-1.5 rounded-full", isActive ? "bg-primary" : "bg-primary/50")} />
                        </div>

                        {/* Right Cable Output Port */}
                        <div
                          className={cn(
                            "absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center z-20 shadow-xs transition-all duration-200 pointer-events-none",
                            isActive ? "border-primary ring-2 ring-primary/30 scale-110" : "border-primary/40"
                          )}
                        >
                          <div className={cn("w-1.5 h-1.5 rounded-full", isActive ? "bg-primary" : "bg-primary/50")} />
                        </div>

                        {/* Outer White Card Frame with Pushpin */}
                        <div
                          className={cn(
                            "p-2.5 rounded-[26px] bg-white border shadow-md transition-all duration-300",
                            isActive
                              ? "border-[#1351AA]/50 shadow-xl shadow-[#1351AA]/10"
                              : "border-slate-200/90 hover:border-[#1351AA]/30"
                          )}
                        >
                          {/* Centered Pushpin */}
                          <Pin
                            className={cn(
                              "w-6 h-6 mx-auto mb-2 transition-colors duration-200",
                              isActive ? "text-[#F59E0B]" : "text-[#1351AA]"
                            )}
                          />

                          {/* Inner Container Card */}
                          <div className="bg-slate-50/90 rounded-[18px] p-4 sm:p-5 border border-slate-200/80 flex flex-col justify-between min-h-[260px]">
                            <div>
                              {/* Header: Milestone Number + Badges */}
                              <div className="flex items-center justify-between gap-2 mb-3">
                                <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#1351AA]">
                                  {String((index % experiences.length) + 1).padStart(2, '0')}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F172A]/75 px-2.5 py-0.5 bg-white rounded-full border border-slate-200 shadow-xs">
                                    <Calendar size={11} />
                                    {exp.period}
                                  </span>
                                  <span className="inline-block px-2.5 py-0.5 bg-[#1351AA]/10 text-[#1351AA] border border-[#1351AA]/20 rounded-full text-[11px] font-bold">
                                    {exp.category}
                                  </span>
                                </div>
                              </div>

                              {/* Title & Organization with Logo */}
                              <div className="flex items-start gap-3 mb-3">
                                {exp.id === 'hima' && (
                                  <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-slate-200 bg-white shadow-xs flex items-center justify-center p-1 overflow-hidden">
                                    <img
                                      src="/icons/himarpl.webp"
                                      alt="HIMA RPL UPI"
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-contain pointer-events-none"
                                    />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-0.5 leading-snug">
                                    {exp.role}
                                  </h3>
                                  <p className="text-xs font-semibold text-[#1351AA]">
                                    {exp.organization}
                                  </p>
                                </div>
                              </div>

                              {/* Bullet Points */}
                              <ul className="space-y-1.5 pt-2 border-t border-slate-200/60">
                                {exp.points.map((point, i) => (
                                  <li
                                    key={i}
                                    className="text-[#0F172A]/80 text-xs sm:text-[13px] leading-relaxed flex items-start gap-2"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Physical Circuit Cable Bridge with glowing pulse connecting this card to next card */}
                      <CircuitBridge />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Certificate Lightbox / Fullscreen Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedCert(null)}
                  className="fixed inset-0 bg-black/75 cursor-pointer"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  className="relative z-10 w-full max-w-4xl max-h-[94vh] flex flex-col rounded-3xl bg-white border border-slate-200 text-[#0F172A] shadow-2xl overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Header */}
                  <div className="shrink-0 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200 bg-white">
                    <div className="min-w-0 pr-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#1351AA]/10 text-[#1351AA] border border-[#1351AA]/20">
                          {selectedCert.category}
                        </span>
                        <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                          <Calendar size={13} />
                          {selectedCert.period}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold text-[#0F172A] truncate">
                        {selectedCert.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {selectedCert.verifyUrl && (
                        <a
                          href={selectedCert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#1351AA] hover:bg-[#0E3B7C] text-xs font-semibold text-white transition-colors"
                          title="Verifikasi kredensial resmi di Coursera"
                        >
                          <ExternalLink size={14} />
                          <span className="hidden sm:inline">Verify</span>
                        </a>
                      )}
                      <a
                        href={selectedCert.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                        title="Buka gambar sertifikat resolusi penuh di tab baru"
                      >
                        <ExternalLink size={14} />
                        <span className="hidden sm:inline">Buka Full</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedCert(null)}
                        aria-label="Tutup modal sertifikat"
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Modal Image Body (Full View, Non-Cropped Guaranteed) */}
                  <div className="flex-1 w-full min-h-0 overflow-y-auto bg-slate-900/95 p-3 sm:p-6 flex items-center justify-center">
                    <div className="relative max-w-full flex items-center justify-center">
                      <img
                        src={selectedCert.image}
                        alt={selectedCert.title}
                        loading="lazy"
                        decoding="async"
                        className="max-w-full max-h-[66vh] sm:max-h-[72vh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none mx-auto block"
                        style={{
                          maxHeight: 'min(72vh, 760px)',
                          maxWidth: '100%',
                          width: 'auto',
                          height: 'auto',
                        }}
                      />
                    </div>
                  </div>

                  {/* Modal Footer Info */}
                  <div className="shrink-0 px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                    <div>
                      <p className="font-bold text-[#1351AA]">{selectedCert.issuer}</p>
                      {selectedCert.credentialId && (
                        <p className="text-slate-500 text-xs mt-0.5">
                          Nomor Sertifikat: {selectedCert.credentialId}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium shadow-2xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
