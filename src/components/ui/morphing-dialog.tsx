"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Check,
  RotateCcw,
  FolderOpen,
  ArrowUpRight,
  ArrowLeft,
  SlidersHorizontal,
  Globe,
  Database,
  Cpu,
  Layers,
  Terminal,
  ShieldCheck,
  HardDrive,
  FlaskConical,
  CreditCard,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export type FolderId = "web-fullstack" | "data-systems" | "desktop-oop";

type TechBadge = {
  name: string;
  icon: string;
  bg: string;
};

type AvatarBadge = {
  name: string;
  src: string;
  bg?: string;
};

type FolderPreviewCard = {
  title: string;
  image?: string;
  icon?: string;
  bg?: string;
};

type ProjectFolder = {
  id: FolderId;
  name: string;
  subtitle: string;
  accentColor: string;
  backFill: string;
  frontFrom: string;
  frontTo: string;
  borderColor: string;
  // 3D Clay Folder palette
  clayBackTop: string;
  clayBackBottom: string;
  clayFrontTop: string;
  clayFrontMid: string;
  clayFrontBottom: string;
  clayRimBottom: string;
  clayTextColor: string;
  clayMutedColor: string;
  clayPillClass: string;
  clayWatermarkColor: string;
  avatars: AvatarBadge[];
  previews: FolderPreviewCard[];
  extraCount?: number;
};

export type ProjectItem = {
  id: string;
  title: string;
  tag: string;
  folderId: FolderId;
  status: "Active" | "Completed";
  year: string;
  updatedLabel: string;
  stackGroup: "Python" | "Laravel" | "Java" | "React";
  image: string;
  description: string;
  technologies: string[];
  techBadges: TechBadge[];
  avatars: AvatarBadge[];
  features: string[];
  screenshots?: {
    title: string;
    badge: string;
    image: string;
  }[];
  githubUrl?: string;
  demoUrl?: string;
};

const FOLDERS: ProjectFolder[] = [
  {
    id: "web-fullstack",
    name: "Web & Full-Stack",
    subtitle: "Modern full-stack web applications & responsive interfaces",
    accentColor: "#1351AA",
    backFill: "#BDD6FB",
    frontFrom: "#F0F6FF",
    frontTo: "#FFFFFF",
    borderColor: "rgba(19, 81, 170, 0.14)",
    // Vibrant Azure Blue 3D Folder (pops cleanly against #1351AA)
    clayBackTop: "#38BDF8",
    clayBackBottom: "#0284C7",
    clayFrontTop: "#60C5FF",
    clayFrontMid: "#268BFF",
    clayFrontBottom: "#1769E0",
    clayRimBottom: "#0B3D91",
    clayTextColor: "#FFFFFF",
    clayMutedColor: "rgba(255, 255, 255, 0.82)",
    clayPillClass:
      "bg-white/20 text-white border-white/30 group-hover:bg-white/30",
    clayWatermarkColor: "rgba(255, 255, 255, 0.22)",
    avatars: [
      { name: "Adzril Ilham", src: "/fotoAdzril.webp" },
      { name: "Laravel & React", src: "/icons/react.svg", bg: "#0F172A" },
    ],
    previews: [
      { title: "CleanWash Mitra", image: "/cleanwash2.webp" },
      { title: "CleanWash", image: "/cleanwash.webp" },
      { title: "ToDoo: Task App", image: "/todoo.webp" },
    ],
  },
  {
    id: "data-systems",
    name: "Data & Systems",
    subtitle: "Data-driven information systems & scalable backend architecture",
    accentColor: "#0F766E",
    backFill: "#99F6E4",
    frontFrom: "#F0FDFA",
    frontTo: "#FFFFFF",
    borderColor: "rgba(15, 118, 110, 0.16)",
    // Fresh Mint Teal 3D Folder (harmonious contrast with royal blue)
    clayBackTop: "#2DD4BF",
    clayBackBottom: "#0D9488",
    clayFrontTop: "#3EE6C9",
    clayFrontMid: "#14C4AA",
    clayFrontBottom: "#0A9985",
    clayRimBottom: "#065F54",
    clayTextColor: "#FFFFFF",
    clayMutedColor: "rgba(255, 255, 255, 0.85)",
    clayPillClass:
      "bg-white/20 text-white border-white/30 group-hover:bg-white/30",
    clayWatermarkColor: "rgba(255, 255, 255, 0.22)",
    avatars: [
      { name: "Adzril Ilham", src: "/fotoAdzril.webp" },
      { name: "UPI Academic", src: "/icons/upi.png", bg: "#FFFFFF" },
    ],
    previews: [
      { title: "Admin Analytics", image: "/LP2.webp" },
      { title: "LaporJurnal", image: "/LP1.webp" },
      { title: "Validator Queue", image: "/LP4.webp" },
    ],
  },
  {
    id: "desktop-oop",
    name: "Desktop & OOP",
    subtitle: "Object-oriented desktop software & clean architecture patterns",
    accentColor: "#B45309",
    backFill: "#FDE68A",
    frontFrom: "#FFFBEB",
    frontTo: "#FFFFFF",
    borderColor: "rgba(180, 83, 9, 0.16)",
    // Warm Honey Amber 3D Folder (echoes portfolio's #F59E0B accent, crisp white text)
    clayBackTop: "#FBBF24",
    clayBackBottom: "#D97706",
    clayFrontTop: "#FCD34D",
    clayFrontMid: "#F59E0B",
    clayFrontBottom: "#D97706",
    clayRimBottom: "#92400E",
    clayTextColor: "#FFFFFF",
    clayMutedColor: "rgba(255, 255, 255, 0.88)",
    clayPillClass:
      "bg-white/20 text-white border-white/30 group-hover:bg-white/30",
    clayWatermarkColor: "rgba(255, 255, 255, 0.24)",
    avatars: [
      { name: "Adzril Ilham", src: "/fotoAdzril.webp" },
      { name: "Java OOP", src: "/icons/java.svg", bg: "#FFFFFF" },
      { name: "UPI Academic", src: "/icons/upi.png", bg: "#FFFFFF" },
    ],
    previews: [
      { title: "Java OOP", icon: "/icons/java.svg", bg: "#FFF7ED" },
      { title: "Smart Parking System", image: "/parking.webp" },
      { title: "NetBeans GUI", icon: "/icons/netbeans.svg", bg: "#EFF6FF" },
    ],
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "laporjurnal",
    title: "LaporJurnal",
    tag: "Python & Streamlit",
    folderId: "data-systems",
    status: "Active",
    year: "2025",
    updatedLabel: "2025",
    stackGroup: "Python",
    image: "/LP1.webp",
    description:
      "Platform sistem informasi berbasis Python untuk mengidentifikasi, melaporkan, serta menelaah indikasi praktik jurnal ilmiah predator dan jurnal kloning (hijacked journal) melalui Web GUI Modern dan Interactive CLI.",
    technologies: [
      "Python 3.12",
      "Streamlit",
      "Interactive CLI",
      "SOA Architecture",
      "PBKDF2-HMAC-SHA256",
      "Atomic CSV Storage",
      "Unit Testing",
    ],
    techBadges: [
      { name: "Python", icon: "/icons/python.svg", bg: "#0F172A" },
      { name: "Streamlit", icon: "/icons/streamlit.svg", bg: "#FFFFFF" },
      { name: "GitHub", icon: "/icons/github.svg", bg: "#FFFFFF" },
    ],
    avatars: [
      { name: "Adzril Ilham", src: "/fotoAdzril.webp" },
      { name: "UPI", src: "/icons/upi.png", bg: "#FFFFFF" },
    ],
    features: [
      "Dual Interface Terpadu: Web GUI Modern (Streamlit) responsif dengan Dark/Light Mode dan Interactive CLI berbasis shell cepat.",
      "Multi-Role Ecosystem: Akses komprehensif bagi Publik/Tamu, Pengguna (User), Validator/Kurator Akademik, dan Administrator.",
      "Pencarian Cerdas & Verifikasi: Normalisasi URL otomatis (protokol, domain, trailing slash) dan pencarian instan nama jurnal.",
      "Service-Oriented Architecture (SOA): JournalService terpusat sebagai single source of truth antara GUI dan CLI.",
      "Data Concurrency & Resilience: Atomic write (tempfile + os.replace) dan cross-process file locking (fcntl) guna mencegah kerusakan data.",
      "Keamanan Kredensial Standar Industri: PBKDF2-HMAC-SHA256 (100.000 iterasi) dengan random salt 16-byte dan auto-upgrade hash.",
    ],
    screenshots: [
      {
        title: "Dasbor Administrator: Ringkasan Analitik & Metrik Sistem",
        badge: "Admin",
        image: "/LP2.webp",
      },
      {
        title: "Dasbor Administrator: Manajemen Seluruh Berkas Laporan Jurnal",
        badge: "Admin",
        image: "/LP3.webp",
      },
      {
        title: "Dasbor Validator: Antrean Klaim Berkas Laporan Jurnal Masuk",
        badge: "Validator",
        image: "/LP4.webp",
      },
      {
        title: "Dasbor Validator: Antarmuka Evaluasi & Kurasi Integritas Ilmiah",
        badge: "Validator",
        image: "/LP5.webp",
      },
      {
        title: "Dasbor Pengguna: Pelacakan Status Riwayat Laporan Saya",
        badge: "User",
        image: "/LP6.webp",
      },
      {
        title: "Dasbor Pengguna: Formulir Pengajuan Laporan Jurnal (Opsi Anonim)",
        badge: "User",
        image: "/LP7.webp",
      },
    ],
    githubUrl: "https://github.com/AdzrilIlham/LaporJurnal",
    demoUrl: "#",
  },
  {
    id: "cleanwash",
    title: "CleanWash",
    tag: "Laravel & Tailwind",
    folderId: "web-fullstack",
    status: "Active",
    year: "2025",
    updatedLabel: "2025",
    stackGroup: "Laravel",
    image: "/cleanwash.webp",
    description:
      "Platform On-Demand Laundry Marketplace yang menghubungkan pelanggan dengan mitra jasa laundry lokal terpercaya secara real-time.",
    technologies: [
      "Laravel 11",
      "Tailwind CSS",
      "MySQL",
      "Midtrans Payment",
      "RESTful API",
    ],
    techBadges: [
      { name: "Laravel", icon: "/icons/laravel.svg", bg: "#FFFFFF" },
      { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg", bg: "#0F172A" },
      { name: "MySQL", icon: "/icons/mysql.svg", bg: "#FFFFFF" },
    ],
    avatars: [
      { name: "Adzril Ilham", src: "/fotoAdzril.webp" },
      { name: "UPI", src: "/icons/upi.png", bg: "#FFFFFF" },
    ],
    features: [
      "Pemesanan penjemputan & pengantaran pakaian on-demand secara real-time.",
      "Sistem penimbangan digital terintegrasi dan kalkulasi harga otomatis.",
      "Pembayaran digital multi-channel yang aman dan transparan.",
      "Dashboard terpisah untuk pelanggan, mitra laundry, dan administrator.",
    ],
    screenshots: [
      {
        title: "Tampilan Dashboard Mitra Laundry",
        badge: "Mitra",
        image: "/cleanwash2.webp",
      },
      {
        title: "Tampilan Dashboard Admin Sistem",
        badge: "Admin",
        image: "/cleanwash3.webp",
      },
    ],
    githubUrl: "https://github.com/AdzrilIlham",
    demoUrl: "#",
  },
  {
    id: "smartparking",
    title: "Smart Parking System",
    tag: "OOP Desktop App",
    folderId: "desktop-oop",
    status: "Completed",
    year: "2024",
    updatedLabel: "2024",
    stackGroup: "Java",
    image: "/parking.webp",
    description:
      "Interactive desktop parking management system utilizing core Object-Oriented Programming (OOP) principles for automated vehicle management.",
    technologies: ["Java", "OOP Architecture", "Swing GUI", "Design Patterns"],
    techBadges: [
      { name: "Java", icon: "/icons/java.svg", bg: "#FFFFFF" },
      { name: "NetBeans", icon: "/icons/netbeans.svg", bg: "#FFFFFF" },
      { name: "GitHub", icon: "/icons/github.svg", bg: "#FFFFFF" },
    ],
    avatars: [
      { name: "Adzril Ilham", src: "/fotoAdzril.webp" },
      { name: "UPI", src: "/icons/upi.png", bg: "#FFFFFF" },
    ],
    features: [
      "Simulasi pelacakan kapasitas slot parkir dinamis dan visualisasi layout.",
      "Kalkulasi tarif otomatis berbasis durasi menginap dan jenis kendaraan.",
      "Implementasi prinsip OOP murni: Encapsulation, Inheritance, dan Polymorphism.",
      "Pelaporan statistik okupansi harian dan manajemen tiket digital.",
    ],
    githubUrl: "https://github.com/AdzrilIlham",
    demoUrl: "#",
  },
  {
    id: "todoo",
    title: "ToDoo: Task App",
    tag: "Web App",
    folderId: "web-fullstack",
    status: "Active",
    year: "2025",
    updatedLabel: "2025",
    stackGroup: "React",
    image: "/todoo.webp",
    description:
      "Aplikasi manajemen tugas produktivitas harian yang terstruktur, cepat, dan efisien dengan antarmuka minimalis dan state terorganisir.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Local Storage",
      "Framer Motion",
    ],
    techBadges: [
      { name: "React", icon: "/icons/react.svg", bg: "#0F172A" },
      { name: "TypeScript", icon: "/icons/typescript.svg", bg: "#1351AA" },
      { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg", bg: "#1E293B" },
    ],
    avatars: [{ name: "Adzril Ilham", src: "/fotoAdzril.webp" }],
    features: [
      "Manajemen tugas berbasis prioritas, kategori proyek, dan tenggat waktu.",
      "Filter cerdas dan pencarian instan tanpa lag.",
      "Penyimpanan lokal persisten untuk menjamin privasi data pengguna.",
      "Desain adaptif mobile-first yang sangat responsif dan ringan.",
    ],
    githubUrl: "https://github.com/AdzrilIlham",
    demoUrl: "#",
  },
];

const STATUS_OPTIONS = ["All", "Active", "Completed"] as const;
const TECH_OPTIONS = ["Any", "Python", "Laravel", "Java", "React"] as const;
const YEAR_OPTIONS = ["Any", "2025", "2024"] as const;

const DECK_THEMES: Record<
  string,
  { bg: string; text: string; pillBg: string; pillText: string }
> = {
  laporjurnal: {
    bg: "linear-gradient(155deg, #3B82F6 0%, #1351AA 100%)",
    text: "#FFFFFF",
    pillBg: "rgba(255, 255, 255, 0.22)",
    pillText: "#FFFFFF",
  },
  cleanwash: {
    bg: "linear-gradient(155deg, #BAE6FD 0%, #38BDF8 100%)",
    text: "#0C4A6E",
    pillBg: "rgba(255, 255, 255, 0.78)",
    pillText: "#0C4A6E",
  },
  smartparking: {
    bg: "linear-gradient(155deg, #FDE68A 0%, #F59E0B 100%)",
    text: "#1E1B18",
    pillBg: "rgba(255, 255, 255, 0.75)",
    pillText: "#78350F",
  },
  todoo: {
    bg: "linear-gradient(155deg, #99F6E4 0%, #14B8A6 100%)",
    text: "#042F2E",
    pillBg: "rgba(255, 255, 255, 0.78)",
    pillText: "#0F766E",
  },
};

type FilterDropdownProps<T extends string> = {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (val: T) => void;
};

function FilterDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: FilterDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isFiltered = value !== options[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-[13px] border transition-colors duration-200 cursor-pointer whitespace-nowrap select-none ${
          isFiltered
            ? "bg-white text-[#0F172A] border-white shadow-md"
            : "bg-white/12 hover:bg-white/20 text-[#E8E8E8] border-white/25"
        }`}
      >
        <span className={isFiltered ? "text-[#0F172A]/60" : "text-[#E8E8E8]/75"}>
          {label}:
        </span>
        <span className="font-semibold">{value}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          } ${isFiltered ? "text-[#1351AA]" : "text-[#E8E8E8]/80"}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute left-0 sm:left-auto sm:right-0 mt-2 min-w-[148px] z-30 rounded-2xl bg-white border border-slate-200 shadow-2xl p-1.5 text-left"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#1351AA]/10 text-[#1351AA] font-semibold"
                        : "text-[#0F172A]/80 hover:bg-slate-100 hover:text-[#0F172A]"
                    }`}
                  >
                    <span>{opt}</span>
                    {selected && <Check size={14} className="text-[#1351AA]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const emptySubscribe = () => () => {};

export function MorphingDialog() {
  const [activeItem, setActiveItem] = useState<ProjectItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openFolderModal, setOpenFolderModal] = useState<ProjectFolder | null>(
    null
  );
  const [returnFolder, setReturnFolder] = useState<ProjectFolder | null>(null);
  const [activeFolder, setActiveFolder] = useState<FolderId | null>(null);
  const [statusFilter, setStatusFilter] =
    useState<(typeof STATUS_OPTIONS)[number]>("All");
  const [techFilter, setTechFilter] =
    useState<(typeof TECH_OPTIONS)[number]>("Any");
  const [yearFilter, setYearFilter] =
    useState<(typeof YEAR_OPTIONS)[number]>("Any");
  const [focusedDeckIdx, setFocusedDeckIdx] = useState(1);

  const triggerRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const folderModalRef = useRef<HTMLDivElement | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const folderCounts = useMemo(() => {
    const counts: Record<FolderId, number> = {
      "web-fullstack": 0,
      "data-systems": 0,
      "desktop-oop": 0,
    };
    for (const p of PROJECTS) {
      counts[p.folderId] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (activeFolder && project.folderId !== activeFolder) return false;
      if (statusFilter !== "All" && project.status !== statusFilter) return false;
      if (techFilter !== "Any" && project.stackGroup !== techFilter) return false;
      if (yearFilter !== "Any" && project.year !== yearFilter) return false;
      return true;
    });
  }, [activeFolder, statusFilter, techFilter, yearFilter]);

  const hasActiveFilters =
    activeFolder !== null ||
    statusFilter !== "All" ||
    techFilter !== "Any" ||
    yearFilter !== "Any";

  const resetFilters = () => {
    setActiveFolder(null);
    setStatusFilter("All");
    setTechFilter("Any");
    setYearFilter("Any");
  };

  const handleOpen = (
    item: ProjectItem,
    e: React.SyntheticEvent,
    fromFolder?: ProjectFolder
  ) => {
    triggerRef.current = e.currentTarget as HTMLElement;
    if (fromFolder) {
      setReturnFolder(fromFolder);
      setOpenFolderModal(null);
    } else {
      setReturnFolder(null);
    }
    setActiveItem(item);
  };

  const handleClose = () => {
    setLightboxIndex(null);
    setActiveItem(null);
    setReturnFolder(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  };

  const activeItemGallery = useMemo(() => {
    if (!activeItem) return [];
    const list = [
      {
        title: `${activeItem.title} — Main Preview`,
        badge: activeItem.tag,
        image: activeItem.image,
      },
    ];
    if (activeItem.screenshots) {
      for (const s of activeItem.screenshots) {
        list.push(s);
      }
    }
    return list;
  }, [activeItem]);

  const openLightboxBySrc = (imageSrc: string) => {
    const idx = activeItemGallery.findIndex((item) => item.image === imageSrc);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const handleBackToFolder = () => {
    const folderToRestore = returnFolder;
    setActiveItem(null);
    setReturnFolder(null);
    if (folderToRestore) {
      setOpenFolderModal(folderToRestore);
    }
  };

  const handleOpenFolder = (
    folder: ProjectFolder,
    e: React.SyntheticEvent
  ) => {
    triggerRef.current = e.currentTarget as HTMLElement;
    setOpenFolderModal(folder);
  };

  const handleCloseFolder = () => {
    setOpenFolderModal(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  };

  const folderModalProjects = useMemo(() => {
    if (!openFolderModal) return [];
    return PROJECTS.filter((p) => p.folderId === openFolderModal.id);
  }, [openFolderModal]);

  const safeCenterIdx =
    filteredProjects.length === 0
      ? 0
      : Math.min(focusedDeckIdx, filteredProjects.length - 1);

  const activePreviewProject = filteredProjects[safeCenterIdx] ?? null;

  const shiftDeckCenter = (delta: number) => {
    if (filteredProjects.length <= 1) return;
    setFocusedDeckIdx((prev) => {
      const clamped = Math.min(prev, filteredProjects.length - 1);
      return (clamped + delta + filteredProjects.length) % filteredProjects.length;
    });
  };

  // Body scroll lock, ESC key, and focus trap for both modals
  useEffect(() => {
    const isAnyModalOpen = Boolean(activeItem || openFolderModal);
    if (!isAnyModalOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const activeContainer = activeItem ? modalRef.current : folderModalRef.current;

    const timer = setTimeout(() => {
      const closeBtn = activeContainer?.querySelector<HTMLButtonElement>(
        'button[aria-label="Close modal"], button[aria-label="Close folder modal"]'
      );
      closeBtn?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else if (activeItem) {
          handleClose();
        } else if (openFolderModal) {
          handleCloseFolder();
        }
        return;
      }

      if (lightboxIndex !== null && activeItemGallery.length > 1) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev + 1) % activeItemGallery.length
          );
          return;
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setLightboxIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + activeItemGallery.length) % activeItemGallery.length
          );
          return;
        }
      }

      const container = activeItem ? modalRef.current : folderModalRef.current;
      if (e.key === "Tab" && container) {
        const focusable = container.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem, openFolderModal, lightboxIndex, activeItemGallery.length]);

  return (
    <div className="w-full space-y-6 sm:space-y-7">
      {/* Top Header Bar — Matches "My Workflows" + Pill Filters */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#E8E8E8]">
            Featured Projects
          </h2>
        </div>

        {/* Filter Pills Row */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <FilterDropdown
            label="Status"
            value={statusFilter}
            options={STATUS_OPTIONS}
            onChange={setStatusFilter}
          />
          <FilterDropdown
            label="Tech"
            value={techFilter}
            options={TECH_OPTIONS}
            onChange={setTechFilter}
          />
          <FilterDropdown
            label="Date"
            value={yearFilter}
            options={YEAR_OPTIONS}
            onChange={setYearFilter}
          />
        </div>
      </motion.div>

      {/* Folders Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h3 className="text-base sm:text-lg font-semibold text-[#E8E8E8] tracking-tight">
              Folders
            </h3>
            <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full text-xs font-semibold bg-white/15 text-[#E8E8E8] border border-white/15">
              {FOLDERS.length}
            </span>
          </div>

          {activeFolder && (
            <button
              type="button"
              onClick={() => setActiveFolder(null)}
              className="text-xs font-medium text-[#E8E8E8]/80 hover:text-white underline underline-offset-4 cursor-pointer transition-colors"
            >
              Show all folders
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-5 pt-6">
          {FOLDERS.map((folder) => {
            const count = folderCounts[folder.id];
            const isSelected =
              activeFolder === folder.id || openFolderModal?.id === folder.id;
            const backGradId = `folder-back-grad-${folder.id}`;
            const frontGradId = `folder-front-grad-${folder.id}`;
            const rimGradId = `folder-rim-grad-${folder.id}`;
            const frontClipId = `folder-front-clip-${folder.id}`;
            const FolderWatermark =
              folder.id === "web-fullstack"
                ? Globe
                : folder.id === "data-systems"
                  ? Database
                  : Cpu;

            return (
              <div
                key={folder.id}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-expanded={openFolderModal?.id === folder.id}
                aria-label={`Open folder ${folder.name}`}
                onClick={(e) => handleOpenFolder(folder, e)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenFolder(folder, e);
                  }
                }}
                style={{
                  opacity: activeFolder && activeFolder !== folder.id ? 0.72 : 1,
                }}
                className={`group relative min-h-[148px] sm:min-h-[156px] cursor-pointer select-none focus-visible:outline-none rounded-[24px] overflow-visible transition-opacity duration-200 ${
                  isSelected
                    ? "ring-2 ring-white ring-offset-2 ring-offset-[#1351AA]"
                    : ""
                }`}
              >
                {/* Pure-CSS GPU Inner Wrapper (0 JS frames, 0 Safari SVG drop-shadow flicker) */}
                <div
                  className={`relative w-full h-full min-h-[148px] sm:min-h-[156px] overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-active:scale-[0.985] ${
                    isSelected ? "-translate-y-1" : ""
                  }`}
                >
                  {/* Soft Lightweight Ground Shadow (GPU box-shadow instead of heavy CPU SVG filter:drop-shadow) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-0 h-10 rounded-b-[24px] shadow-[0_18px_32px_rgba(6,22,56,0.38)]"
                  />

                  {/* LAYER 1 (Back): 3D Embossed Folder Back Plate + Signature Peeking White Paper */}
                  <svg
                    viewBox="0 0 360 200"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 z-0 w-full h-full pointer-events-none"
                  >
                    <defs>
                      <linearGradient
                        id={backGradId}
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor={folder.clayBackTop} />
                        <stop offset="100%" stopColor={folder.clayBackBottom} />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 24 4 L 106 4 C 124 4 134 26 154 26 L 338 26 C 350 26 360 36 360 48 L 360 178 C 360 190 350 200 338 200 L 22 200 C 10 200 0 190 0 178 L 0 28 C 0 14 10 4 24 4 Z"
                      fill={`url(#${backGradId})`}
                    />
                    <path
                      d="M 24 6 L 105 6 C 122 6 132 27 152 27 L 338 27"
                      fill="none"
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Crisp White Paper Sheet Peeking Out on the Left */}
                    <rect
                      x="22"
                      y="35"
                      width="118"
                      height="46"
                      rx="11"
                      fill="#FFFFFF"
                    />
                    <rect
                      x="22"
                      y="35"
                      width="118"
                      height="46"
                      rx="11"
                      fill="none"
                      stroke="rgba(15,23,42,0.08)"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* LAYER 2 (Middle - Sandwiched inside folder): Pure-CSS Fanned Project Cards on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-1 z-10 h-[104px] flex items-end justify-center overflow-visible"
                  >
                    {folder.previews.map((preview, pIdx) => {
                      const fanClass =
                        pIdx === 0
                          ? isSelected
                            ? "z-[1] -translate-x-20 sm:-translate-x-24 -translate-y-8 -rotate-[16deg] scale-100 opacity-100"
                            : "z-[1] -translate-x-2 translate-y-5 -rotate-3 scale-85 opacity-0 group-hover:-translate-x-20 sm:group-hover:-translate-x-24 group-hover:-translate-y-8 group-hover:-rotate-[16deg] group-hover:scale-100 group-hover:opacity-100"
                          : pIdx === 1
                            ? isSelected
                              ? "z-[3] translate-x-0 -translate-y-12 rotate-0 scale-105 opacity-100"
                              : "z-[3] translate-y-5 scale-85 opacity-0 group-hover:-translate-y-12 group-hover:scale-105 group-hover:opacity-100"
                            : isSelected
                              ? "z-[2] translate-x-20 sm:translate-x-24 -translate-y-8 rotate-[16deg] scale-100 opacity-100"
                              : "z-[2] translate-x-2 translate-y-5 rotate-3 scale-85 opacity-0 group-hover:translate-x-20 sm:group-hover:translate-x-24 group-hover:-translate-y-8 group-hover:rotate-[16deg] group-hover:scale-100 group-hover:opacity-100";

                      return (
                        <div
                          key={pIdx}
                          style={{
                            transitionDelay: `${pIdx * 65}ms`,
                          }}
                          className={`absolute bottom-1 w-[112px] sm:w-[128px] h-[78px] sm:h-[88px] rounded-[14px] bg-white p-1.5 shadow-[0_14px_26px_-6px_rgba(7,26,64,0.34)] border border-[#1351AA]/15 overflow-hidden transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${fanClass}`}
                        >
                          {preview.image ? (
                            <img
                              src={preview.image}
                              alt={preview.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-top rounded-[9px]"
                            />
                          ) : (
                            <div
                              style={{ backgroundColor: preview.bg || "#EFF6FF" }}
                              className="w-full h-full rounded-[9px] flex flex-col items-center justify-center gap-1 p-1.5"
                            >
                              {preview.icon && (
                                <img
                                  src={preview.icon}
                                  alt={preview.title}
                                  className="w-6 h-6 object-contain"
                                />
                              )}
                              <span className="text-[9px] font-bold text-[#0F172A]/70 truncate max-w-full">
                                {preview.title}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* LAYER 3 (Front): 3D Pillowy Front Pocket — Smooth Slow Flap Open */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 z-20 w-full h-full pointer-events-none origin-bottom transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1 group-hover:scale-y-[0.96] ${
                      isSelected ? "translate-y-1 scale-y-[0.96]" : ""
                    }`}
                  >
                    <svg
                      viewBox="0 0 360 200"
                      preserveAspectRatio="none"
                      className="w-full h-full"
                    >
                      <defs>
                        <linearGradient
                          id={frontGradId}
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor={folder.clayFrontTop} />
                          <stop offset="48%" stopColor={folder.clayFrontMid} />
                          <stop offset="100%" stopColor={folder.clayFrontBottom} />
                        </linearGradient>
                        <linearGradient
                          id={rimGradId}
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                          <stop offset="72%" stopColor="rgba(0,0,0,0)" />
                          <stop
                            offset="100%"
                            stopColor={folder.clayRimBottom}
                            stopOpacity="0.6"
                          />
                        </linearGradient>
                        <clipPath id={frontClipId}>
                          <path d="M 20 50 L 86 50 C 108 50 120 28 144 28 L 338 28 C 350 28 360 38 360 50 L 360 178 C 360 190 350 200 338 200 L 22 200 C 10 200 0 190 0 178 L 0 70 C 0 58 9 50 20 50 Z" />
                        </clipPath>
                      </defs>

                      <g clipPath={`url(#${frontClipId})`}>
                        <rect
                          x="0"
                          y="26"
                          width="360"
                          height="174"
                          fill={`url(#${frontGradId})`}
                        />
                        <rect
                          x="0"
                          y="26"
                          width="360"
                          height="174"
                          fill={`url(#${rimGradId})`}
                        />
                        <path
                          d="M 20 52 L 86 52 C 108 52 120 30 144 30 L 338 30 C 349 30 358 39 358 50"
                          fill="none"
                          stroke="rgba(255,255,255,0.52)"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 2 70 L 2 178"
                          fill="none"
                          stroke="rgba(255,255,255,0.22)"
                          strokeWidth="3"
                        />
                      </g>
                    </svg>
                  </div>

                  {/* LAYER 3 (Front Foreground Content + Watermark) */}
                  <div
                    className={`relative z-30 flex flex-col justify-between h-full min-h-[148px] sm:min-h-[156px] px-5 sm:px-6 pt-9 pb-4 overflow-hidden rounded-[24px] transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1 ${
                      isSelected ? "translate-y-1" : ""
                    }`}
                  >
                    <FolderWatermark
                      size={54}
                      strokeWidth={1.6}
                      style={{ color: folder.clayWatermarkColor }}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 bottom-9 transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Top-Right Pill Menu / Close Button */}
                    <div className="flex items-center justify-end">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-6 rounded-full border transition-colors duration-200 ${
                          isSelected
                            ? "bg-white text-[#1351AA] border-white shadow-xs"
                            : folder.clayPillClass
                        }`}
                      >
                        {isSelected ? (
                          <X size={13} strokeWidth={2.5} />
                        ) : (
                          <MoreVertical size={13} />
                        )}
                      </span>
                    </div>

                    {/* Folder Title */}
                    <div className="relative z-10 my-2 pr-12">
                      <h4
                        style={{ color: folder.clayTextColor }}
                        className="text-[16px] sm:text-[17px] font-bold tracking-tight truncate"
                      >
                        {folder.name}
                      </h4>
                    </div>

                    {/* Bottom Row: Avatar Stack + Item Count */}
                    <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center -space-x-2">
                        {folder.avatars.map((av, idx) => (
                          <div
                            key={idx}
                            style={{ backgroundColor: av.bg || "#E2E8F0" }}
                            className="w-7 h-7 rounded-full ring-2 ring-white/90 overflow-hidden flex items-center justify-center shadow-xs shrink-0"
                          >
                            <img
                              src={av.src}
                              alt={av.name}
                              loading="lazy"
                              decoding="async"
                              className={
                                av.src.endsWith(".svg") ||
                                av.src.endsWith(".png")
                                  ? "w-4 h-4 object-contain"
                                  : "w-full h-full object-cover"
                              }
                            />
                          </div>
                        ))}
                      </div>

                      <span
                        style={{ color: folder.clayMutedColor }}
                        className="text-xs sm:text-[13px] font-semibold"
                      >
                        {count} {count === 1 ? "item" : "items"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Projects Section — Cascading Pyramid Collection Showcase (Drops Style) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h3 className="text-base sm:text-lg font-semibold text-[#E8E8E8] tracking-tight">
              Projects
            </h3>
            <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full text-xs font-semibold bg-white/15 text-[#E8E8E8] border border-white/15">
              {filteredProjects.length}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/12 hover:bg-white/20 text-[#E8E8E8] border border-white/20 transition-colors cursor-pointer"
            >
              <RotateCcw size={12} />
              Reset filters
            </button>
          )}
        </div>

        {/* White Editorial Showcase Canvas matching Reference Image 1 */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-[28px] bg-white/10 border border-white/20 p-10 text-center backdrop-blur-sm">
            <p className="text-[#E8E8E8] font-medium">
              No projects match the selected filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white text-[#1351AA] hover:bg-[#E8E8E8] transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              Show All Projects
            </button>
          </div>
        ) : (
          <div
            style={{ contain: "layout style" }}
            className="relative rounded-[28px] sm:rounded-[34px] bg-[#FAFAFC] border border-white/80 shadow-[0_20px_48px_-14px_rgba(7,26,64,0.36)] overflow-hidden"
          >
            {/* Top Centered Header Block (Compact Editorial Composition) */}
            <div className="relative z-20 pt-5 sm:pt-6 pb-1 sm:pb-1.5 px-5 sm:px-8 text-center">
              {/* Eyebrow Label */}
              <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#0F172A] mb-1.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#1351AA]/10 text-[#1351AA]">
                  <Layers size={14} strokeWidth={2.3} />
                </span>
                <span>Projects</span>
                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#1351AA]/10 text-[#1351AA]">
                  {filteredProjects.length}
                </span>
              </div>

              {/* Bold 2-Line Centered Headline */}
              <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight text-[#0F172A] leading-[1.1] max-w-2xl mx-auto">
                Selected works.
                <br />
                Built for real impact.
              </h3>

              {/* Two Centered Pill CTAs */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {activePreviewProject && (
                  <button
                    type="button"
                    onClick={(e) => handleOpen(activePreviewProject, e)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#0F172A] hover:bg-[#1351AA] text-white shadow-sm transition-colors duration-200 cursor-pointer"
                  >
                    <span>Explore {activePreviewProject.title}</span>
                    <ArrowUpRight size={14} />
                  </button>
                )}

                <a
                  href="https://github.com/AdzrilIlham"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-200/90 shadow-2xs transition-colors duration-200"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>View GitHub</span>
                </a>
              </div>

              {/* Live Subtle Hover/Focus Caption */}
              <div className="mt-2 h-4 flex items-center justify-center">
                {activePreviewProject && (
                  <p className="text-xs font-medium text-[#0F172A]/55 truncate max-w-md">
                    <span className="font-semibold text-[#1351AA]">
                      {activePreviewProject.title}
                    </span>{" "}
                    · {activePreviewProject.tag} — click card to view full details
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Cascading Pyramid Deck */}
            <div className="relative pt-0">
              {/* Left & Right Arrow Controls nestled cleanly in the open white corners above outer cards */}
              {filteredProjects.length > 1 && (
                <div className="relative z-30 flex items-center justify-between px-5 sm:px-8 lg:px-10 -mb-2 sm:-mb-5 pointer-events-none">
                  <button
                    type="button"
                    onClick={() => shiftDeckCenter(-1)}
                    aria-label="Previous project"
                    className="pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#1351AA] text-[#0F172A] hover:text-white border border-slate-200/90 shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                  >
                    <ChevronLeft size={18} strokeWidth={2.3} />
                  </button>
                  <button
                    type="button"
                    onClick={() => shiftDeckCenter(1)}
                    aria-label="Next project"
                    className="pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#1351AA] text-[#0F172A] hover:text-white border border-slate-200/90 shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                  >
                    <ChevronRight size={18} strokeWidth={2.3} />
                  </button>
                </div>
              )}

              {/* Pyramid Deck Row — Compact & Balanced Scale with Pure-CSS GPU Hover */}
              <div
                style={{ isolation: "isolate" }}
                className="flex items-end justify-start sm:justify-center gap-3.5 sm:gap-0 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none no-scrollbar px-5 sm:px-8 lg:px-12 pt-3 sm:pt-4 pb-5 sm:pb-6"
              >
                {filteredProjects.map((item, idx) => {
                  const dist = Math.abs(idx - safeCenterIdx);
                  const theme = DECK_THEMES[item.id] ?? {
                    bg: "linear-gradient(155deg, #3B82F6 0%, #1351AA 100%)",
                    text: "#FFFFFF",
                    pillBg: "rgba(255,255,255,0.22)",
                    pillText: "#FFFFFF",
                  };

                  const sizeClass =
                    dist === 0
                      ? "w-[260px] sm:w-[300px] md:w-[355px] lg:w-[400px] h-[230px] sm:h-[260px] md:h-[295px] lg:h-[325px] z-30"
                      : dist === 1
                        ? "w-[235px] sm:w-[255px] md:w-[300px] lg:w-[335px] h-[210px] sm:h-[225px] md:h-[250px] lg:h-[275px] z-20"
                        : "w-[220px] sm:w-[225px] md:w-[265px] lg:w-[295px] h-[195px] sm:h-[195px] md:h-[218px] lg:h-[238px] z-10";

                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-haspopup="dialog"
                      aria-expanded={activeItem?.id === item.id}
                      aria-label={`Lihat detail proyek ${item.title}`}
                      onClick={(e) => handleOpen(item, e)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpen(item, e);
                        }
                      }}
                      className={`group relative shrink-0 snap-center ${sizeClass} hover:z-40 focus-visible:z-40 ${
                        idx > 0 ? "sm:-ml-6 md:-ml-7 lg:-ml-8" : ""
                      } cursor-pointer select-none focus-visible:outline-none rounded-[22px] sm:rounded-[26px]`}
                    >
                      {/* Pure-CSS GPU Animated Inner Card */}
                      <div
                        style={{ background: theme.bg }}
                        className="w-full h-full rounded-[22px] sm:rounded-[26px] p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_14px_30px_-10px_rgba(15,23,42,0.24)] ring-1 ring-white/60 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-4 group-hover:scale-[1.025] group-active:scale-[0.985] group-focus-visible:ring-2 group-focus-visible:ring-[#1351AA]"
                      >
                        {/* Top Card Header inside Pyramid Card */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 text-left">
                            <span
                              style={{
                                backgroundColor: theme.pillBg,
                                color: theme.pillText,
                              }}
                              className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold"
                            >
                              {item.tag}
                            </span>
                            <h4
                              style={{ color: theme.text }}
                              className="mt-1.5 text-sm sm:text-base md:text-lg font-bold tracking-tight truncate"
                            >
                              {item.title}
                            </h4>
                          </div>

                          <span className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 text-[#0F172A] group-hover:bg-white group-hover:text-[#1351AA] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <ArrowUpRight size={14} strokeWidth={2.4} />
                          </span>
                        </div>

                        {/* Framed Project Screenshot Preview inside Card */}
                        <div className="relative mt-3 flex-1 min-h-0 rounded-[14px] sm:rounded-[16px] overflow-hidden bg-white/95 p-1 sm:p-1.5 shadow-[0_8px_18px_-6px_rgba(15,23,42,0.2)]">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="w-full h-full object-cover object-top rounded-[10px] sm:rounded-[12px] pointer-events-none select-none transition-transform duration-300 group-hover:scale-[1.03]"
                          />

                          {/* Floating Hover Hint Overlay */}
                          <div className="pointer-events-none absolute inset-x-2 bottom-2.5 flex items-center justify-center opacity-0 translate-y-1.5 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#0F172A]/90 text-white shadow-md">
                              Click for details
                              <ArrowUpRight size={12} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal Portal — Editorial Bento Layout matching Reference Image 1 */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeItem && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6">
                {/* Deep Royal-Blue Tinted Backdrop */}
                <motion.div
                  key="backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  onClick={handleClose}
                  className="fixed inset-0 bg-[#09244D]/80 cursor-pointer"
                />

                {/* Wide Editorial Modal Card matching Image 1 */}
                <motion.div
                  key={activeItem.id}
                  ref={modalRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={`modal-title-${activeItem.id}`}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                      mass: 0.85,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    y: 12,
                    transition: {
                      duration: 0.16,
                      ease: [0.4, 0, 1, 1],
                    },
                  }}
                  className="relative z-10 w-full max-w-5xl max-h-[90vh] flex flex-col rounded-[28px] sm:rounded-[32px] bg-[#FAF9F6] border border-white/80 text-[#0F172A] shadow-[0_32px_80px_-16px_rgba(7,26,64,0.58)] overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Top Bar: Optional Back-to-Folder Pill & Crisp Close (X) Button */}
                  <div className="shrink-0 flex items-center justify-between gap-2 px-5 sm:px-8 pt-4 sm:pt-5 pb-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {returnFolder && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBackToFolder();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white hover:bg-[#1351AA] text-[#1351AA] hover:text-white border border-[#1351AA]/20 shadow-2xs transition-colors cursor-pointer"
                        >
                          <ArrowLeft size={13} />
                          {returnFolder.name}
                        </button>
                      )}
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#1351AA]/10 text-[#1351AA]">
                        {activeItem.tag}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-white text-[#0F172A]/65 border border-slate-200/80">
                        {activeItem.updatedLabel} · {activeItem.status}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClose();
                      }}
                      aria-label="Close modal"
                      className="w-9 h-9 rounded-full bg-white hover:bg-[#1351AA] text-[#0F172A]/75 hover:text-white border border-slate-200/90 flex items-center justify-center shadow-xs transition-colors duration-200 cursor-pointer active:scale-90 shrink-0"
                    >
                      <X size={17} strokeWidth={2.4} />
                    </button>
                  </div>

                  {/* Scrollable Editorial Body */}
                  <div className="overflow-y-auto flex-1">
                    {/* MAIN 2-COLUMN SPLIT (EXACT IMAGE 1 COMPOSITION) */}
                    <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.35fr] gap-6 lg:gap-8 px-5 sm:px-8 pt-4 pb-6 sm:pb-7">
                      {/* LEFT EDITORIAL COLUMN: Big Headline + Description + Pill CTA + Avatars */}
                      <div className="flex flex-col justify-between text-left gap-6 lg:py-2">
                        <div>
                          <h2
                            id={`modal-title-${activeItem.id}`}
                            className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#0F172A] leading-[1.08]"
                          >
                            {activeItem.title}
                            <span className="text-[#1351AA]">.</span>
                          </h2>
                          <p className="mt-3 text-xs sm:text-sm font-semibold text-[#1351AA]/80">
                            {FOLDERS.find((f) => f.id === activeItem.folderId)?.name}
                          </p>
                        </div>

                        {/* Bottom-Aligned Description + Dark Pill CTA + Avatar Stack (Exact Image 1) */}
                        <div className="space-y-5">
                          <p className="text-sm sm:text-[15px] text-[#0F172A]/72 leading-relaxed">
                            {activeItem.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-3">
                            {activeItem.githubUrl && (
                              <a
                                href={activeItem.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/cta inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#0F172A] hover:bg-[#1351AA] text-white shadow-md transition-colors duration-200 cursor-pointer"
                              >
                                <span>View Source Code</span>
                                <span className="w-7 h-7 rounded-full bg-white text-[#0F172A] group-hover/cta:text-[#1351AA] flex items-center justify-center transition-transform duration-200 group-hover/cta:translate-x-0.5">
                                  <ArrowUpRight size={14} strokeWidth={2.5} />
                                </span>
                              </a>
                            )}

                            {activeItem.demoUrl && activeItem.demoUrl !== "#" && (
                              <a
                                href={activeItem.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white hover:bg-[#EFF6FF] text-[#1351AA] border border-[#1351AA]/20 transition-colors cursor-pointer"
                              >
                                <ExternalLink size={14} />
                                Live Demo
                              </a>
                            )}

                            {/* Overlapping Avatars + Count Pill (Matches Image 1 beside CTA) */}
                            <div className="flex items-center -space-x-2">
                              {activeItem.avatars.map((av, idx) => (
                                <div
                                  key={idx}
                                  title={av.name}
                                  style={{ backgroundColor: av.bg || "#E2E8F0" }}
                                  className="w-8 h-8 rounded-full ring-2 ring-[#FAF9F6] overflow-hidden flex items-center justify-center shadow-xs shrink-0"
                                >
                                  <img
                                    src={av.src}
                                    alt={av.name}
                                    loading="lazy"
                                    decoding="async"
                                    className={
                                      av.src.endsWith(".svg") ||
                                      av.src.endsWith(".png")
                                        ? "w-4 h-4 object-contain"
                                        : "w-full h-full object-cover"
                                    }
                                  />
                                </div>
                              ))}
                              <span className="inline-flex items-center justify-center h-8 px-2.5 rounded-full text-[11px] font-bold bg-[#ECEAE4] text-[#0F172A]/75 ring-2 ring-[#FAF9F6]">
                                +{activeItem.technologies.length}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* RIGHT STAGGERED 3-COLUMN BENTO COLLAGE (EXACT IMAGE 1 6-TILE GRID) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5 text-left">
                        {/* BENTO COL 1: Tall Main Screenshot + Soft Periwinkle Feature Card */}
                        <div className="flex flex-col gap-3 sm:gap-3.5">
                          {/* Tile 1: Main Screenshot Preview (Tall — Clickable to Zoom) */}
                          <button
                            type="button"
                            onClick={() => openLightboxBySrc(activeItem.image)}
                            aria-label={`Perbesar preview ${activeItem.title}`}
                            className="group/photo relative h-[190px] sm:h-[210px] w-full text-left rounded-[20px] overflow-hidden bg-[#EAF2FF] border border-[#1351AA]/12 shadow-xs cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]"
                          >
                            <img
                              src={activeItem.image}
                              alt={activeItem.title}
                              draggable={false}
                              className="w-full h-full object-cover object-top select-none transition-transform duration-300 group-hover/photo:scale-[1.04]"
                            />
                            <span className="pointer-events-none absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0F172A]/75 text-white flex items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 shadow-sm">
                              <ZoomIn size={13} />
                            </span>
                            {/* Floating Bottom-Left White Pill + Check (Exact Image 1) */}
                            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 px-3 py-1.5 rounded-2xl bg-white/95 shadow-sm border border-slate-200/70">
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-[#0F172A] truncate leading-tight">
                                  {activeItem.title}
                                </p>
                                <p className="text-[10px] text-[#0F172A]/55 truncate leading-tight">
                                  Click to enlarge
                                </p>
                              </div>
                              <span className="w-5 h-5 rounded-full bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                                <Check size={11} strokeWidth={2.8} />
                              </span>
                            </div>
                          </button>

                          {/* Tile 2: Soft Periwinkle Highlight Card (Matches Lavender Tile in Image 1) */}
                          <div className="flex-1 min-h-[132px] rounded-[20px] bg-gradient-to-br from-[#E0E7FF] via-[#DBEAFE] to-[#C7D2FE] p-4 flex flex-col justify-between border border-[#1351AA]/10">
                            <h4 className="text-sm font-bold text-[#0F172A] leading-snug">
                              Core Architecture
                            </h4>
                            <p className="mt-2 text-[11px] sm:text-xs text-[#0F172A]/75 leading-relaxed line-clamp-4">
                              {activeItem.features[1] ?? activeItem.features[0]}
                            </p>
                          </div>
                        </div>

                        {/* BENTO COL 2: Soft Mint Feature Card + Tall Secondary Screenshot */}
                        <div className="flex flex-col gap-3 sm:gap-3.5">
                          {/* Tile 3: Soft Mint Highlight Card (Matches Green Tile in Image 1) */}
                          <div className="min-h-[132px] rounded-[20px] bg-gradient-to-br from-[#DCFCE7] via-[#D1FAE5] to-[#CCFBF1] p-4 flex flex-col justify-between border border-[#0F766E]/10">
                            <h4 className="text-sm font-bold text-[#0F172A] leading-snug">
                              Key Capability
                            </h4>
                            <p className="mt-2 text-[11px] sm:text-xs text-[#0F172A]/75 leading-relaxed line-clamp-4">
                              {activeItem.features[0]}
                            </p>
                          </div>

                          {/* Tile 4: Secondary Screenshot Preview (Tall — Clickable to Zoom) */}
                          <button
                            type="button"
                            onClick={() =>
                              openLightboxBySrc(
                                activeItem.screenshots?.[0]?.image ??
                                  activeItem.image
                              )
                            }
                            aria-label={`Perbesar tampilan ${activeItem.screenshots?.[0]?.title ?? activeItem.title}`}
                            className="group/photo relative flex-1 min-h-[190px] sm:min-h-[210px] w-full text-left rounded-[20px] overflow-hidden bg-[#EEF5FF] border border-[#1351AA]/12 shadow-xs cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]"
                          >
                            <img
                              src={
                                activeItem.screenshots?.[0]?.image ??
                                activeItem.image
                              }
                              alt={
                                activeItem.screenshots?.[0]?.title ??
                                activeItem.title
                              }
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-top select-none transition-transform duration-300 group-hover/photo:scale-[1.04]"
                            />
                            <span className="pointer-events-none absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0F172A]/75 text-white flex items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 shadow-sm">
                              <ZoomIn size={13} />
                            </span>
                            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 px-3 py-1.5 rounded-2xl bg-white/95 shadow-sm border border-slate-200/70">
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-[#0F172A] truncate leading-tight">
                                  {activeItem.screenshots?.[0]?.badge ??
                                    activeItem.stackGroup}
                                </p>
                                <p className="text-[10px] text-[#0F172A]/55 truncate leading-tight">
                                  {activeItem.screenshots?.[0]?.title ??
                                    "Click to enlarge"}
                                </p>
                              </div>
                              <span className="w-5 h-5 rounded-full bg-[#1351AA] text-white flex items-center justify-center shrink-0">
                                <Check size={11} strokeWidth={2.8} />
                              </span>
                            </div>
                          </button>
                        </div>

                        {/* BENTO COL 3: Short Third Screenshot / Meta + Tall Warm Amber Card */}
                        <div className="flex flex-col gap-3 sm:gap-3.5">
                          {/* Tile 5: Third Screenshot (Clickable to Zoom) or Tech Badge Card */}
                          {activeItem.screenshots?.[1] ? (
                            <button
                              type="button"
                              onClick={() =>
                                openLightboxBySrc(
                                  activeItem.screenshots![1].image
                                )
                              }
                              aria-label={`Perbesar tampilan ${activeItem.screenshots[1].title}`}
                              className="group/photo relative h-[132px] w-full text-left rounded-[20px] overflow-hidden bg-[#F1F5F9] border border-[#1351AA]/12 shadow-xs cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]"
                            >
                              <img
                                src={activeItem.screenshots[1].image}
                                alt={activeItem.screenshots[1].title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-top select-none transition-transform duration-300 group-hover/photo:scale-[1.04]"
                              />
                              <span className="pointer-events-none absolute top-2 right-2 w-6 h-6 rounded-full bg-[#0F172A]/75 text-white flex items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 shadow-sm">
                                <ZoomIn size={12} />
                              </span>
                              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1.5 px-2.5 py-1 rounded-xl bg-white/95 shadow-sm border border-slate-200/70">
                                <div className="min-w-0">
                                  <p className="text-[10px] font-bold text-[#0F172A] truncate leading-tight">
                                    {activeItem.screenshots[1].badge}
                                  </p>
                                  <p className="text-[9px] text-[#0F172A]/55 truncate leading-tight">
                                    Click to enlarge
                                  </p>
                                </div>
                                <span className="w-4 h-4 rounded-full bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                                  <Check size={9} strokeWidth={3} />
                                </span>
                              </div>
                            </button>
                          ) : (
                            <div className="h-[132px] rounded-[20px] bg-gradient-to-br from-[#1351AA] to-[#0E3B7C] p-4 flex flex-col justify-between text-white shadow-xs">
                              <div className="flex items-center -space-x-1.5">
                                {activeItem.techBadges.map((b, i) => (
                                  <div
                                    key={i}
                                    style={{ backgroundColor: b.bg }}
                                    className="w-7 h-7 rounded-lg ring-2 ring-white/80 flex items-center justify-center"
                                  >
                                    <img
                                      src={b.icon}
                                      alt={b.name}
                                      className="w-4 h-4 object-contain"
                                    />
                                  </div>
                                ))}
                              </div>
                              <div>
                                <p className="text-xs font-bold leading-tight">
                                  {activeItem.tag}
                                </p>
                                <p className="text-[10px] text-white/75 mt-0.5">
                                  {activeItem.updatedLabel} · {activeItem.status}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Tile 6: Tall Warm Amber Card with Subtle Ring Arcs (Exact Orange Card in Image 1) */}
                          <div className="relative flex-1 min-h-[190px] sm:min-h-[210px] rounded-[20px] bg-gradient-to-br from-[#FDE68A] via-[#FCD34D] to-[#F59E0B] p-4 flex flex-col justify-end overflow-hidden border border-[#D97706]/15">
                            {/* Decorative Concentric Arcs matching Image 1 */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full border-[6px] border-[#D97706]/18"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-3 -right-3 w-16 h-16 rounded-full border-[5px] border-[#D97706]/15"
                            />

                            <div className="relative z-10">
                              <span className="inline-block px-2.5 py-0.5 mb-2 rounded-full text-[10px] font-bold bg-white/75 text-[#92400E]">
                                Highlights
                              </span>
                              <p className="text-xs sm:text-[13px] font-bold text-[#1E1B18] leading-snug line-clamp-5">
                                {activeItem.features[2] ?? activeItem.features[0]}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Screenshots Strip (only if project has > 2 extra screenshots, e.g. LaporJurnal) */}
                    {activeItem.screenshots &&
                      activeItem.screenshots.length > 2 && (
                        <div className="px-5 sm:px-8 pb-5 text-left">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#1351AA] mb-2.5">
                            More Interface Views ({activeItem.screenshots.length})
                          </p>
                          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                            {activeItem.screenshots.slice(2).map((screen, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => openLightboxBySrc(screen.image)}
                                aria-label={`Perbesar ${screen.title}`}
                                className="group/photo shrink-0 w-52 text-left rounded-2xl overflow-hidden border border-[#1351AA]/12 bg-white shadow-2xs cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]"
                              >
                                <div className="relative aspect-[16/10] bg-[#EAF2FF] p-1 overflow-hidden">
                                  <img
                                    src={screen.image}
                                    alt={screen.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover/photo:scale-[1.03]"
                                  />
                                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1351AA] text-white">
                                    {screen.badge}
                                  </span>
                                  <span className="pointer-events-none absolute top-2 right-2 w-6 h-6 rounded-full bg-[#0F172A]/75 text-white flex items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200">
                                    <ZoomIn size={11} />
                                  </span>
                                </div>
                                <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A] truncate">
                                  {screen.title}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Centered Tagline above Tech Stack Strip (Exact Image 1 Detail!) */}
                    <div className="px-5 sm:px-8 pb-3 text-center">
                      <p className="text-[11px] sm:text-xs font-medium text-[#0F172A]/45">
                        Technologies & stack powering {activeItem.title}.
                      </p>
                    </div>
                  </div>

                  {/* BOTTOM TECH STACK STRIP (EXACT IMAGE 1 PARTNER LOGO STRIP WITH REAL ICONS!) */}
                  <div className="shrink-0 bg-[#F2F0EA] border-t border-[#0F172A]/8 px-5 sm:px-8 py-4">
                    <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-2.5">
                      {activeItem.technologies.map((tech) => {
                        const lower = tech.toLowerCase();
                        const brandIcon = lower.includes("python")
                          ? "/icons/python.svg"
                          : lower.includes("streamlit")
                            ? "/icons/streamlit.svg"
                            : lower.includes("laravel")
                              ? "/icons/laravel.svg"
                              : lower.includes("tailwind")
                                ? "/icons/tailwindcss.svg"
                                : lower.includes("mysql")
                                  ? "/icons/mysql.svg"
                                  : lower.includes("java")
                                    ? "/icons/java.svg"
                                    : lower.includes("react")
                                      ? "/icons/react.svg"
                                      : lower.includes("typescript")
                                        ? "/icons/typescript.svg"
                                        : lower.includes("github")
                                          ? "/icons/github.svg"
                                          : lower.includes("docker")
                                            ? "/icons/docker.svg"
                                            : lower.includes("bruno")
                                              ? "/icons/bruno.svg"
                                              : null;

                        const FallbackIcon = lower.includes("cli")
                          ? Terminal
                          : lower.includes("sha256") || lower.includes("pbkdf2")
                            ? ShieldCheck
                            : lower.includes("storage") || lower.includes("csv")
                              ? HardDrive
                              : lower.includes("test")
                                ? FlaskConical
                                : lower.includes("payment") || lower.includes("midtrans")
                                  ? CreditCard
                                  : lower.includes("api")
                                    ? Globe
                                    : lower.includes("motion") || lower.includes("gui")
                                      ? Sparkles
                                      : Layers;

                        return (
                          <div
                            key={tech}
                            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-tight text-[#0F172A]/85"
                          >
                            <span className="w-6 h-6 rounded-lg bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0">
                              {brandIcon ? (
                                <img
                                  src={brandIcon}
                                  alt=""
                                  aria-hidden="true"
                                  className="w-4 h-4 object-contain"
                                />
                              ) : (
                                <FallbackIcon
                                  size={13}
                                  strokeWidth={2.2}
                                  className="text-[#1351AA]"
                                />
                              )}
                            </span>
                            <span>{tech}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Opened Folder Modal Portal — Glitch-Free GPU Animation across Safari/Chrome/Firefox/Mobile */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {openFolderModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
                {/* Deep Royal-Blue Tinted Backdrop */}
                <motion.div
                  key="folder-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  onClick={handleCloseFolder}
                  className="fixed inset-0 bg-[#09244D]/78 backdrop-blur-[3px] cursor-pointer"
                />

                {/* Folder Container with Crisp GPU-Composited Open Animation */}
                <motion.div
                  key={openFolderModal.id}
                  ref={folderModalRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={`folder-modal-title-${openFolderModal.id}`}
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                    y: 26,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                      mass: 0.85,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                    y: 16,
                    transition: {
                      duration: 0.18,
                      ease: [0.4, 0, 1, 1],
                    },
                  }}
                  style={{
                    transformOrigin: "50% 0%",
                    backfaceVisibility: "hidden",
                  }}
                  className="relative z-10 w-full max-w-3xl max-h-[88vh] flex flex-col will-change-transform"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Physical Folder Top Tab Row */}
                  <div className="flex items-end justify-between pl-0 pr-2">
                    <div
                      style={{ backgroundColor: openFolderModal.backFill }}
                      className="relative inline-flex items-center gap-2.5 px-5 sm:px-6 pt-3 pb-2.5 rounded-t-[22px] text-[#0F172A] shadow-sm"
                    >
                      <FolderOpen
                        size={17}
                        style={{ color: openFolderModal.accentColor }}
                        strokeWidth={2.2}
                      />
                      <span
                        id={`folder-modal-title-${openFolderModal.id}`}
                        className="text-sm sm:text-[15px] font-bold tracking-tight"
                      >
                        {openFolderModal.name}
                      </span>
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/80 text-[#0F172A]/80">
                        {folderModalProjects.length}{" "}
                        {folderModalProjects.length === 1 ? "item" : "items"}
                      </span>

                      {/* Smooth concave curve bridging the folder tab into the main sheet */}
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="absolute -right-[23px] bottom-0 w-6 h-6 pointer-events-none"
                      >
                        <path
                          d="M 0 0 Q 0 24 24 24 L 0 24 Z"
                          fill={openFolderModal.backFill}
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Main Folder Body Sheet */}
                  <div
                    style={{ borderColor: openFolderModal.backFill }}
                    className="flex flex-col flex-1 min-h-0 rounded-b-[26px] rounded-tr-[26px] bg-white border-[3px] shadow-[0_36px_90px_-16px_rgba(7,26,64,0.58)] overflow-hidden"
                  >
                    {/* Folder Inside Header */}
                    <div
                      style={{
                        background: `linear-gradient(180deg, ${openFolderModal.frontFrom} 0%, #FFFFFF 100%)`,
                      }}
                      className="shrink-0 px-5 sm:px-7 pt-5 pb-4 border-b border-[#1351AA]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-2 min-w-0">
                        <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed">
                          {openFolderModal.subtitle}
                        </p>
                        <div className="flex items-center gap-2.5">
                          <div className="flex items-center -space-x-2">
                            {openFolderModal.avatars.map((av, idx) => (
                              <div
                                key={idx}
                                title={av.name}
                                style={{ backgroundColor: av.bg || "#E2E8F0" }}
                                className="w-6 h-6 rounded-full ring-2 ring-white overflow-hidden flex items-center justify-center shadow-xs shrink-0"
                              >
                                <img
                                  src={av.src}
                                  alt={av.name}
                                  loading="lazy"
                                  decoding="async"
                                  className={
                                    av.src.endsWith(".svg") ||
                                    av.src.endsWith(".png")
                                      ? "w-3.5 h-3.5 object-contain"
                                      : "w-full h-full object-cover"
                                  }
                                />
                              </div>
                            ))}
                          </div>
                          <span className="text-[11px] font-semibold text-[#0F172A]/45">
                            Click any project to open full case study
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFolder((prev) =>
                              prev === openFolderModal.id
                                ? null
                                : openFolderModal.id
                            );
                            handleCloseFolder();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            activeFolder === openFolderModal.id
                              ? "bg-[#1351AA] text-white border-[#1351AA]"
                              : "bg-white hover:bg-[#EFF6FF] text-[#1351AA] border-[#1351AA]/20"
                          }`}
                        >
                          <SlidersHorizontal size={12} />
                          {activeFolder === openFolderModal.id
                            ? "Filtered"
                            : "Filter Grid"}
                        </button>

                        <button
                          type="button"
                          onClick={handleCloseFolder}
                          aria-label="Close folder modal"
                          className="w-9 h-9 rounded-full bg-white hover:bg-[#EFF6FF] text-[#0F172A]/75 hover:text-[#1351AA] border border-[#1351AA]/15 flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer active:scale-90"
                        >
                          <X size={17} strokeWidth={2.4} />
                        </button>
                      </div>
                    </div>

                    {/* Projects Sliding Out of the Opened Folder */}
                    <div className="overflow-y-auto p-5 sm:p-7 bg-[#F8FAFF]/60">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        {folderModalProjects.map((project, idx) => (
                          <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 26, scale: 0.94 }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: {
                                type: "spring",
                                stiffness: 360,
                                damping: 28,
                                delay: 0.08 + idx * 0.07,
                              },
                            }}
                            exit={{
                              opacity: 0,
                              y: 14,
                              scale: 0.95,
                              transition: { duration: 0.14 },
                            }}
                            role="button"
                            tabIndex={0}
                            onClick={(e) =>
                              handleOpen(project, e, openFolderModal)
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleOpen(project, e, openFolderModal);
                              }
                            }}
                            className="group relative flex flex-col text-left cursor-pointer bg-white rounded-[20px] overflow-hidden border border-[#1351AA]/12 shadow-[0_10px_24px_-10px_rgba(19,81,170,0.18)] hover:shadow-[0_18px_36px_-10px_rgba(19,81,170,0.28)] hover:-translate-y-1 active:scale-[0.985] transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1351AA]"
                          >
                            {/* Mini Cover Banner with Curved Seam */}
                            <div className="relative h-[112px] w-full overflow-hidden bg-[#EAF2FF]">
                              <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/10 via-transparent to-[#1351AA]/30 pointer-events-none"
                              />
                              {/* Open Arrow Pill in Top-Right Notch */}
                              <span className="absolute bottom-[10px] right-3 z-10 inline-flex items-center justify-center w-8 h-6 rounded-full bg-white text-[#1351AA] border border-[#1351AA]/15 shadow-xs group-hover:bg-[#1351AA] group-hover:text-white transition-colors">
                                <ArrowUpRight size={13} strokeWidth={2.4} />
                              </span>
                              <svg
                                viewBox="0 0 360 34"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 w-full h-[32px] pointer-events-none"
                              >
                                <path
                                  d="M 0 34 L 0 16 Q 0 0 18 0 L 236 0 C 260 0 268 24 292 24 L 344 24 Q 360 24 360 34 Z"
                                  fill="#FFFFFF"
                                />
                              </svg>
                            </div>

                            {/* Mini Card Body */}
                            <div className="relative -mt-[1px] flex flex-1 flex-col justify-between px-4 pt-1 pb-4 bg-white">
                              <div>
                                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#0F172A]/45">
                                  <span>{project.updatedLabel}</span>
                                  <span aria-hidden="true">•</span>
                                  <span
                                    className={
                                      project.status === "Active"
                                        ? "text-[#1351AA] font-semibold"
                                        : "text-[#0F172A]/55"
                                    }
                                  >
                                    {project.status}
                                  </span>
                                </div>
                                <h4 className="mt-1 text-[16px] font-bold tracking-tight text-[#0F172A] group-hover:text-[#1351AA] transition-colors truncate">
                                  {project.title}
                                </h4>
                                <p className="mt-1 text-xs text-[#0F172A]/65 line-clamp-2 leading-relaxed">
                                  {project.description}
                                </p>
                              </div>

                              <div className="mt-4 flex items-center justify-between gap-2">
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EFF6FF] text-[#1351AA] border border-[#1351AA]/15">
                                  {project.tag}
                                </span>

                                <div className="flex items-center -space-x-1.5">
                                  {project.techBadges.map((badge, bIdx) => (
                                    <div
                                      key={bIdx}
                                      title={badge.name}
                                      style={{ backgroundColor: badge.bg }}
                                      className="w-6 h-6 rounded-[8px] ring-2 ring-white flex items-center justify-center shadow-xs shrink-0"
                                    >
                                      <img
                                        src={badge.icon}
                                        alt={badge.name}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-3.5 h-3.5 object-contain"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Full-View Screenshot Lightbox Portal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && activeItemGallery[lightboxIndex] && (
              <div
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-3 sm:p-6"
                onClick={() => setLightboxIndex(null)}
              >
                <motion.div
                  key="lightbox-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="fixed inset-0 bg-[#061838]/92 cursor-zoom-out"
                />

                <motion.div
                  key={activeItemGallery[lightboxIndex].image}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 w-full max-w-5xl flex flex-col gap-3"
                >
                  {/* Top Bar: Badge + Title + Counter + Close */}
                  <div className="flex items-center justify-between gap-3 text-white">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#1351AA] text-white shrink-0">
                        {activeItemGallery[lightboxIndex].badge}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-white/90 truncate">
                        {activeItemGallery[lightboxIndex].title}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {activeItemGallery.length > 1 && (
                        <span className="text-xs font-semibold text-white/65 px-2">
                          {lightboxIndex + 1} / {activeItemGallery.length}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(null)}
                        aria-label="Close image preview"
                        className="w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X size={18} strokeWidth={2.4} />
                      </button>
                    </div>
                  </div>

                  {/* Full Uncropped High-Res Image Frame */}
                  <div className="relative rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-3 shadow-2xl border border-white/20 flex items-center justify-center">
                    <img
                      src={activeItemGallery[lightboxIndex].image}
                      alt={activeItemGallery[lightboxIndex].title}
                      draggable={false}
                      className="max-h-[76vh] w-auto max-w-full object-contain rounded-xl select-none"
                    />
                  </div>

                  {/* Prev / Next Gallery Controls (only when multiple screenshots exist) */}
                  {activeItemGallery.length > 1 && (
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + activeItemGallery.length) %
                              activeItemGallery.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={19} strokeWidth={2.4} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex + 1) % activeItemGallery.length
                          )
                        }
                        aria-label="Next screenshot"
                        className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight size={19} strokeWidth={2.4} />
                      </button>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

export default MorphingDialog;
