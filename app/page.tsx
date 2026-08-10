"use client";

import { useEffect, useRef, useState } from "react";

const content = {
  en: {
    nav: [
      ["About", "about"],
      ["Expertise", "expertise"],
      ["Experience", "experience"],
      ["Research", "research"],
      ["Education", "education"],
      ["Projects", "projects"],
      ["Contact", "contact"],
    ],
    eyebrow: "Senior Mercedes-Benz Engineer · 18 Years · Long Beach, California",
    heroTitle: ["Engineering vehicles.", "Resolving the hard problems."],
    heroText:
      "Powertrain development, validation, and technical leadership across gasoline, hybrid, and battery-electric platforms.",
    heroTags: ["Powertrain Validation", "Diagnostics", "Quality Systems"],
    explore: "Explore my work",
    contact: "Get in touch",
    systemState: "SYSTEM STATE",
    vehicleState: "VALIDATED",
    live: "LIVE",
    heroNote: "From test cell to field resolution",
    aboutLabel: "Profile",
    aboutTitle: ["Complex systems,", "clear engineering decisions."],
    aboutBody: [
      "I am an automotive engineering and product leader with more than 18 years of experience in powertrain development, testing, technical investigation, and quality improvement.",
      "At Mercedes-Benz Research & Development North America, I lead validation and durability work, investigate prototype vehicle concerns, and translate diagnostic evidence into product improvements across engineering, service, and quality teams.",
      "My work spans hands-on vehicle systems, calibration and data analysis, regulatory verification, and the cross-functional leadership needed to move a complex issue from first signal to durable resolution.",
    ],
    stats: [
      ["18+", "Years in automotive engineering"],
      ["18", "Years at Mercedes-Benz R&D NA"],
      ["2025", "Inventor & patent filer"],
    ],
    expertiseLabel: "Core Expertise",
    expertiseTitle: ["Where rigor meets", "real-world performance."],
    expertiseIntro:
      "Three connected disciplines—built around evidence, repeatable validation, and engineering judgment.",
    expertise: [
      {
        n: "01",
        title: "Powertrain Development & Validation",
        text: "Durability campaigns, prototype vehicle investigation, calibration verification, OBD certification support, and hands-on validation across gasoline, hybrid, and BEV platforms.",
        tags: ["Test Planning", "Durability", "Hybrid & BEV", "OBD / CARB"],
      },
      {
        n: "02",
        title: "Diagnostics & Root-Cause Analysis",
        text: "Concern duplication, instrumentation, diagnostic data acquisition, anomaly review, failure-pattern analysis, and technical escalation for difficult field and prototype issues.",
        tags: ["ETAS INCA", "MATLAB", "CAN Tools", "Field Issues"],
      },
      {
        n: "03",
        title: "Product Quality & Technical Leadership",
        text: "Converting field evidence and customer feedback into clear product requirements, corrective actions, design-for-service improvements, and cross-functional decisions.",
        tags: ["Quality", "Product Lifecycle", "Service", "Team Leadership"],
      },
    ],
    projectsLabel: "Selected Projects",
    projectsTitle: ["Engineering work,", "measured by outcomes."],
    projectsIntro:
      "Projects that move from first idea to finished result—uniting hands-on craftsmanship, rigorous validation, and engineering judgment.",
    featuredProject: {
      n: "P / 01",
      status: "RESTORATION COMPLETE",
      kicker: "From bare metal to a road-ready icon.",
      title: "Classic Thunderbird — Rebuilt by Hand",
      text: "Adam rebuilt this classic Ford Thunderbird one system at a time—restoring the body, refreshing the chassis and suspension, aligning every panel, and bringing its turquoise finish and chrome details back to life. The result is more than a restored car; it is craftsmanship made tangible.",
      tags: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension", "Final Assembly"],
      images: [
        {
          src: "./thunderbird/thunderbird-finished.jpg",
          alt: "Completed turquoise Ford Thunderbird in the workshop",
        },
        {
          src: "./thunderbird/thunderbird-restoration.jpg",
          alt: "Adam Paulson working on the Thunderbird during restoration",
        },
        {
          src: "./thunderbird/thunderbird-adam.jpg",
          alt: "Adam Paulson standing beside the completed Thunderbird",
        },
      ],
    },
    projects: [
      {
        n: "P / 02",
        status: "VALIDATION PROGRAM",
        title: "Global Powertrain Durability & Validation",
        text: "Led test planning, vehicle execution, anomaly investigation, and cross-functional issue resolution for global powertrain programs—connecting repeatable test evidence to production-quality decisions.",
        tags: ["Durability", "Prototype Vehicles", "Root Cause", "Global Programs"],
      },
      {
        n: "P / 03",
        status: "ELECTRIFIED SYSTEMS",
        title: "Hybrid & Battery-Electric Powertrain Development",
        text: "Supported development and validation across hybrid and BEV platforms, combining high-voltage training, system-level diagnostics, calibration verification, and field-focused technical problem solving.",
        tags: ["Hybrid", "BEV", "High Voltage", "System Integration"],
      },
      {
        n: "P / 04",
        status: "OPEN RESEARCH",
        title: "Transferable Vehicle Energy Prediction",
        text: "Co-developing a physics-guided residual-learning workflow using public Argonne and EPA data with FASTSim to benchmark energy prediction across HEV, PHEV, and EV platforms.",
        tags: ["Physics-Guided ML", "FASTSim", "Public Data", "HEV · PHEV · EV"],
      },
    ],
    experienceLabel: "Professional Experience",
    experienceTitle: ["Built in the workshop.", "Proven in the field."],
    experienceIntro:
      "A career connecting hands-on technical depth with systems thinking and cross-functional execution.",
    roles: [
      {
        period: "2008 — Present",
        role: "Senior Development Engineer — Powertrain",
        org: "Mercedes-Benz Research & Development North America · Long Beach, CA",
        bullets: [
          "Lead global powertrain validation and durability programs, coordinating test execution, technical investigation, and resolution across engineering teams.",
          "Investigate prototype systems, reproduce complex concerns, collect diagnostic data, and support root-cause identification across mechanical and controls domains.",
          "Support V6 and V8 software calibration, function development, regulatory verification, and hybrid / BEV program work.",
        ],
      },
      {
        period: "2007 — 2008",
        role: "EDAC Technical Specialist",
        org: "Mercedes-Benz USA · Montvale, NJ",
        bullets: [
          "Directed high-priority technical escalations for dealer technicians nationwide and translated case evidence into actionable engineering information.",
          "Tracked replacement rates, failure patterns, and likely root causes to improve repair accuracy and customer outcomes.",
        ],
      },
      {
        period: "2007",
        role: "Technical Warranty Claim Analyst",
        org: "BMW of North America · Woodcliff Lake, NJ",
        bullets: [
          "Analyzed warranty claims and inspected returned parts to identify failure modes, production defects, repeat issues, and cost-reduction opportunities.",
        ],
      },
      {
        period: "1997 — 2005",
        role: "Automotive Repair Technician",
        org: "Ken’s Auto Repair · Waterville, NY",
        bullets: [
          "Built the hands-on foundation: advanced diagnosis and repair across engine performance, drivability, electrical, and mechanical systems.",
        ],
      },
    ],
    researchLabel: "Research & Innovation",
    researchTitle: ["Open evidence for", "next-generation mobility."],
    researchStatus: "MANUSCRIPT IN PROGRESS",
    researchName:
      "Physics-Guided Residual Learning for Open and Transferable Cycle-Level Energy Prediction",
    researchText:
      "Co-developing an open benchmark and physics-guided modeling workflow for vehicle energy prediction using public Argonne and EPA data with FASTSim—evaluated across HEV, PHEV, and EV powertrains under vehicle- and cycle-transfer settings.",
    researchTags: ["Physics-Guided ML", "FASTSim", "Argonne / EPA Data", "HEV · PHEV · EV"],
    innovationTitle: "Inventor & Patent Filer",
    innovationText:
      "Recognized by Mercedes-Benz Research & Development North America in 2025 for invention and patent contribution.",
    educationLabel: "Education, Certification & Tools",
    educationTitle: ["Technical depth,", "built over a career."],
    degrees: [
      ["2005", "Bachelor of Technology, Automotive Technology", "State University of New York at Morrisville"],
      ["2003", "Associate in Applied Science, Automotive Technology", "State University of New York at Morrisville"],
    ],
    certTitle: "Certifications & Specialized Training",
    certs: [
      "ASE Certified Master Automotive Technician",
      "Bosch Engine Management & Calibration",
      "Daimler FBS4 · F2 · T1 · High Voltage",
      "Fay Butler Metal Shaping",
      "Fay Lincoln TIG Welding",
      "Tucci Engineering Custom Automobile Building",
    ],
    toolsTitle: "Engineering Toolkit",
    tools: ["ETAS INCA", "MATLAB", "Vediamo / Ecoute", "CAN Flash", "GREDI", "MONACO", "SDS", "ECU Coding"],
    contactLabel: "Contact",
    contactTitle: ["Let’s solve the", "next hard problem."],
    contactText:
      "Open to conversations about automotive engineering leadership, powertrain validation, vehicle diagnostics, product quality, and next-generation mobility.",
    email: "apaul3129@gmail.com",
    linkedin: "LinkedIn",
    location: "Long Beach, California",
    footer: "Automotive Engineering · Validation · Diagnostics · Product Quality",
    languageLabel: "切換成中文",
    menuLabel: "Open navigation",
  },
  zh: {
    nav: [
      ["關於", "about"],
      ["專長", "expertise"],
      ["經歷", "experience"],
      ["研究", "research"],
      ["學歷", "education"],
      ["專案", "projects"],
      ["聯絡", "contact"],
    ],
    eyebrow: "Mercedes-Benz 資深工程師 · 18 年 · 加州長灘",
    heroTitle: ["打造更好的車輛。", "解決最棘手的問題。"],
    heroText: "橫跨汽油、油電與純電平台的動力系統開發、測試驗證與技術領導。",
    heroTags: ["動力系統驗證", "車輛診斷", "品質系統"],
    explore: "探索專業經歷",
    contact: "與我聯絡",
    systemState: "系統狀態",
    vehicleState: "驗證完成",
    live: "運行中",
    heroNote: "從測試台架到現場問題解決",
    aboutLabel: "專業簡介",
    aboutTitle: ["複雜系統，", "清楚的工程決策。"],
    aboutBody: [
      "我是擁有超過 18 年經驗的汽車工程與產品領導者，專精於動力系統開發、測試、技術調查與品質改善。",
      "在 Mercedes-Benz Research & Development North America，我負責驗證與耐久測試、原型車問題調查，並將診斷證據轉化為工程、服務及品質團隊能執行的產品改善。",
      "我的工作涵蓋實車系統、標定與資料分析、法規驗證，以及推動複雜問題從第一個訊號走向長期解決方案所需的跨部門領導。",
    ],
    stats: [
      ["18+", "汽車工程年資"],
      ["18", "Mercedes-Benz 北美研發年資"],
      ["2025", "發明人與專利申請者"],
    ],
    expertiseLabel: "核心專長",
    expertiseTitle: ["嚴謹驗證，", "真實道路表現。"],
    expertiseIntro: "三個相互連結的領域，共同建立在證據、可重複驗證與工程判斷之上。",
    expertise: [
      {
        n: "01",
        title: "動力系統開發與驗證",
        text: "涵蓋汽油、油電與純電平台的耐久測試、原型車調查、標定驗證、OBD 認證支援及實車驗證。",
        tags: ["測試規劃", "耐久驗證", "油電與純電", "OBD / CARB"],
      },
      {
        n: "02",
        title: "診斷與根因分析",
        text: "問題重現、儀器量測、診斷資料擷取、異常審查、失效模式分析，以及棘手現場與原型車問題的技術升級處理。",
        tags: ["ETAS INCA", "MATLAB", "CAN 工具", "現場問題"],
      },
      {
        n: "03",
        title: "產品品質與技術領導",
        text: "將現場證據與客戶回饋轉化為清楚的產品需求、矯正措施、可維修性設計改善與跨部門決策。",
        tags: ["品質", "產品生命週期", "售後服務", "團隊領導"],
      },
    ],
    experienceLabel: "專業經歷",
    experienceTitle: ["源自維修現場，", "驗證於真實世界。"],
    experienceIntro: "一段將扎實動手能力、系統思考與跨部門執行力串連起來的職涯。",
    roles: [
      {
        period: "2008 — 至今",
        role: "資深開發工程師 — 動力系統",
        org: "Mercedes-Benz Research & Development North America · 加州長灘",
        bullets: [
          "領導全球動力系統驗證與耐久計畫，協調測試執行、技術調查與跨工程團隊問題解決。",
          "調查原型系統、重現複雜問題、蒐集診斷資料，並支援機械與控制領域的根因辨識。",
          "支援 V6、V8 軟體標定、功能開發、法規驗證，以及油電與純電車專案。",
        ],
      },
      {
        period: "2007 — 2008",
        role: "EDAC 技術專員",
        org: "Mercedes-Benz USA · 紐澤西州 Montvale",
        bullets: [
          "處理全美經銷商最高優先級技術升級案件，並將案例證據轉化為可執行的工程資訊。",
          "追蹤零件更換率、失效模式與可能根因，改善維修準確度與客戶成果。",
        ],
      },
      {
        period: "2007",
        role: "技術保固索賠分析師",
        org: "BMW of North America · 紐澤西州 Woodcliff Lake",
        bullets: ["分析保固索賠與退回零件，辨識失效模式、生產品質缺陷、重複問題及成本改善機會。"],
      },
      {
        period: "1997 — 2005",
        role: "汽車維修技師",
        org: "Ken’s Auto Repair · 紐約州 Waterville",
        bullets: ["建立扎實的動手基礎：涵蓋引擎性能、操駕、電系與機械系統的進階診斷及維修。"],
      },
    ],
    researchLabel: "研究與創新",
    researchTitle: ["開放證據，", "推動次世代移動。"],
    researchStatus: "論文撰寫中",
    researchName: "以物理引導殘差學習建立開放、可遷移的循環層級車輛能耗預測",
    researchText:
      "共同開發以公開 Argonne 與 EPA 資料及 FASTSim 為基礎的開放基準與物理引導建模流程，並於 HEV、PHEV、EV 動力系統上評估跨車型與跨循環的遷移表現。",
    researchTags: ["物理引導機器學習", "FASTSim", "Argonne / EPA 資料", "HEV · PHEV · EV"],
    innovationTitle: "發明人與專利申請者",
    innovationText: "2025 年獲 Mercedes-Benz Research & Development North America 認可其發明與專利貢獻。",
    educationLabel: "學歷、認證與工具",
    educationTitle: ["以一段職涯，", "累積技術深度。"],
    degrees: [
      ["2005", "汽車技術學士", "紐約州立大學 Morrisville 分校"],
      ["2003", "汽車技術應用科學副學士", "紐約州立大學 Morrisville 分校"],
    ],
    certTitle: "專業認證與訓練",
    certs: [
      "ASE 認證汽車維修大師技師",
      "Bosch 引擎管理與標定",
      "Daimler FBS4 · F2 · T1 · 高壓系統",
      "Fay Butler 金屬成形",
      "Fay Lincoln TIG 焊接",
      "Tucci Engineering 客製車打造",
    ],
    toolsTitle: "工程工具",
    tools: ["ETAS INCA", "MATLAB", "Vediamo / Ecoute", "CAN Flash", "GREDI", "MONACO", "SDS", "ECU 編碼"],
    contactLabel: "聯絡",
    contactTitle: ["一起解決下一個", "棘手問題。"],
    contactText: "歡迎交流汽車工程領導、動力系統驗證、車輛診斷、產品品質與次世代移動技術。",
    email: "寄信給 Adam",
    linkedin: "LinkedIn",
    location: "美國加州長灘",
    footer: "汽車工程 · 驗證 · 診斷 · 產品品質",
    languageLabel: "Switch to English",
    menuLabel: "開啟導覽選單",
  },
} as const;

const galleryFilters = [
  "Classic Restoration",
  "Hands-On Craftsmanship",
  "Chassis & Suspension",
  "Final Assembly",
] as const;

type GalleryFilter = (typeof galleryFilters)[number];
type ThunderbirdMedia = {
  kind: "image" | "video";
  src: string;
  poster?: string;
  captions?: string;
  title: string;
  alt: string;
  filters: readonly GalleryFilter[];
};

const thunderbirdMedia: readonly ThunderbirdMedia[] = [
  {
    kind: "image",
    src: "./thunderbird/thunderbird-finished.jpg",
    title: "The Thunderbird, complete",
    alt: "Completed turquoise Ford Thunderbird in the workshop",
    filters: ["Classic Restoration", "Final Assembly"],
  },
  {
    kind: "image",
    src: "./thunderbird/thunderbird-restoration.jpg",
    title: "Front body restoration",
    alt: "Adam Paulson working on the stripped front body of the Thunderbird",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension"],
  },
  {
    kind: "image",
    src: "./thunderbird/thunderbird-adam.jpg",
    title: "Adam with the finished build",
    alt: "Adam Paulson standing beside the completed Thunderbird",
    filters: ["Classic Restoration", "Final Assembly"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/hood-open.jpg",
    title: "Final checks under the hood",
    alt: "Thunderbird with its hood open during final workshop checks",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/engine-bay-stripped.jpg",
    title: "Engine bay stripped for restoration",
    alt: "Stripped Thunderbird engine bay and front chassis during restoration",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/bodywork.jpg",
    title: "Panel and body preparation",
    alt: "Thunderbird front body panels prepared for refinishing",
    filters: ["Classic Restoration", "Hands-On Craftsmanship"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/undercarriage-work.jpg",
    title: "Hands-on undercarriage work",
    alt: "Adam Paulson working underneath the Thunderbird",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/side-work.jpg",
    title: "Mechanical assembly in progress",
    alt: "Adam Paulson beside the Thunderbird during mechanical assembly",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/suspension-work.jpg",
    title: "Front suspension rebuild",
    alt: "Adam Paulson rebuilding the Thunderbird front suspension",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/front-assembly.jpg",
    title: "Front-end assembly",
    alt: "Thunderbird front-end assembly work in the garage",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension", "Final Assembly"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/rear-chrome.jpg",
    title: "Chrome and lighting details",
    alt: "Rear chrome bumper and taillight assembly on the Thunderbird",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/team-garage.jpg",
    title: "The build team",
    alt: "Three members of the Thunderbird build team standing in the garage",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
  {
    kind: "image",
    src: "./thunderbird/gallery/finished-team.jpg",
    title: "A finished build worth celebrating",
    alt: "Adam Paulson and a teammate with the completed Thunderbird",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
  {
    kind: "video",
    src: "./thunderbird/video/road-test.m4v",
    poster: "./thunderbird/posters/road-test.jpg",
    captions: "./thunderbird/captions/road-test.vtt",
    title: "On the road again",
    alt: "Video of the completed Thunderbird driving on the street",
    filters: ["Classic Restoration", "Final Assembly"],
  },
  {
    kind: "video",
    src: "./thunderbird/video/engine-bay.m4v",
    poster: "./thunderbird/posters/engine-bay.jpg",
    captions: "./thunderbird/captions/engine-bay.vtt",
    title: "Engine-bay walkthrough",
    alt: "Video walkthrough of the Thunderbird engine bay",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
  {
    kind: "video",
    src: "./thunderbird/video/chassis-refinish.m4v",
    poster: "./thunderbird/posters/chassis-refinish.jpg",
    captions: "./thunderbird/captions/chassis-refinish.vtt",
    title: "Chassis refinishing",
    alt: "Video of refinishing work inside the Thunderbird chassis",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Chassis & Suspension"],
  },
  {
    kind: "video",
    src: "./thunderbird/video/rear-assembly.m4v",
    poster: "./thunderbird/posters/rear-assembly.jpg",
    captions: "./thunderbird/captions/rear-assembly.vtt",
    title: "Rear assembly and fitment",
    alt: "Video of rear lighting and trim assembly on the Thunderbird",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
  {
    kind: "video",
    src: "./thunderbird/video/door-lock-polishing.m4v",
    poster: "./thunderbird/posters/door-lock-polishing.jpg",
    captions: "./thunderbird/captions/door-lock-polishing.vtt",
    title: "Polishing the stainless-steel door locks",
    alt: "Video of Adam Paulson polishing stainless-steel Thunderbird door-lock hardware",
    filters: ["Classic Restoration", "Hands-On Craftsmanship", "Final Assembly"],
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("Classic Restoration");
  const driveTrackRef = useRef<HTMLDivElement>(null);
  const driveTrailRef = useRef<HTMLSpanElement>(null);
  const driveCarRef = useRef<HTMLImageElement>(null);
  const galleryCloseRef = useRef<HTMLButtonElement>(null);
  const t = content.en;

  const visibleThunderbirdMedia = thunderbirdMedia.filter((item) => item.filters.includes(galleryFilter));

  const openGallery = (filter: GalleryFilter) => {
    setGalleryFilter(filter);
    setGalleryOpen(true);
  };

  useEffect(() => {
    const track = driveTrackRef.current;
    const trail = driveTrailRef.current;
    const car = driveCarRef.current;
    if (!track || !trail || !car) return;

    let animationFrame = 0;
    const updateDrive = () => {
      const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollRange));
      const availableTravel = Math.max(0, track.clientWidth - car.offsetWidth);
      const carPosition = progress * availableTravel;

      car.style.transform = `translate3d(${carPosition}px, -50%, 0)`;
      trail.style.width = `${Math.min(track.clientWidth, carPosition + car.offsetWidth * 0.45)}px`;
      animationFrame = 0;
    };

    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateDrive);
    };

    updateDrive();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (!galleryOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    galleryCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [galleryOpen]);

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Adam Paulson — home">
          <span className="brand-mark">AP</span>
          <span>Adam Paulson</span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
          {t.nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
            type="button"
            aria-label={t.menuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className="scroll-drive" aria-hidden="true">
        <span className="scroll-drive__label">START</span>
        <div className="scroll-drive__track" ref={driveTrackRef}>
          <span className="scroll-drive__line" />
          <span className="scroll-drive__trail" ref={driveTrailRef} />
          <img className="scroll-drive__car" ref={driveCarRef} src="./sports-car.png" alt="" />
        </div>
        <span className="scroll-drive__label scroll-drive__label--finish">FINISH</span>
      </div>

      <section className="top-banner" aria-label="Adam Paulson — Automotive Engineering, Validation, and Diagnostics">
        <img src="./adam-banner.png" alt="Adam Paulson — Automotive Engineering, Validation, and Diagnostics" />
      </section>

      <section className="hero section-shell" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <h1 id="hero-heading">
            {t.heroTitle[0]}
            <em>{t.heroTitle[1]}</em>
          </h1>
          <p className="hero-text">{t.heroText}</p>
          <div className="tag-row">
            {t.heroTags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <div className="button-row">
            <a className="button button-primary" href="#expertise">{t.explore}<Arrow /></a>
            <a className="button button-ghost" href="#contact">{t.contact}</a>
          </div>
        </div>
        <div className="hero-index">AP / 01</div>
      </section>

      <section className="profile section-shell" id="about">
        <div className="section-heading">
          <p className="section-label">{t.aboutLabel}</p>
          <h2>{t.aboutTitle[0]} <em>{t.aboutTitle[1]}</em></h2>
        </div>
        <div className="profile-layout">
          <div className="profile-rule"><span>18+</span><i /></div>
          <div className="profile-copy">
            {t.aboutBody.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <div className="stats-grid">
          {t.stats.map(([value, label], index) => (
            <div className={`stat stat--${["engineering", "validation", "innovation"][index]}`} key={label}>
              <div className="stat-graphic" aria-hidden="true"><i /><i /><i /></div>
              <div className="stat-copy">
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="expertise section-shell" id="expertise">
        <div className="section-heading split-heading">
          <div>
            <p className="section-label">{t.expertiseLabel}</p>
            <h2>{t.expertiseTitle[0]} <em>{t.expertiseTitle[1]}</em></h2>
          </div>
          <p>{t.expertiseIntro}</p>
        </div>
        <div className="expertise-grid">
          {t.expertise.map((item) => (
            <article className="expertise-card" key={item.n}>
              <div className="card-top"><span>{item.n}</span><i /></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="card-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section-shell" id="experience">
        <div className="section-heading split-heading">
          <div>
            <p className="section-label">{t.experienceLabel}</p>
            <h2>{t.experienceTitle[0]} <em>{t.experienceTitle[1]}</em></h2>
          </div>
          <p>{t.experienceIntro}</p>
        </div>
        <div className="timeline">
          {t.roles.map((role, index) => (
            <article className="timeline-item" key={role.period + role.role}>
              <div className="timeline-meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <time>{role.period}</time>
              </div>
              <div className="timeline-content">
                <h3>{role.role}</h3>
                <p className="org">{role.org}</p>
                <ul>{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="research section-shell" id="research">
        <div className="section-heading">
          <p className="section-label">{t.researchLabel}</p>
          <h2>{t.researchTitle[0]} <em>{t.researchTitle[1]}</em></h2>
        </div>
        <div className="research-grid">
          <article className="research-feature">
            <div className="research-kicker"><span>{t.researchStatus}</span><i>R / 01</i></div>
            <h3>{t.researchName}</h3>
            <p>{t.researchText}</p>
            <div className="research-tags">{t.researchTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="energy-trace" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => <i key={i} style={{ height: `${18 + ((i * 17) % 54)}%` }} />)}
            </div>
          </article>
          <article className="innovation-card">
            <span className="award-year">2025</span>
            <div className="patent-mark"><span>IP</span></div>
            <h3>{t.innovationTitle}</h3>
            <p>{t.innovationText}</p>
          </article>
        </div>
      </section>

      <section className="education section-shell" id="education">
        <div className="section-heading split-heading">
          <div>
            <p className="section-label">{t.educationLabel}</p>
            <h2>{t.educationTitle[0]} <em>{t.educationTitle[1]}</em></h2>
          </div>
        </div>
        <div className="education-grid">
          <div className="degree-list">
            {t.degrees.map(([year, degree, school]) => (
              <article key={degree}>
                <span>{year}</span>
                <div><h3>{degree}</h3><p>{school}</p></div>
              </article>
            ))}
          </div>
          <div className="training-block">
            <h3>{t.certTitle}</h3>
            <div className="training-list">{t.certs.map((cert) => <span key={cert}>{cert}</span>)}</div>
          </div>
          <div className="tools-block">
            <h3>{t.toolsTitle}</h3>
            <div className="tool-cloud">{t.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="projects section-shell" id="projects">
        <div className="section-heading split-heading">
          <div>
            <p className="section-label">{t.projectsLabel}</p>
            <h2>{t.projectsTitle[0]} <em>{t.projectsTitle[1]}</em></h2>
          </div>
          <p>{t.projectsIntro}</p>
        </div>
        <article className="project-feature">
          <div className="project-feature__copy">
            <div className="project-meta">
              <span>{t.featuredProject.n}</span>
              <i>{t.featuredProject.status}</i>
            </div>
            <p className="project-feature__kicker">{t.featuredProject.kicker}</p>
            <h3>{t.featuredProject.title}</h3>
            <p>{t.featuredProject.text}</p>
            <div className="card-tags project-tag-buttons">
              {t.featuredProject.tags.map((tag) => (
                <button
                  className="project-tag-button"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => openGallery(tag)}
                  key={tag}
                >
                  {tag}<span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <button className="project-gallery-cta" type="button" aria-haspopup="dialog" onClick={() => openGallery("Classic Restoration")}>
              <span>View the complete build story</span>
              <strong>13 photos · 5 videos</strong>
            </button>
          </div>
          <div className="project-feature__gallery" aria-label="Classic Thunderbird restoration gallery">
            {t.featuredProject.images.map((image, index) => (
              <figure className={index === 0 ? "project-feature__image project-feature__image--main" : "project-feature__image"} key={image.src}>
                <img src={image.src} alt={image.alt} />
              </figure>
            ))}
          </div>
        </article>
        {galleryOpen && (
          <div className="project-gallery-modal" role="dialog" aria-modal="true" aria-labelledby="thunderbird-gallery-title">
            <div className="project-gallery-panel">
              <header className="project-gallery-header">
                <div>
                  <p>Complete build story</p>
                  <h3 id="thunderbird-gallery-title">Classic Thunderbird Restoration</h3>
                </div>
                <button ref={galleryCloseRef} className="project-gallery-close" type="button" aria-label="Close Thunderbird gallery" onClick={() => setGalleryOpen(false)}>×</button>
              </header>
              <div className="project-gallery-filters" role="group" aria-label="Filter Thunderbird media">
                {galleryFilters.map((filter) => (
                  <button
                    className={galleryFilter === filter ? "is-active" : ""}
                    type="button"
                    aria-pressed={galleryFilter === filter}
                    onClick={() => setGalleryFilter(filter)}
                    key={filter}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <div className="project-gallery-summary">
                <span>{visibleThunderbirdMedia.length} media items</span>
                <p>Every stage tells part of the story—from the stripped shell and chassis work to final assembly and the first drive.</p>
              </div>
              <div className="project-gallery-grid">
                {visibleThunderbirdMedia.map((media) => (
                  <figure className={media.kind === "video" ? "project-gallery-item is-video" : "project-gallery-item"} key={media.src}>
                    {media.kind === "image" ? (
                      <img src={media.src} alt={media.alt} loading="lazy" />
                    ) : (
                      <video controls preload="metadata" poster={media.poster} playsInline aria-label={media.alt}>
                        <source src={media.src} type="video/mp4" />
                        <track kind="captions" src={media.captions} srcLang="en" label="English" />
                        Your browser does not support embedded video.
                      </video>
                    )}
                    <figcaption>
                      <span>{media.kind === "video" ? "VIDEO" : "PHOTO"}</span>
                      {media.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        )}
        <div className="projects-grid">
          {t.projects.map((project) => (
            <article className="project-card" key={project.n}>
              <div className="project-meta"><span>{project.n}</span><i>{project.status}</i></div>
              <div className="project-gauge" aria-hidden="true"><span /></div>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <div className="card-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="contact-panel">
          <div>
            <p className="section-label">{t.contactLabel}</p>
            <h2>{t.contactTitle[0]} <em>{t.contactTitle[1]}</em></h2>
            <p className="contact-text">{t.contactText}</p>
          </div>
          <div className="contact-actions">
            <a href="mailto:apaul3129@gmail.com">{t.email}<Arrow /></a>
            <a href="https://www.linkedin.com/in/adam-paulson-a8390049" target="_blank" rel="noreferrer">{t.linkedin}<Arrow /></a>
            <span>{t.location}</span>
          </div>
          <div className="contact-watermark">AP</div>
        </div>
      </section>

      <footer className="footer section-shell">
        <a className="brand" href="#top"><span className="brand-mark">AP</span><span>Adam Paulson</span></a>
        <p>{t.footer}</p>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
