import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  Gift,
  Globe2,
  Grid2X2,
  Headphones,
  Home,
  Info,
  Landmark,
  Lightbulb,
  LockKeyhole,
  Megaphone,
  Mic2,
  PiggyBank,
  Play,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import womanPhone from "./assets/woman-phone.png";
import womanFlag from "./assets/woman-flag.png";
import walletAsset from "./assets/wallet.png";
import piggyAsset from "./assets/piggy.png";
import calculatorAsset from "./assets/calculator.png";
import loanBagAsset from "./assets/loan-bag.png";
import giftAsset from "./assets/gift.png";
import rewardsWalletAsset from "./assets/rewards-wallet.png";
import shieldAsset from "./assets/security-shield.png";
import saathiLogoMark from "./assets/saathi-logo-mark.png";
import profileWoman from "./assets/profile-woman.png";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "goals", label: "Goals", icon: Target },
  { id: "borrow", label: "Borrow", icon: Wallet },
  { id: "rewards", label: "Rewards", icon: Gift },
  { id: "more", label: "More", icon: Grid2X2 },
];

const copy = {
  en: {
    morning: "Good morning,",
    helper: "We're here to make money simple for you.",
    language: "Language",
    hear: "Hear this screen",
    play: "Tap to listen in your language",
    total: "Total Balance",
    safe: "Safe. Simple. Saathi.",
    add: "Add Money",
    tip: "Saathi Tip",
  },
  hi: {
    morning: "सुप्रभात,",
    helper: "हम पैसे को आसान बनाने में आपकी मदद करते हैं.",
    language: "भाषा",
    hear: "यह स्क्रीन सुनें",
    play: "अपनी भाषा में सुनने के लिए टैप करें",
    total: "कुल बैलेंस",
    safe: "सुरक्षित. सरल. साथी.",
    add: "पैसे जोड़ें",
    tip: "साथी सुझाव",
  },
  te: {
    morning: "శుభోదయం,",
    helper: "డబ్బును సులభంగా చేయడంలో మేము మీతో ఉన్నాము.",
    language: "భాష",
    hear: "ఈ స్క్రీన్ వినండి",
    play: "మీ భాషలో వినడానికి టాప్ చేయండి",
    total: "మొత్తం బ్యాలెన్స్",
    safe: "సురక్షితం. సులువు. సాథి.",
    add: "డబ్బు జోడించండి",
    tip: "సాథి చిట్కా",
  },
};

const languages = [
  { id: "en", label: "English" },
  { id: "hi", label: "हिंदी" },
  { id: "te", label: "తెలుగు" },
];

const prdSections = [
  {
    id: "brief",
    nav: "Vision",
    screen: "welcome",
    number: "01",
    title: "A respectful concept for SAATHI's existing app",
    proof: "Welcome screen",
    bullets: [
      "SAATHI already has strong mobile surfaces: account, goals, borrow, rewards, health, documents, KYC, and settings.",
      "This concept explores guidance at the exact moment a user makes a money decision.",
      "The six embedded ideas turn common actions into short, contextual guidance.",
      "The product goal is simple: help users save smarter, borrow responsibly, and feel in control.",
    ],
    changes: [
      ["What changed", "Moved financial education into the existing product flows instead of asking users to visit a separate education area."],
      ["Why changed", "A beginner needs the explanation beside the decision, not after they leave the flow."],
      ["What was added", "Saathi Tip cards, info chips, bottom-sheet explainers, audio explainers, safety strips, and simple examples."],
      ["Why it matters", "These reusable components make guidance consistent without redesigning every screen from scratch."],
    ],
    metrics: [
      ["Activation", "First guided action completed"],
      ["Clarity", "Explanation marked helpful"],
      ["Trust", "KYC or safety flow completed"],
      ["Habit", "Weekly return to goals or health"],
    ],
    why: "The case study shows how customer understanding can be supported without changing the app people already use.",
  },
  {
    id: "onboarding",
    nav: "Onboarding",
    screen: "how",
    number: "02",
    title: "Explain the product before asking for trust",
    proof: "How Saathi works",
    bullets: [
      "The second welcome page is where Saathi earns permission to guide the user.",
      "Instead of dropping users into financial tools, it explains the core promise: save in small amounts, track goals, and earn rewards.",
      "Language choice and audio support make the walkthrough accessible for users who are not confident with finance apps.",
      "This moment sets the tone for the whole product: simple, local, and action-oriented.",
    ],
    changes: [
      ["What changed", "Onboarding becomes a confidence-building product step instead of a decorative intro."],
      ["Why changed", "Users are more likely to trust later money prompts when they first understand how Saathi helps."],
      ["What was added", "Plain-language walkthrough cards, voice playback, local language entry points, and progressive disclosure."],
      ["Why it matters", "The user understands the product before facing KYC, goals, loans, or financial health scoring."],
    ],
    metrics: [
      ["Activation", "How-it-works completed"],
      ["Accessibility", "Language or audio used"],
      ["Confidence", "User starts first guided task"],
      ["Risk", "Drop-off before Home"],
    ],
    why: "This is the transition from a friendly app to a trusted financial companion.",
  },
  {
    id: "account",
    nav: "Home",
    screen: "home",
    number: "03",
    title: "Make the dashboard teach, not just display",
    proof: "Account and home dashboard",
    bullets: [
      "The original account/home flow showed balance, goals, financial health, language, and tips.",
      "For new users, those features can still feel like disconnected finance widgets.",
      "The improvement adds trust-building explainers during onboarding and account setup.",
      "Each explainer answers what the feature does, why it is safe, and what the next action is.",
    ],
    changes: [
      ["What changed", "Home becomes a guided first session, not just a dashboard."],
      ["Why changed", "Users with low finance confidence need reassurance before they trust balances, KYC, goals, or health scores."],
      ["What was added", "Short 'How Saathi works' cards, Saathi Tip prompts, info chips, and voice playback."],
      ["Why it matters", "The user can understand the app while using it, without reading a long help article."],
    ],
    metrics: [
      ["North star", "Weekly confident money action"],
      ["Activation", "Home reached after onboarding"],
      ["Guidance", "Explainer or audio used"],
      ["Trust risk", "Drop-off before KYC or goal creation"],
    ],
    why: "This proves Saathi can convert a dashboard into a guided first session.",
  },
  {
    id: "goals",
    nav: "Goals",
    screen: "goals",
    number: "04",
    title: "Turn saving into a small repeatable habit",
    proof: "Goals screen",
    bullets: [
      "The original goal flow helped users create saving targets and track progress.",
      "The planned change explains what a small daily or weekly saving habit becomes over time.",
      "Goal creation should show simple examples such as saving Rs 50 per day or Rs 1,500 per month.",
      "The flow teaches why goals matter while the user is already motivated to create one.",
    ],
    changes: [
      ["What changed", "Goal creation becomes an education moment about habit, time, and realistic contribution size."],
      ["Why changed", "Many users understand 'save money' but not how small repeated amounts create a meaningful buffer."],
      ["What was added", "Goal explanation chip, audio prompt, examples, and progress framing around everyday needs."],
      ["Why it matters", "The user understands the saving habit while creating their first target."],
    ],
    metrics: [
      ["Activation", "First goal created"],
      ["Understanding", "User understands daily/monthly saving link"],
      ["Behavior", "First contribution started"],
      ["Retention", "Return to goal within 7 days"],
    ],
    why: "This shows the app can build better money habits through a useful task, not a lecture.",
  },
  {
    id: "borrow",
    nav: "Borrow",
    screen: "borrow",
    number: "05",
    title: "Put responsible borrowing before conversion",
    proof: "Borrow screen",
    bullets: [
      "The original borrow screen showed loan amount, approval, digital process, and flexible EMI.",
      "The improvement adds a short decision check before the user acts on borrowing.",
      "Users should understand EMI, interest, affordability, and repayment comfort before applying.",
      "The product separates responsible borrowing education from conversion pressure.",
    ],
    changes: [
      ["What changed", "Borrowing is framed as a decision to understand, not only an offer to accept."],
      ["Why changed", "First-time borrowers can make harmful choices if EMI and interest are unclear."],
      ["What was added", "Before-you-borrow card, EMI explainer, interest explainer, and comfortable repayment guidance."],
      ["Why it matters", "The app builds trust by helping users avoid over-borrowing."],
    ],
    metrics: [
      ["Education", "EMI explainer opened"],
      ["Readiness", "Eligibility check started after explainer"],
      ["Safety", "Comfortable EMI selected"],
      ["Risk", "Loan flow abandonment reason"],
    ],
    why: "This is a high-signal PM tradeoff: responsible education before monetization.",
  },
  {
    id: "rewards",
    nav: "Rewards",
    screen: "rewards",
    number: "06",
    title: "Keep motivation separate from real savings",
    proof: "Rewards screen",
    bullets: [
      "The original rewards area gave users tokens, offers, and cashback-style motivation.",
      "The planned change clarifies that rewards are not the same as savings balance.",
      "Users should understand what they earned, why they earned it, and how it can be used.",
      "The section protects users from confusing promotional value with real saved money.",
    ],
    changes: [
      ["What changed", "Rewards clearly separate incentives, cashback, and actual savings."],
      ["Why changed", "Customers can overestimate financial progress if rewards and savings are visually blended."],
      ["What was added", "Reward explanation cards, token definition, cashback explainer, and distinction from savings balance."],
      ["Why it matters", "This keeps motivation high without misleading the user about their money."],
    ],
    metrics: [
      ["Understanding", "User understands rewards are separate from savings"],
      ["Engagement", "Reward detail opened"],
      ["Behavior", "Rewards used appropriately"],
      ["Risk", "Support questions about token value"],
    ],
    why: "This shows customer-first thinking: motivate behavior without creating financial confusion.",
  },
  {
    id: "health",
    nav: "Health",
    screen: "health",
    number: "07",
    title: "Make financial health feel coachable",
    proof: "Financial health score",
    bullets: [
      "The original health score helped users assess their financial wellness.",
      "The change turns the score into coaching: what affected it, why it matters, and what to do next.",
      "Health should connect savings habits, goal progress, repayments, and responsible borrowing.",
      "The score must be educational, not a mysterious judgment.",
    ],
    changes: [
      ["What changed", "Assessment becomes coaching with clear drivers and next actions."],
      ["Why changed", "A score alone can feel intimidating unless users understand how to improve it."],
      ["What was added", "Reason labels, habit explanations, improvement actions, and score meaning prompts."],
      ["Why it matters", "Users understand how daily behavior affects their financial health."],
    ],
    metrics: [
      ["Clarity", "Score explanation opened"],
      ["Behavior", "Improvement action selected"],
      ["Outcome", "Habit completion rate"],
      ["Retention", "Health reviewed weekly"],
    ],
    why: "This gives the hiring reviewer evidence that the product can teach and change behavior.",
  },
  {
    id: "support",
    nav: "Trust",
    screen: "more",
    number: "08",
    title: "Keep safety close to sensitive actions",
    proof: "Support, documents, card, settings",
    bullets: [
      "The original More area contained documents, support, virtual card, language, KYC, and settings.",
      "The planned layer makes safety and help visible where trust questions appear.",
      "Users should see plain-language help for documents, KYC, card safety, OTP/PIN warnings, and support.",
      "This reduces fear at sensitive moments instead of hiding answers in a support center.",
    ],
    changes: [
      ["What changed", "Support and safety become contextual product surfaces, not only menu items."],
      ["Why changed", "Users lose trust quickly when document, KYC, or card actions feel risky or unclear."],
      ["What was added", "Safety strip, simple document explanations, help cards, settings guidance, and OTP/PIN warning."],
      ["Why it matters", "The user can recover confidence without leaving the flow."],
    ],
    metrics: [
      ["Trust", "Safety message seen"],
      ["Support", "Self-serve answer rate"],
      ["Completion", "Document or KYC task completed"],
      ["Risk", "Fraud/confusion support contacts"],
    ],
    why: "This shows operational maturity: the product anticipates confusion and gives help at the point of risk.",
  },
  {
    id: "roadmap",
    nav: "Launch plan",
    screen: "kyc",
    number: "09",
    title: "Pilot plan: validate before scaling",
    proof: "Action plan and launch readiness",
    bullets: [
      "The six ideas should ship as contextual guidance across the existing V1 flows.",
      "Private beta should validate whether users understand goals, borrowing, rewards, health, and safety better.",
      "Reusable components keep the scope realistic: tip card, info chip, audio explainer, bottom sheet, safety strip, examples.",
      "Future work can add deeper transaction intelligence only after clarity and trust metrics improve.",
    ],
    changes: [
      ["What changed", "Roadmap priority shifts from adding more finance features to proving clarity in current flows."],
      ["Why changed", "If users do not understand the existing app, more integrations will create more confusion."],
      ["What was added", "Launch gates for clarity, trust, support, and weekly habit metrics."],
      ["Why it matters", "This proves product judgment: measure customer confidence before scaling complexity."],
    ],
    metrics: [
      ["Beta", "300-500 guided users"],
      ["Clarity gate", "Helpful explanation rate"],
      ["Trust gate", "KYC/support confusion down"],
      ["Habit gate", "Weekly review and goal return"],
    ],
    why: "Contextual guidance helps users make better decisions without turning Saathi into a classroom.",
  },
];

function decisionLabel(label) {
  return {
    "What changed": "Product move",
    "Why changed": "Customer insight",
    "What was added": "Layer added",
    "Why it matters": "Outcome",
  }[label] || label;
}

const summaryCopy = {
  brief: {
    original: "New users see many finance surfaces, but may not know what Saathi helps them do first.",
    vision: "Keep the existing app intact and add guidance only at real decision points.",
    output: "A calmer V1 that makes onboarding, saving, borrowing, rewards, health, and trust feel connected.",
    signal: "Onboarding completion, first action completion, and helpful-explanation rate improve together.",
  },
  onboarding: {
    original: "A first-time user may not know what Saathi does, whether it is safe, or how to use it in their language.",
    vision: "Start with language, voice, and simple safety before asking for financial action.",
    output: "User understands the product promise and reaches Home with enough context to continue.",
    signal: "Onboarding continue rate, language selection, voice usage, and first action completion.",
  },
  account: {
    original: "Home showed useful widgets, but the relationship between balance, goals, health, and KYC was not obvious.",
    vision: "Use Home as the command center: current state, next action, and trust prompt in one place.",
    output: "User can answer what is happening and what to do next without hunting through tabs.",
    signal: "Home-to-goal, Home-to-KYC, tip interaction, and support confusion rate.",
  },
  goals: {
    original: "Goal creation existed, but saving could still feel abstract for a beginner.",
    vision: "Show the practical value of a small repeatable amount at the point of goal creation.",
    output: "User sees how a daily action becomes a monthly target.",
    signal: "First goal created, first contribution, repeat goal visit, and reminder response.",
  },
  borrow: {
    original: "Borrow surfaced a loan offer before fully grounding repayment understanding.",
    vision: "Put EMI, interest, and comfort range before eligibility action.",
    output: "User understands affordability before starting a loan flow.",
    signal: "EMI explainer opens, eligibility starts after explainer, and abandonment reason quality.",
  },
  rewards: {
    original: "Rewards motivated users, but rewards, cashback, and real savings could be mentally mixed.",
    vision: "Separate incentive value from actual savings while keeping the reward loop motivating.",
    output: "User knows what they earned and what is still their saved money.",
    signal: "Reward detail opens, cashback explainer usage, and fewer token-value questions.",
  },
  health: {
    original: "Financial Health gave a score, but a score without explanation can feel like a judgment.",
    vision: "Connect the score to habits the user can actually improve.",
    output: "User sees why the score changed and which action can improve it.",
    signal: "Score detail opens, improvement action selected, and weekly health review.",
  },
  support: {
    original: "More grouped important services, but sensitive actions still needed clearer safety context.",
    vision: "Keep documents, KYC, card, settings, and help close to plain-language trust cues.",
    output: "User can find help and complete sensitive tasks without feeling exposed.",
    signal: "Document/KYC completion, safety message views, and fewer avoidable support contacts.",
  },
  roadmap: {
    original: "Week 0-1: audit current flows, define target users, list assumptions, and align success metrics with design, engineering, compliance, and support.",
    vision: "Week 2-3: run 8-12 user research sessions, finalize requirements, prioritize the guidance components, and lock MVP scope.",
    output: "Week 4-6: build the contextual guidance layer, QA key flows, and run a private beta with onboarding, goals, borrow, rewards, health, KYC, and support tasks.",
    signal: "Launch gate: improve onboarding completion, first goal creation, explainer usefulness, KYC completion, and reduce avoidable support confusion.",
  },
};

function getSectionSummary(section) {
  const copy = summaryCopy[section.id];
  if (section.id === "roadmap") {
    return [
      ["Discover", copy.original],
      ["Define", copy.vision],
      ["Build + beta", copy.output],
      ["Launch gate", copy.signal],
    ];
  }

  return [
    ["User problem", copy.original],
    ["Product decision", copy.vision],
    ["UX intervention", copy.output],
    ["Success metric", copy.signal],
  ];
}

function App() {
  const [activeSection, setActiveSection] = useState(prdSections[0].id);
  const [isAtDocumentEnd, setIsAtDocumentEnd] = useState(false);
  const [syncVersion, setSyncVersion] = useState(0);
  const [deviceScale, setDeviceScale] = useState(0.74);
  const prdScrollRef = useRef(null);
  const prototypePanelRef = useRef(null);
  const sectionRefs = useRef({});
  const navItemRefs = useRef({});
  const activePrd = prdSections.find((section) => section.id === activeSection) || prdSections[0];
  const prototypeScreen = isAtDocumentEnd ? prdSections[0].screen : activePrd.screen;
  const prototypeControlVersion = syncVersion + (isAtDocumentEnd ? 10000 : 0);

  useEffect(() => {
    const root = prdScrollRef.current;
    if (!root) return undefined;
    let frame = 0;

    const syncFromScroll = () => {
      const atEnd = root.scrollTop + root.clientHeight >= root.scrollHeight - 12;
      const marker = root.scrollTop + root.clientHeight * 0.35;
      const current = prdSections.reduce((match, section) => {
        const node = sectionRefs.current[section.id];
        if (!node) return match;
        const top = node.offsetTop - root.offsetTop;
        return top <= marker ? section.id : match;
      }, prdSections[0].id);

      setActiveSection(current);
      setIsAtDocumentEnd(atEnd);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(syncFromScroll);
    };

    root.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      root.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const activeTab = navItemRefs.current[activeSection];
    const navScroller = activeTab?.parentElement;
    if (!activeTab || !navScroller) return;

    const centeredLeft = activeTab.offsetLeft - navScroller.clientWidth / 2 + activeTab.offsetWidth / 2;
    navScroller.scrollTo({
      left: Math.max(0, centeredLeft),
      behavior: "smooth",
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    const panel = prototypePanelRef.current;
    if (!panel) return undefined;

    let frame = 0;

    const updateScale = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const styles = window.getComputedStyle(panel);
        const rect = panel.getBoundingClientRect();
        const paddingX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
        const paddingY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
        const isNarrow = window.innerWidth <= 860;
        const availableWidth = Math.max(180, rect.width - paddingX);
        const visibleHeight = isNarrow ? window.innerHeight : rect.height;
        const availableHeight = Math.max(320, visibleHeight - paddingY);
        const maxScale = isNarrow
          ? 0.72
          : window.innerHeight >= 960
            ? 0.9
            : window.innerHeight >= 820
              ? 0.82
              : 0.74;
        const nextScale = Math.min(maxScale, availableWidth / 430, availableHeight / 896);
        const fittedScale = Math.max(0.4, Math.floor(nextScale * 100) / 100);

        setDeviceScale((current) => (Math.abs(current - fittedScale) > 0.005 ? fittedScale : current));
      });
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(panel);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateScale);
      resizeObserver.disconnect();
    };
  }, [activeSection]);

  function jumpTo(sectionId) {
    setActiveSection(sectionId);
    setIsAtDocumentEnd(false);
    setSyncVersion((version) => version + 1);
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="prd-walkthrough">
      <aside
        className="prototype-panel"
        ref={prototypePanelRef}
        style={{ "--device-scale": deviceScale }}
      >
        <div className="prototype-device" aria-label="Saathi mobile prototype">
          <SaathiMobileApp controlledScreen={prototypeScreen} controlVersion={prototypeControlVersion} />
        </div>
      </aside>

      <section className="prd-panel">
        <div className="prd-brand">
          <SaathiLogo />
        </div>
        <header className="prd-hero">
          <p className="prd-hero-label">Independent concept PRD</p>
          <h1>SAATHI Concept PRD: In-App Guidance Layer</h1>
          <p>
            A respectful case study for SAATHI's existing mobile product. This
            document explores how contextual guidance could support onboarding,
            saving, borrowing, rewards, health, and trust moments.
          </p>
          <div className="prd-meta">
            <span>Perspective: Product + UX</span>
            <span>Format: Concept case study</span>
            <span>Context: Existing SAATHI app</span>
            <span>Scope: Guidance layer</span>
          </div>
        </header>

        <div className="prd-nav-wrap">
          <nav className="prd-section-nav" aria-label="PRD sections">
            {prdSections.map((section) => (
              <button
              key={section.id}
              ref={(node) => {
                navItemRefs.current[section.id] = node;
              }}
              className={section.id === activeSection ? "is-active" : ""}
              onClick={() => jumpTo(section.id)}
            >
                {section.nav}
              </button>
            ))}
          </nav>
        </div>

        <div className="prd-scroll-area" ref={prdScrollRef}>
          {prdSections.map((section) => (
            <article
              id={section.id}
              className={`prd-doc-section ${section.id === activeSection ? "is-active" : ""}`}
              key={section.id}
              ref={(node) => {
                sectionRefs.current[section.id] = node;
              }}
            >
              <div className="prd-section-title">
                <span className="section-number">{section.number}</span>
                <div>
                  <p className="prd-eyebrow">{section.proof}</p>
                  <h2>{section.title}</h2>
                </div>
              </div>

              <div className="section-decision-list">
                {getSectionSummary(section).map(([label, value]) => (
                  <div key={`${section.id}-${label}`}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function SaathiMobileApp({ controlledScreen = "welcome", controlVersion = 0 }) {
  const [screen, setScreen] = useState(controlledScreen);
  const [previous, setPrevious] = useState("home");
  const [language, setLanguage] = useState("en");
  const [playing, setPlaying] = useState("");
  const [sheet, setSheet] = useState(null);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [showBalance, setShowBalance] = useState(true);
  const [expanded, setExpanded] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [kycStep, setKycStep] = useState(0);
  const [toggles, setToggles] = useState({
    voice: true,
    biometric: true,
    appLock: true,
    notifications: true,
  });
  const scrollRef = useRef(null);

  const t = copy[language];

  useEffect(() => {
    if (!controlledScreen) return;
    setPrevious(screen);
    setScreen(controlledScreen);
    setSheet(null);
    setModal(null);
  }, [controlledScreen, controlVersion]);

  useLayoutEffect(() => {
    const resetScroll = () => {
      scrollRef.current?.scrollTo({ top: 0, left: 0 });
      document.querySelectorAll(".scroll-area").forEach((area) => {
        area.scrollTop = 0;
      });
    };

    resetScroll();
    requestAnimationFrame(resetScroll);
  }, [screen]);

  function navigate(next) {
    setPrevious(screen);
    setScreen(next);
    setSheet(null);
    setModal(null);
  }

  function goBack() {
    setScreen(previous || "more");
    setSheet(null);
    setModal(null);
  }

  function flash(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function playVoice(id) {
    setPlaying(id);
    window.setTimeout(() => setPlaying(""), 2000);
  }

  const activeTab = useMemo(() => {
    if (screen === "health") return "home";
    if (["kyc", "settings", "profile", "notifications", "documents"].includes(screen)) return "more";
    if (navItems.some((item) => item.id === screen)) return screen;
    return "";
  }, [screen]);

  const screenProps = {
    t,
    language,
    setLanguage,
    playing,
    playVoice,
    navigate,
    setSheet,
    setModal,
    flash,
    showBalance,
    setShowBalance,
    expanded,
    setExpanded,
    goalAmount,
    setGoalAmount,
    kycStep,
    setKycStep,
    toggles,
    setToggles,
    goBack,
  };

  return (
    <div className="phone-shell">
      <div className="phone-screen">
        <StatusBar />
        <AnimatePresence mode="wait">
          <motion.main
            ref={scrollRef}
            key={screen}
            className="scroll-area"
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {screen === "welcome" && <WelcomeScreen {...screenProps} />}
            {screen === "how" && <HowScreen {...screenProps} />}
            {screen === "home" && <HomeScreen {...screenProps} />}
            {screen === "goals" && <GoalsScreen {...screenProps} />}
            {screen === "borrow" && <BorrowScreen {...screenProps} />}
            {screen === "rewards" && <RewardsScreen {...screenProps} />}
            {screen === "health" && <HealthScreen {...screenProps} />}
            {screen === "more" && <MoreScreen {...screenProps} />}
            {screen === "kyc" && <KycScreen {...screenProps} />}
            {screen === "settings" && <SettingsScreen {...screenProps} />}
            {screen === "profile" && <ProfileScreen {...screenProps} />}
            {screen === "notifications" && <NotificationsScreen {...screenProps} />}
            {screen === "documents" && <DocumentsScreen {...screenProps} />}
          </motion.main>
        </AnimatePresence>

        {!["welcome", "how"].includes(screen) && (
          <BottomNav active={activeTab} navigate={navigate} />
        )}

        <AnimatePresence>
          {sheet && (
            <BottomSheet title={sheetTitle(sheet)} onClose={() => setSheet(null)}>
              {sheet === "addMoney" && <AddMoneySheet flash={flash} setSheet={setSheet} />}
              {sheet === "goal" && <GoalSheet flash={flash} setSheet={setSheet} />}
              {sheet === "loan" && <LoanSheet flash={flash} setSheet={setSheet} />}
              {sheet === "cashback" && <CashbackSheet />}
              {sheet === "improve" && <ImproveSheet flash={flash} setSheet={setSheet} />}
              {sheet === "support" && <SupportSheet />}
              {sheet === "language" && (
                <LanguageSheet
                  language={language}
                  setLanguage={setLanguage}
                  setSheet={setSheet}
                />
              )}
            </BottomSheet>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {modal && (
            <Modal onClose={() => setModal(null)}>
              {modal === "emi" && (
                <Explainer
                  icon={Landmark}
                  title="What is EMI?"
                  body="EMI is one fixed monthly payment. It includes a part of your loan and a part of the interest."
                />
              )}
              {modal === "interest" && (
                <Explainer
                  icon={CircleDollarSign}
                  title="How interest works"
                  body="Interest is the extra cost for borrowing. A smaller loan and shorter time usually means less interest."
                />
              )}
              {modal === "rewards" && (
                <Explainer
                  icon={Gift}
                  title="Reward Details"
                  body="You have saved ₹6,000, earned 120.0 Saathi Tokens, and received ₹750 cashback. Rewards are separate from savings."
                />
              )}
              {modal === "virtual" && (
                <Explainer
                  icon={CreditCard}
                  title="Virtual Card"
                  body="Complete KYC verification to unlock your Saathi virtual card and safer digital payments."
                />
              )}
              {modal === "pin" && (
                <Explainer
                  icon={LockKeyhole}
                  title="Change PIN"
                  body="A secure PIN update flow would open here. Saathi never asks you to share your OTP or PIN."
                />
              )}
              {modal?.startsWith?.("habit") && (
                <Explainer
                  icon={Star}
                  title={modal.replace("habit-", "")}
                  body="This habit affects your score. Saathi will suggest small weekly actions to improve it."
                />
              )}
            </Modal>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div
              className="absolute bottom-28 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-2xl"
              initial={{ opacity: 0, y: 20, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 20, x: "-50%" }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex h-10 items-center justify-between px-16 text-[13px] font-semibold text-black">
      <span>9:30</span>
      <div className="flex items-center gap-2">
        <span className="text-xs">⌁</span>
        <span className="h-3 w-4 rounded-sm border-b-2 border-r-2 border-black" />
        <span className="h-4 w-2 rounded-sm bg-black" />
        <span>100%</span>
      </div>
    </div>
  );
}

function SaathiLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <img src={saathiLogoMark} alt="" className="h-9 w-auto object-contain" />
      <span className="text-[25px] font-bold tracking-[0px] text-slate-950">saathi</span>
    </div>
  );
}

function TopHeader({ back, goBack, navigate, actions = true }) {
  return (
    <header className="mb-7 mt-9 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {back && (
          <button
            aria-label="Back"
            className="tap grid h-10 w-10 place-items-center rounded-full border border-violet-100 bg-white/80 text-slate-800 shadow-sm"
            onClick={goBack}
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <SaathiLogo />
      </div>
      {actions && (
        <div className="flex items-center gap-4">
          <button className="relative grid h-11 w-11 place-items-center text-slate-950" aria-label="Notifications" onClick={() => navigate?.("notifications")}>
            <Bell size={24} strokeWidth={2.15} />
            <span className="absolute right-2 top-2 h-3 w-3 rounded-full bg-[#dc4ed6]" />
          </button>
          <button className="grid h-14 w-14 place-items-center rounded-full border border-white/80 bg-pink-100/70 text-[17px] font-bold text-violet-600 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_4px_14px_rgba(123,63,242,0.13)]" onClick={() => navigate?.("profile")}>
            SC
          </button>
        </div>
      )}
    </header>
  );
}

function PageTitle({ title, subtitle, image, imageClass = "", compact = false }) {
  return (
    <section className={`relative mb-5 overflow-visible ${compact ? "min-h-[124px]" : "min-h-[140px]"}`}>
      <h1 className={`relative z-10 max-w-[245px] font-bold leading-tight tracking-[0px] text-slate-950 ${compact ? "text-[30px]" : "text-[34px]"}`}>
        {title}
      </h1>
      <p className={`relative z-10 mt-3 max-w-[205px] text-slate-500 ${compact ? "text-[15px] leading-6" : "text-[17px] leading-7"}`}>{subtitle}</p>
      {image && (
        <img
          src={image}
          alt=""
          className={`asset-fade asset-hero pointer-events-none absolute right-1 top-0 object-contain ${compact ? "max-h-[108px] max-w-[145px]" : "max-h-[134px] max-w-[174px]"} ${imageClass}`}
        />
      )}
    </section>
  );
}

function GradientButton({ children, onClick, className = "", icon: Icon = Plus }) {
  return (
    <button
      className={`tap gradient-fill flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-[17px] font-semibold text-white shadow-[0_12px_24px_rgba(123,63,242,0.20)] ${className}`}
      onClick={onClick}
    >
      {Icon && <Icon size={24} strokeWidth={2.2} />}
      {children}
    </button>
  );
}

function GlassCard({ children, className = "", onClick }) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={`glass tap w-full rounded-[24px] text-left ${className}`}
    >
      {children}
    </Comp>
  );
}

function VoiceCard({ id, title, subtitle, playing, playVoice }) {
  const isPlaying = playing === id;
  return (
    <GlassCard className="flex items-center gap-4 px-5 py-[18px]" onClick={() => playVoice(id)}>
      <span className="soft-icon">
        <Megaphone size={28} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-bold text-slate-950">{isPlaying ? "Playing..." : title}</span>
        <span className="mt-1 block text-[14px] leading-5 text-slate-500">{subtitle}</span>
      </span>
      <span className="grid h-12 w-12 place-items-center rounded-full border border-violet-100 bg-white/70 text-violet-600">
        {isPlaying ? <Mic2 size={21} /> : <Play size={21} fill="currentColor" />}
      </span>
    </GlassCard>
  );
}

function LanguageSelector({ language, setLanguage, label = "Language" }) {
  return (
    <div className="flex items-center gap-3 py-1">
      {label && (
        <div className="flex min-w-[118px] items-center gap-3 text-[15px] font-semibold text-slate-500">
          <Globe2 size={25} />
          <span>{label}</span>
        </div>
      )}
      <div className="grid flex-1 grid-cols-3 gap-2">
        {languages.map((item) => (
          <button
            key={item.id}
            onClick={() => setLanguage(item.id)}
            className={`tap min-w-0 rounded-full border px-2 py-3 text-[13px] font-medium leading-none ${
              language === item.id
                ? "border-violet-500 bg-white text-violet-600 shadow-sm"
                : "border-slate-200 bg-white/45 text-slate-500"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SaathiTip({ children }) {
  return (
    <GlassCard className="tip-card relative flex min-h-[112px] items-center gap-4 overflow-hidden px-5 py-4">
      <span className="grid h-16 w-16 flex-[0_0_auto] place-items-center rounded-full bg-[radial-gradient(circle,rgba(255,218,248,0.98)_0%,rgba(255,226,250,0.9)_48%,rgba(255,241,253,0.52)_72%,rgba(255,246,254,0)_100%)] text-pink-500">
        <Lightbulb size={30} />
      </span>
      <span className="relative z-10 flex-1 pr-16">
        <span className="block text-[16px] font-bold text-violet-600">Saathi Tip</span>
        <span className="mt-2 block max-w-[210px] text-[14px] leading-5 text-slate-500">{children}</span>
      </span>
      <img src={piggyAsset} alt="" className="asset-fade absolute right-3 top-3 h-[68px] w-24 object-contain opacity-50" />
    </GlassCard>
  );
}

function ProgressRing({ value = 60, size = 76 }) {
  return (
    <div
      className="grid place-items-center rounded-full"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(#cf4ad1 ${value * 2.4}deg, #5d73f1 ${value * 3.6}deg, #eee9ff 0deg)`,
      }}
    >
      <div className="grid h-[82%] w-[82%] place-items-center rounded-full bg-white text-sm font-bold">
        {value}%
      </div>
    </div>
  );
}

function Gauge({ value = 74, small = false, mini = false }) {
  const gaugeWidth = mini ? 76 : small ? 88 : 132;
  const gaugeHeight = mini ? 38 : small ? 44 : 66;
  const centerSize = mini ? 42 : small ? 48 : 70;
  const starSize = mini ? 22 : small ? 24 : 34;
  return (
    <div className={`relative ${mini ? "h-16 w-20" : small ? "h-20 w-24" : "h-32 w-40"}`}>
      <div
        className="absolute inset-x-0 bottom-0 mx-auto rounded-t-full"
        style={{
          width: gaugeWidth,
          height: gaugeHeight,
          background: `conic-gradient(from 270deg at 50% 100%, #cf4ad1 0deg ${value * 1.8}deg, #eee9ff ${value * 1.8}deg 180deg, transparent 180deg)`,
          borderRadius: "999px 999px 0 0",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 mx-auto grid place-items-center rounded-full bg-white/70 text-violet-600 shadow-sm" style={{ width: centerSize, height: centerSize }}>
        <Star size={starSize} />
      </div>
    </div>
  );
}

function ScoreGauge() {
  return (
    <div className="relative h-[126px] w-[138px]">
      <svg className="absolute left-0 top-0 h-[104px] w-[138px]" viewBox="0 0 138 104" aria-hidden="true">
        <defs>
          <linearGradient id="scoreGaugeGradient" x1="18" y1="78" x2="118" y2="14">
            <stop stopColor="#5372f2" />
            <stop offset="0.55" stopColor="#a85bef" />
            <stop offset="1" stopColor="#db4fce" />
          </linearGradient>
        </defs>
        <path d="M20 82 A49 49 0 0 1 118 82" fill="none" stroke="#eee9ff" strokeWidth="16" strokeLinecap="round" />
        <path d="M20 82 A49 49 0 0 1 100 30" fill="none" stroke="url(#scoreGaugeGradient)" strokeWidth="16" strokeLinecap="round" />
        <path d="M70 76 L106 36" stroke="#b8a7ee" strokeWidth="5" strokeLinecap="round" />
        <circle cx="70" cy="76" r="13" fill="#1f2937" />
        <circle cx="70" cy="76" r="5" fill="#cbb8ff" />
      </svg>
      <div className="absolute bottom-2 left-0 right-0 text-center text-[16px] font-semibold text-violet-600">
        Good
      </div>
    </div>
  );
}

function BottomNav({ active, navigate }) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 z-20 grid grid-cols-5 gap-1 rounded-t-[30px] border-t border-violet-100 bg-white/94 px-5 pb-4 pt-4 shadow-[0_-14px_28px_rgba(63,69,95,0.075)] backdrop-blur-xl">
      {navItems.map(({ id, label, icon: Icon }) => {
        const selected = active === id;
        return (
          <button
            key={id}
            onClick={() => navigate(id)}
            className={`tap flex flex-col items-center gap-1 text-[12px] font-medium ${
              selected ? "text-violet-600" : "text-slate-800"
            }`}
          >
            <span className={`grid h-8 w-8 place-items-center rounded-xl ${selected ? "gradient-fill text-white" : ""}`}>
              <Icon size={23} strokeWidth={selected ? 2.5 : 2.1} />
            </span>
            <span>{label}</span>
            <span className={`h-1.5 w-1.5 rounded-full ${selected ? "bg-[#dc4ed6]" : "bg-transparent"}`} />
          </button>
        );
      })}
    </nav>
  );
}

function WelcomeScreen({ language, setLanguage, playing, playVoice, navigate }) {
  return (
    <div className="pb-5">
      <TopHeader navigate={navigate} actions={false} />
      <section className="relative mt-1 min-h-[286px] text-center">
        <div className="absolute left-2 top-20 grid h-16 w-16 place-items-center rounded-full border border-violet-100 bg-white/60 text-violet-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_12px_28px_rgba(123,63,242,0.08)]">
          <Megaphone size={24} />
        </div>
        <div className="absolute right-0 top-28 grid h-[92px] w-[92px] place-items-center rounded-full border border-violet-100 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_32px_rgba(216,79,211,0.08)]">
          <img src={piggyAsset} alt="" className="asset-fade h-[64px] object-contain" />
        </div>
        <img src={womanPhone} alt="" className="asset-fade asset-hero mx-auto h-[198px] object-contain" />
        <h1 className="mx-auto mt-4 max-w-[340px] text-[30px] font-bold leading-tight text-slate-950">
          Welcome to <span className="gradient-text">Saathi</span>
        </h1>
        <p className="mx-auto mt-2 max-w-[330px] text-[14px] leading-6 text-slate-500">
          We're here to help you save, borrow wisely, and grow your financial confidence.
        </p>
      </section>

      <div className="mt-3">
        <VoiceCard
          id="welcome"
          title="Hear this page"
          subtitle="Tap to listen in your language"
          playing={playing}
          playVoice={playVoice}
        />
      </div>

      <div className="mt-3">
        <LanguageSelector language={language} setLanguage={setLanguage} label="Language" />
      </div>

      <GradientButton className="mt-4 py-3.5 text-[17px]" icon={ChevronRight} onClick={() => navigate("how")}>
        Get Started
      </GradientButton>
      <button className="tap mt-2 w-full rounded-full py-2 text-[14px] font-medium text-slate-500" onClick={() => navigate("home")}>
        Already have an account? <span className="font-semibold text-violet-600">Sign in</span>
      </button>
    </div>
  );
}

function HowScreen({ language, setLanguage, playing, playVoice, navigate, expanded, setExpanded }) {
  const items = [
    ["Save small amounts", "Set a goal and save a little every day. Small steps, big change.", piggyAsset, PiggyBank],
    ["Track goals", "See your progress in real time and stay motivated.", null, Target],
    ["Borrow responsibly", "Borrow only what you need and repay on time. Build trust.", walletAsset, Wallet],
  ];
  return (
    <div className="pb-4">
      <TopHeader navigate={navigate} actions={false} />
      <section className="relative mb-3 min-h-[78px] text-center">
        <h1 className="relative z-10 mx-auto max-w-[310px] text-[23px] font-bold leading-tight text-slate-950">
          Here's how <span className="gradient-text">Saathi</span> works
        </h1>
        <p className="relative z-10 mx-auto mt-1.5 max-w-[270px] text-[12px] leading-5 text-slate-500">
          Simple steps for a better money life.
        </p>
        <img src={womanPhone} alt="" className="asset-fade asset-hero absolute bottom-0 right-0 h-[56px] object-contain opacity-45" />
      </section>

      <div className="space-y-2">
        {items.map(([title, body, asset, Icon], index) => (
          <GlassCard key={title} className="overflow-hidden rounded-[22px] px-4 py-3" onClick={() => setExpanded(expanded === title ? "" : title)}>
            <div className="grid min-h-[72px] grid-cols-[34px_62px_1fr] items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-pink-300 bg-white/76 text-[15px] font-semibold text-pink-500 shadow-[0_6px_14px_rgba(216,79,211,0.08)]">
                {index + 1}
              </span>
              <span className="grid h-[58px] w-[58px] place-items-center rounded-[18px] bg-[linear-gradient(145deg,rgba(255,228,248,0.72),rgba(240,242,255,0.64))] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                {asset ? (
                  <img src={asset} alt="" className="asset-fade h-[44px] object-contain" />
                ) : (
                  <Icon size={32} className="text-violet-600" />
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-left text-[15px] font-semibold leading-5 text-slate-950">{title}</span>
                <span className="mt-1 block text-left text-[12px] leading-[17px] text-slate-500">{body}</span>
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="mt-2.5 overflow-hidden rounded-[22px] border-emerald-100 bg-emerald-50/70 px-3.5 py-2.5">
        <div className="grid min-h-[72px] grid-cols-[62px_1fr] items-center gap-3">
          <span className="grid h-[48px] w-[48px] place-items-center rounded-[17px] bg-white/48">
            <img src={shieldAsset} alt="" className="asset-fade h-[40px] object-contain" />
          </span>
          <div>
            <h2 className="text-left text-[15px] font-semibold leading-5">Your money is safe with Saathi</h2>
            <p className="mt-1 flex items-center gap-2 text-[11px] leading-4 text-slate-500"><Check size={13} className="text-emerald-500" /> Your data and money are secure</p>
            <p className="mt-0.5 flex items-center gap-2 text-[11px] leading-4 text-slate-500"><Check size={13} className="text-emerald-500" /> We never ask for OTP or PIN</p>
          </div>
        </div>
      </GlassCard>
      <GlassCard className="mt-2.5 flex items-center gap-3 px-4 py-3" onClick={() => playVoice("how")}>
        <span className="soft-icon h-10 w-10"><Megaphone size={23} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-semibold text-slate-950">{playing === "how" ? "Playing..." : "How Saathi works"}</span>
          <span className="mt-0.5 block text-[11px] leading-4 text-slate-500">Tap to hear in your language</span>
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-violet-100 bg-white/70 text-violet-600">
          {playing === "how" ? <Mic2 size={18} /> : <Play size={18} fill="currentColor" />}
        </span>
      </GlassCard>
      <div className="mt-2.5">
        <LanguageSelector language={language} setLanguage={setLanguage} label="Language" />
      </div>
      <GradientButton className="mt-3 py-3 text-[16px]" icon={null} onClick={() => navigate("home")}>
        Continue
      </GradientButton>
      <button className="tap mt-1.5 flex w-full items-center justify-center gap-2 rounded-full py-2 text-[14px] font-semibold text-violet-600">
        Read in simple words <ChevronRight size={20} />
      </button>
    </div>
  );
}

function HomeScreen(props) {
  const { t, language, setLanguage, playing, playVoice, navigate, setSheet, showBalance, setShowBalance } = props;
  return (
    <>
      <TopHeader navigate={navigate} />
      <section className="relative mb-2 min-h-[116px]">
        <h1 className="max-w-[318px] text-[26px] font-bold leading-tight">
          {t.morning} <span className="gradient-text">Supraja</span>
        </h1>
        <p className="mt-3 max-w-[235px] text-[15px] leading-6 text-slate-500">{t.helper}</p>
        <img src={womanPhone} alt="" className="asset-fade asset-hero absolute bottom-0 right-0 h-[82px] object-contain" />
      </section>

      <GlassCard className="relative min-h-[152px] overflow-hidden p-5">
        <div className="relative z-10 max-w-[215px]">
          <button className="flex items-center gap-3 text-[15px] font-bold text-slate-500" onClick={() => setShowBalance(!showBalance)}>
            {t.total}
            {showBalance ? <Eye size={18} className="text-violet-300" /> : <EyeOff size={18} className="text-violet-300" />}
          </button>
          <div className="mt-2 text-[38px] font-semibold leading-none tracking-[0px] text-black">
            {showBalance ? "₹0.00" : "₹••••"}
          </div>
          <p className="mt-2 text-[14px] text-slate-500">{t.safe}</p>
          <button
            className="tap gradient-fill mt-3 flex w-[170px] items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[14px] font-semibold text-white shadow-lg"
            onClick={() => setSheet("addMoney")}
          >
            <Plus size={21} /> <span className="whitespace-nowrap">{t.add}</span>
          </button>
        </div>
        <img src={walletAsset} alt="" className="asset-fade asset-card absolute bottom-3 right-2 h-[112px] object-contain" />
      </GlassCard>

      <div className="mt-3 space-y-2.5">
        <GlassCard className="relative h-[104px] overflow-hidden px-4 py-3.5" onClick={() => navigate("goals")}>
          <div className="grid h-full grid-cols-[1fr_64px] items-center gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-violet-600">My Goal</span>
                <ChevronRight size={16} strokeWidth={2.1} className="text-slate-500" />
              </div>
              <h2 className="mt-1.5 text-[16px] font-semibold leading-5">Emergency Fund</h2>
              <div className="mt-2.5 h-1.5 rounded-full bg-violet-100">
                <div className="h-full w-[60%] rounded-full bg-gradient-to-r from-violet-500 to-pink-400" />
              </div>
              <div className="mt-1.5 flex justify-between text-[10px] font-medium text-slate-500">
                <span>₹6,000 saved</span>
                <span>₹10,000 goal</span>
              </div>
            </div>
            <div className="flex justify-end">
              <ProgressRing value={60} size={58} />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="relative h-[104px] overflow-hidden px-4 py-3" onClick={() => navigate("health")}>
          <div className="grid h-full grid-cols-[1fr_72px] items-center gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[13px] font-medium leading-4 text-violet-600">
                <span>Financial Health</span>
                <ChevronRight size={16} strokeWidth={2.1} className="text-violet-600" />
              </div>
              <div className="mt-1.5 text-[27px] font-semibold leading-none">740 <span className="align-baseline text-[14px] font-medium text-slate-500">/ 1000</span></div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-violet-100">
                <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-violet-500 to-pink-400" />
              </div>
              <span className="mt-1.5 block text-[10px] font-medium text-slate-500">Good score</span>
            </div>
            <div className="flex justify-end opacity-60">
              <Gauge value={74} mini />
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="mt-4">
        <VoiceCard id="home" title={t.hear} subtitle={t.play} playing={playing} playVoice={playVoice} />
      </div>
      <div className="mt-5">
        <LanguageSelector language={language} setLanguage={setLanguage} label={t.language} />
      </div>
      <div className="mt-5">
        <SaathiTip>Saving ₹50 daily builds ₹18,000 in a year. Small steps, big change!</SaathiTip>
      </div>
    </>
  );
}

function GoalsScreen(props) {
  const { language, setLanguage, playing, playVoice, setSheet, expanded, setExpanded, navigate } = props;
  return (
    <>
      <TopHeader navigate={navigate} />
      <PageTitle title="Goals" subtitle="Small steps today, big freedom tomorrow." image={womanFlag} compact />
      <GlassCard className="overflow-hidden p-6">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-violet-600"><Sparkles size={16} /> Understand with an example</div>
        <div className="relative mt-5 min-h-[126px]">
          <h2 className="relative z-10 max-w-[220px] text-[25px] font-semibold leading-[1.18]">
            Saving <span className="gradient-text">₹50</span>/day = ₹1,500/month
          </h2>
          <p className="relative z-10 mt-4 max-w-[170px] text-[14px] leading-6 text-slate-500">Tiny steps daily lead to big financial freedom.</p>
          <img src={calculatorAsset} alt="" className="asset-fade asset-card absolute right-2 top-[50px] h-[104px] object-contain" />
        </div>
        <div className="relative z-10 mt-3 flex items-center justify-center rounded-2xl border border-violet-50 bg-white/72 px-3 py-4 shadow-[0_10px_24px_rgba(63,69,95,0.055)] backdrop-blur-xl">
          <span className="whitespace-nowrap text-[13px] font-semibold text-slate-600">
            <span className="text-violet-600">₹50</span> × 30 = <span className="text-violet-600">₹1,500</span> × 12 = <span className="text-violet-600">₹18,000</span> a year
          </span>
        </div>
      </GlassCard>
      <GradientButton className="mt-5" onClick={() => setSheet("goal")}>Create Goal</GradientButton>
      <p className="mt-4 text-center text-[12px] leading-5 text-slate-500">Your goals and data are safe and secure with Saathi. We never share your data.</p>
      <button className="mt-4 w-full" onClick={() => setExpanded(expanded === "whyGoal" ? "" : "whyGoal")}>
        <GlassCard className="flex items-center gap-4 p-5">
          <span className="soft-icon"><Target size={28} /></span>
          <span className="flex-1">
            <span className="block text-[17px] font-bold">Why set a goal?</span>
            <span className="mt-1 block text-sm leading-5 text-slate-500">Goals give your money a direction. Small steps daily lead to big freedom.</span>
            {expanded === "whyGoal" && <span className="mt-2 block text-sm text-violet-600">Example: save ₹50 daily for school fees or emergencies.</span>}
          </span>
          <ChevronRight />
        </GlassCard>
      </button>
      <div className="mt-4">
        <VoiceCard id="goals" title="Listen to your guide" subtitle="Tap to hear how goals help you grow." playing={playing} playVoice={playVoice} />
      </div>
      <div className="mt-5">
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </div>
      <div className="mt-5">
        <SaathiTip>Start small, stay consistent, and watch your dreams grow!</SaathiTip>
      </div>
    </>
  );
}

function CalcPill({ icon, top, bottom }) {
  return (
    <div className="min-w-0 text-center">
      <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-pink-100/70 text-lg font-bold text-violet-600">{icon}</span>
      <span className="mt-1 block truncate text-sm font-bold text-violet-600">{top}</span>
      <span className="block text-[11px] leading-4 text-slate-500">{bottom}</span>
    </div>
  );
}

function BorrowScreen(props) {
  const { language, setLanguage, playing, playVoice, setSheet, setModal, navigate } = props;
  return (
    <>
      <TopHeader navigate={navigate} />
      <PageTitle title="Borrow" subtitle="Simple loans. Fair terms. Zero hidden fees." image={womanPhone} compact />
      <GlassCard className="relative min-h-[232px] overflow-hidden p-6">
        <h2 className="relative z-10 text-[15px] font-semibold text-slate-500">Loan up to</h2>
        <div className="relative z-10 mt-3 text-[34px] font-semibold leading-none">₹2,00,000</div>
        <ul className="relative z-10 mt-5 max-w-[178px] space-y-3 text-[13px] leading-5 text-slate-500">
          {["Instant approval", "100% digital process", "Flexible EMIs"].map((item) => (
            <li key={item} className="flex items-center gap-3"><Check size={16} className="text-violet-600" /> {item}</li>
          ))}
        </ul>
        <img src={loanBagAsset} alt="" className="asset-fade asset-card absolute right-4 top-[82px] h-[116px] object-contain" />
        <GradientButton icon={null} className="relative z-10 mt-6 py-4 text-[15px]" onClick={() => setSheet("loan")}>Apply for Loan</GradientButton>
      </GlassCard>
      <h2 className="mb-3 mt-5 text-[16px] font-semibold">Before you borrow</h2>
      <div className="grid grid-cols-2 gap-3.5">
        <EducationCard icon={Lightbulb} title="What is EMI?" body="EMI is the fixed amount you pay every month towards your loan." onClick={() => setModal("emi")} />
        <EducationCard icon={CircleDollarSign} title="How interest works" body="Interest is the cost of borrowing, calculated on the loan amount." onClick={() => setModal("interest")} />
      </div>
      <GlassCard className="mt-4 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[15px] font-semibold">Suggested EMI range</h3>
            <p className="mt-1 text-[18px] font-semibold text-violet-600">₹1,200 - ₹1,800/month</p>
            <p className="mt-2 text-sm leading-5 text-slate-500">Based on your financial health and repayment ability.</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600">Comfortable</span>
        </div>
      </GlassCard>
      <div className="mt-4">
        <VoiceCard id="borrow" title="Hear this" subtitle="Tap to listen to understand loans better." playing={playing} playVoice={playVoice} />
      </div>
      <div className="mt-5">
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </div>
      <div className="mt-5">
        <SaathiTip>Borrow for what matters. Repay on time. Build your credit.</SaathiTip>
      </div>
    </>
  );
}

function EducationCard({ icon: Icon, title, body, onClick }) {
  return (
    <GlassCard className="min-h-[138px] p-4" onClick={onClick}>
      <span className="soft-icon mb-3 h-11 w-11"><Icon size={22} /></span>
      <h3 className="whitespace-nowrap text-[13px] font-semibold leading-5">{title}</h3>
      <p className="mt-2 text-[12px] leading-5 text-slate-500">{body}</p>
      <ChevronRight size={18} className="ml-auto mt-1 text-slate-500" />
    </GlassCard>
  );
}

function RewardsScreen(props) {
  const { playing, playVoice, setSheet, setModal, navigate } = props;
  return (
    <>
      <TopHeader navigate={navigate} />
      <PageTitle title="Rewards" subtitle="Earn. Track. Use. All in one place." image={giftAsset} compact />
      <GlassCard className="px-5 py-6" onClick={() => setModal("rewards")}>
        <div className="mb-6 flex items-center gap-2 pl-1 text-[15px] font-semibold text-slate-500">Your Reward Summary <Eye size={17} className="text-violet-300" /></div>
        <div className="grid grid-cols-3 text-center">
          <RewardStat icon={Wallet} value="₹6,000" label="Total Saved" />
          <RewardStat icon={Star} value="120.0" label="Saathi Tokens" />
          <RewardStat icon={CircleDollarSign} value="₹750" label="Cashback Earned" />
        </div>
      </GlassCard>
      <GlassCard className="relative mt-5 min-h-[226px] overflow-hidden p-6">
        <h2 className="max-w-[292px] text-[19px] font-semibold leading-snug">
          Rewards are different from your <span className="gradient-text">Savings Balance</span>
        </h2>
        <p className="mt-3 max-w-[260px] text-[14px] leading-6 text-slate-500">
          <span className="block">Savings grow your money.</span>
          <span className="block">Rewards are earned on top.</span>
          <span className="block">Use them for bills, shopping and more.</span>
        </p>
        <button className="tap mt-4 inline-flex items-center gap-3 text-[14px] font-semibold text-violet-600" onClick={() => playVoice("reward-card")}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-violet-100 bg-white/70">
            <Megaphone size={20} />
          </span>
          {playing === "reward-card" ? "Playing..." : "Tap to hear this"}
        </button>
        <img src={rewardsWalletAsset} alt="" className="asset-fade asset-card absolute bottom-5 -right-8 h-[122px] object-contain" />
      </GlassCard>
      <div className="mt-4">
        <VoiceCard id="cashback" title="How cashback works" subtitle="A quick guide to help you understand how you earn and use cashback." playing={playing} playVoice={() => setSheet("cashback")} />
      </div>
      <div className="mt-5">
        <SaathiTip>Use your cashback and tokens to pay bills, shop, or add to your savings.</SaathiTip>
      </div>
    </>
  );
}

function RewardStat({ icon: Icon, value, label }) {
  return (
    <div className="flex min-h-[126px] flex-col items-center justify-start border-l border-violet-100 px-1 first:border-l-0">
      <span className="soft-icon mx-auto h-12 w-12"><Icon size={20} /></span>
      <div className="mt-4 whitespace-nowrap text-[24px] font-semibold leading-none text-slate-950">{value}</div>
      <div className="mt-2 max-w-[96px] text-[12px] font-medium leading-4 text-slate-500">{label}</div>
    </div>
  );
}

function HealthScreen(props) {
  const { language, setLanguage, playing, playVoice, setSheet, setModal, navigate } = props;
  const habits = [
    [PiggyBank, "Save", "Good", "text-emerald-600", "from-violet-500 to-emerald-400", "bg-violet-100/70"],
    [CreditCard, "Borrow", "Fair", "text-amber-600", "from-amber-400 to-orange-300", "bg-amber-100/70"],
    [LockKeyhole, "Spend", "Needs Work", "text-rose-500", "from-rose-500 to-pink-300", "bg-pink-100/70"],
    [ShieldCheck, "Protect", "Good", "text-emerald-600", "from-emerald-500 to-violet-400", "bg-violet-100/70"],
  ];
  return (
    <>
      <TopHeader navigate={navigate} />
      <section className="relative mb-4 min-h-[122px]">
        <h1 className="max-w-[318px] text-[26px] font-bold leading-tight text-slate-950">
          Good morning, <span className="gradient-text">Supraja</span>
        </h1>
        <p className="mt-3 max-w-[235px] text-[15px] leading-6 text-slate-500">
          Your financial health shapes your confident tomorrow.
        </p>
        <img src={womanPhone} alt="" className="asset-fade asset-hero absolute bottom-0 right-0 h-[86px] object-contain" />
      </section>

      <GlassCard className="relative overflow-hidden rounded-[26px] p-5">
        <div className="flex items-center gap-2 text-[16px] font-semibold text-slate-500">
          Financial Health Score <Info size={18} className="text-violet-400" />
        </div>
        <div className="mt-4 grid grid-cols-[1fr_138px] items-center gap-2">
          <div>
            <div className="whitespace-nowrap text-[48px] font-semibold leading-none tracking-[0px] text-slate-950">
              740 <span className="text-[23px] font-medium text-slate-500">/ 1000</span>
            </div>
            <div className="mt-5 h-2 rounded-full bg-violet-100">
              <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-violet-600 to-pink-400" />
            </div>
            <p className="mt-4 max-w-[188px] text-[14px] leading-6 text-slate-500">
              You're in good shape. A few smart moves can take you to excellent.
            </p>
          </div>
          <ScoreGauge />
        </div>
        <GradientButton className="mt-4 py-3.5 text-[16px]" icon={Sparkles} onClick={() => setSheet("improve")}>Improve My Score</GradientButton>
      </GlassCard>

      <h2 className="mb-3 mt-5 text-[17px] font-semibold">Your Financial Habits</h2>
      <GlassCard className="grid grid-cols-4 gap-0 rounded-[26px] px-3 py-3.5">
        {habits.map(([Icon, name, status, color, bar, iconBg]) => (
          <button
            key={name}
            className="tap flex min-h-[96px] flex-col items-center border-l border-violet-100 px-2 text-center first:border-l-0"
            onClick={() => setModal(`habit-${name}`)}
          >
            <span className={`grid h-10 w-10 place-items-center rounded-full ${iconBg} text-violet-600`}>
              <Icon size={20} />
            </span>
            <span className="mt-2 text-[13px] font-semibold text-slate-950">{name}</span>
            <span className={`mt-0.5 whitespace-nowrap text-[10px] font-semibold ${color}`}>{status}</span>
            <span className="mt-auto h-1.5 w-full rounded-full bg-violet-100">
              <span className={`block h-full w-[58%] rounded-full bg-gradient-to-r ${bar}`} />
            </span>
          </button>
        ))}
      </GlassCard>

      <div className="mt-4">
        <VoiceCard id="coach" title="Today's Coach Tip" subtitle="Track small expenses daily. Tiny leaks can sink big goals." playing={playing} playVoice={playVoice} />
      </div>
      <div className="mt-5">
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </div>
      <div className="mt-5">
        <SaathiTip>Saving â‚¹50 daily builds â‚¹18,000 in a year. Small steps, big change!</SaathiTip>
      </div>
    </>
  );
}

function MoreScreen(props) {
  const { navigate, setSheet, setModal } = props;
  const items = [
    [ShieldCheck, "KYC Verification", "Verify your identity to unlock all features", () => navigate("kyc")],
    [FileText, "Important Documents", "View and manage your documents", () => navigate("documents")],
    [Headphones, "Help & Support", "Get help and view FAQs", () => setSheet("support")],
    [CreditCard, "Virtual Card", "View your virtual card details", () => setModal("virtual")],
    [Star, "Financial Health Score", "Track your financial wellness", () => navigate("health")],
    [Globe2, "Language", "Choose your preferred language", () => setSheet("language"), "English"],
    [SlidersHorizontal, "Settings", "Manage preferences and security", () => navigate("settings")],
  ];

  return (
    <>
      <TopHeader navigate={navigate} />
      <GlassCard className="mb-4 flex items-center gap-4 p-[18px]" onClick={() => navigate("profile")}>
        <img src={profileWoman} alt="" className="asset-fade h-[70px] w-[70px] rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <h1 className="text-[16px] font-semibold leading-tight">Supraja Pavani Chinthala</h1>
          <p className="mt-1.5 text-[14px] text-slate-500">+91 98765 43210</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-violet-100 bg-white/70 px-2.5 py-1.5 text-[11px] font-semibold text-violet-600">
            <ShieldCheck size={13} /> Saathi Member
          </span>
        </div>
        <ChevronRight size={20} className="text-slate-400" />
      </GlassCard>
      <div className="space-y-3">
        {items.map(([Icon, title, subtitle, onClick, badge]) => (
          <MenuItem key={title} icon={Icon} title={title} subtitle={subtitle} onClick={onClick} badge={badge} />
        ))}
      </div>
      <GlassCard className="relative mt-4 overflow-hidden bg-violet-50/60 p-5">
        <p className="max-w-[190px] text-[16px] font-medium leading-7 text-slate-800">
          Saathi will <span className="font-bold text-violet-600">never</span> ask for your OTP or PIN
        </p>
        <img src={shieldAsset} alt="" className="asset-fade absolute bottom-1 right-5 h-20 object-contain" />
      </GlassCard>
    </>
  );
}

function MenuItem({ icon: Icon, title, subtitle, onClick, badge }) {
  return (
    <GlassCard className="flex min-h-[74px] items-center gap-3.5 p-4" onClick={onClick}>
      <span className="soft-icon h-11 w-11"><Icon size={24} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-5">{title}</span>
        <span className="mt-0.5 block text-[13px] leading-5 text-slate-500">{subtitle}</span>
      </span>
      {badge && <span className="rounded-full border border-violet-300 px-3 py-1.5 text-[12px] font-semibold text-violet-600">{badge}</span>}
      <ChevronRight size={20} className="text-slate-400" />
    </GlassCard>
  );
}

function ProfileScreen({ goBack, navigate }) {
  return (
    <>
      <TopHeader back goBack={goBack} navigate={navigate} />
      <GlassCard className="flex items-center gap-4 p-5">
        <div className="relative">
          <img src={profileWoman} alt="" className="asset-fade h-20 w-20 rounded-full object-cover" />
          <span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full border border-white bg-violet-600 text-white shadow-lg">
            <FileText size={15} />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-[18px] font-semibold leading-tight">Supraja Pavani Chinthala</h1>
          <p className="mt-1.5 text-[15px] text-slate-500">+91 98765 43210</p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-violet-100 bg-white/70 px-3 py-1.5 text-[12px] font-semibold text-violet-600">
            <ShieldCheck size={14} /> Saathi Member
          </span>
        </div>
      </GlassCard>
      <div className="mt-4 space-y-3">
        <MenuItem icon={FileText} title="Edit Profile Photo" subtitle="Update your display picture" onClick={() => {}} />
        <MenuItem icon={Headphones} title="Full Name" subtitle="Supraja Pavani Chinthala" onClick={() => {}} />
        <MenuItem icon={CreditCard} title="Phone Number" subtitle="+91 98765 43210" onClick={() => {}} badge="Edit" />
        <MenuItem icon={FileText} title="Email Address" subtitle="supraja@example.com" onClick={() => {}} badge="Add" />
        <MenuItem icon={Globe2} title="Preferred Language" subtitle="English" onClick={() => navigate("more")} />
        <MenuItem icon={ShieldCheck} title="KYC Details" subtitle="Identity checks are complete" onClick={() => navigate("kyc")} badge="Done" />
      </div>
      <GlassCard className="relative mt-4 overflow-hidden bg-violet-50/60 p-5">
        <p className="max-w-[210px] text-[15px] font-medium leading-6 text-slate-700">
          Saathi will never ask for your OTP, PIN, or password.
        </p>
        <img src={shieldAsset} alt="" className="asset-fade absolute bottom-1 right-5 h-20 object-contain" />
      </GlassCard>
    </>
  );
}

function NotificationsScreen({ goBack, navigate }) {
  const items = [
    ["Goal update", "You are 60% done with Emergency Fund.", "Today"],
    ["Cashback earned", "₹50 cashback was added to your rewards.", "Yesterday"],
    ["Safety reminder", "Never share OTP or PIN with anyone.", "2 days ago"],
  ];
  return (
    <>
      <TopHeader back goBack={goBack} navigate={navigate} />
      <h1 className="mb-4 text-[28px] font-bold leading-tight">Notifications</h1>
      <div className="space-y-3">
        {items.map(([title, body, time]) => (
          <GlassCard key={title} className="flex items-start gap-4 p-4">
            <span className="soft-icon h-11 w-11"><Bell size={22} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-slate-950">{title}</span>
              <span className="mt-1 block text-[13px] leading-5 text-slate-500">{body}</span>
              <span className="mt-2 block text-[11px] font-medium text-violet-500">{time}</span>
            </span>
          </GlassCard>
        ))}
      </div>
    </>
  );
}

function DocumentsScreen({ goBack, navigate }) {
  const docs = [
    ["PAN Card", "Verified and securely stored", "Verified"],
    ["Aadhaar", "Identity document linked", "Verified"],
    ["Bank Statement", "Optional for faster loan approval", "Add"],
  ];
  return (
    <>
      <TopHeader back goBack={goBack} navigate={navigate} />
      <h1 className="mb-4 text-[28px] font-bold leading-tight">Important Documents</h1>
      <div className="space-y-3">
        {docs.map(([title, body, badge]) => (
          <GlassCard key={title} className="flex min-h-[78px] items-center gap-4 p-4">
            <span className="soft-icon h-12 w-12"><FileText size={24} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-slate-950">{title}</span>
              <span className="mt-1 block text-[13px] leading-5 text-slate-500">{body}</span>
            </span>
            <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${badge === "Add" ? "border border-violet-300 text-violet-600" : "bg-emerald-50 text-emerald-600"}`}>
              {badge}
            </span>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="mt-4 p-5">
        <p className="text-[14px] leading-6 text-slate-500">
          Documents are encrypted and used only to verify your Saathi account.
        </p>
      </GlassCard>
    </>
  );
}

function KycScreen({ goBack, kycStep, setKycStep, flash, navigate }) {
  const steps = ["Personal", "Address", "Review"];
  const rows = ["Full Name", "Date of Birth", "Mobile Number", "Email Address", "PAN Number"];
  function advance() {
    if (kycStep < 2) setKycStep(kycStep + 1);
    else flash("KYC submitted successfully");
  }
  return (
    <>
      <TopHeader back goBack={goBack} navigate={navigate} />
      <section className="relative mb-5 min-h-[92px]">
        <h1 className="max-w-[340px] whitespace-nowrap text-[30px] font-bold leading-tight text-slate-950">KYC Verification</h1>
        <p className="mt-3 max-w-[285px] text-[15px] leading-6 text-slate-500">
          Let's verify your details to keep your account safe and unlocked.
        </p>
      </section>
      <div className="mb-5 grid grid-cols-3 gap-2">
        {steps.map((step, index) => (
          <div key={step} className={`rounded-full px-3 py-2 text-center text-xs font-bold ${index <= kycStep ? "gradient-fill text-white" : "bg-white text-slate-500"}`}>
            {index + 1} {step}
          </div>
        ))}
      </div>
      <GlassCard className="p-5">
        <h2 className="mb-4 text-[18px] font-bold">{steps[kycStep]} details</h2>
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row} className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3">
              <span className="text-sm font-semibold text-slate-600">{row}</span>
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-600"><Check size={14} /> Verified</span>
            </div>
          ))}
        </div>
      </GlassCard>
      <GlassCard className="mt-4 border-emerald-100 bg-emerald-50/50 p-5">
        <div className="flex gap-4">
          <span className="soft-icon text-emerald-600"><ShieldCheck size={28} /></span>
          <p className="text-sm leading-6 text-slate-500">
            <span className="block text-[16px] font-bold text-slate-950">Your data is safe with Saathi</span>
            We use bank-level security to protect your data. Your information is never shared.
          </p>
        </div>
      </GlassCard>
      <GradientButton className="mt-6" icon={ChevronRight} onClick={advance}>Continue</GradientButton>
      <p className="mt-4 text-center text-sm font-semibold text-slate-500">100% Secure • Takes less than 2 minutes</p>
    </>
  );
}

function SettingsScreen(props) {
  const { language, setLanguage, setSheet, setModal, toggles, setToggles, navigate } = props;
  function toggle(key) {
    setToggles({ ...toggles, [key]: !toggles[key] });
  }
  return (
    <>
      <TopHeader navigate={navigate} />
      <PageTitle title="Settings" subtitle="Manage your preferences and security settings." />
      <SettingsGroup title="Preferences">
        <SettingsRow label="Language" value={languages.find((l) => l.id === language)?.label} onClick={() => setSheet("language")} />
        <SettingsRow label="Voice Assist" toggle checked={toggles.voice} onClick={() => toggle("voice")} />
      </SettingsGroup>
      <SettingsGroup title="Security">
        <SettingsRow label="Biometric Login" toggle checked={toggles.biometric} onClick={() => toggle("biometric")} />
        <SettingsRow label="Change PIN" onClick={() => setModal("pin")} />
        <SettingsRow label="App Lock" toggle checked={toggles.appLock} onClick={() => toggle("appLock")} />
        <SettingsRow label="Session Timeout" value="5 min" />
      </SettingsGroup>
      <SettingsGroup title="Notifications">
        <SettingsRow label="Notifications" toggle checked={toggles.notifications} onClick={() => toggle("notifications")} />
      </SettingsGroup>
      <div className="mt-5">
        <SaathiTip>Keep your app and security settings up to date for a safer experience.</SaathiTip>
      </div>
      <div className="hidden">
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </div>
    </>
  );
}

function SettingsGroup({ title, children }) {
  return (
    <section className="mb-5">
      <h2 className="mb-3 text-[17px] font-bold">{title}</h2>
      <GlassCard className="divide-y divide-violet-100/80 overflow-hidden">{children}</GlassCard>
    </section>
  );
}

function SettingsRow({ label, value, toggle, checked, onClick }) {
  return (
    <button className="tap flex w-full items-center justify-between px-5 py-4 text-left" onClick={onClick}>
      <span className="font-semibold">{label}</span>
      {toggle ? (
        <span className={`relative h-7 w-12 rounded-full transition ${checked ? "bg-violet-600" : "bg-slate-200"}`}>
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${checked ? "left-6" : "left-1"}`} />
        </span>
      ) : (
        <span className="flex items-center gap-2 text-sm font-semibold text-slate-500">
          {value}
          <ChevronRight size={18} />
        </span>
      )}
    </button>
  );
}

function BottomSheet({ title, children, onClose }) {
  return (
    <motion.div className="absolute inset-0 z-40 flex items-end bg-slate-950/20 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="w-full rounded-t-[30px] border border-violet-100 bg-white p-6 shadow-2xl"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[21px] font-bold">{title}</h2>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-slate-100" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Modal({ children, onClose }) {
  return (
    <motion.div className="absolute inset-0 z-40 grid place-items-center bg-slate-950/24 p-6 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="glass w-full rounded-[26px] bg-white p-6" initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }}>
        <button className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-slate-100" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Explainer({ icon: Icon, title, body }) {
  return (
    <div className="text-center">
      <span className="soft-icon mx-auto h-16 w-16"><Icon size={32} /></span>
      <h2 className="mt-4 text-[22px] font-bold">{title}</h2>
      <p className="mt-3 text-[15px] leading-7 text-slate-500">{body}</p>
    </div>
  );
}

function AddMoneySheet({ flash, setSheet }) {
  const [amount, setAmount] = useState("100");
  return (
    <div>
      <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" className="w-full rounded-2xl border border-violet-100 bg-violet-50/40 px-5 py-4 text-[26px] font-bold outline-none" />
      <div className="mt-4 grid grid-cols-3 gap-3">
        {["50", "100", "500"].map((value) => (
          <button key={value} onClick={() => setAmount(value)} className="tap rounded-full border border-violet-100 bg-white py-3 font-bold text-violet-600">₹{value}</button>
        ))}
      </div>
      <GradientButton className="mt-5" onClick={() => { setSheet(null); flash("Money added to savings"); }}>Add to Savings</GradientButton>
    </div>
  );
}

function GoalSheet({ flash, setSheet }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {["School Fees", "Emergency", "Gold", "Festival", "Phone"].map((item) => (
          <button key={item} className="tap rounded-2xl border border-violet-100 bg-violet-50/40 px-2 py-3 text-xs font-bold text-violet-600">{item}</button>
        ))}
      </div>
      <input placeholder="Goal amount" inputMode="numeric" className="w-full rounded-2xl border border-violet-100 px-4 py-4 outline-none" />
      <input type="date" className="w-full rounded-2xl border border-violet-100 px-4 py-4 text-slate-500 outline-none" />
      <GradientButton onClick={() => { setSheet(null); flash("Goal created successfully"); }}>Save Goal</GradientButton>
    </div>
  );
}

function LoanSheet({ flash, setSheet }) {
  const [amount, setAmount] = useState(50000);
  const [tenure, setTenure] = useState(6);
  const emi = Math.round(amount / tenure + amount * 0.012);
  return (
    <div>
      <div className="rounded-2xl bg-violet-50/50 p-4">
        <div className="flex justify-between text-sm font-bold text-slate-500">
          <span>Loan amount</span>
          <span className="text-violet-600">₹{amount.toLocaleString("en-IN")}</span>
        </div>
        <input className="mt-4 w-full accent-violet-600" type="range" min="10000" max="200000" step="5000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[3, 6, 12].map((item) => (
          <button key={item} onClick={() => setTenure(item)} className={`tap rounded-full border py-3 text-sm font-bold ${tenure === item ? "border-violet-500 text-violet-600" : "border-slate-200 text-slate-500"}`}>{item} months</button>
        ))}
      </div>
      <p className="mt-4 text-center text-[20px] font-bold">Estimated EMI: <span className="gradient-text">₹{emi.toLocaleString("en-IN")}</span></p>
      <GradientButton className="mt-5" onClick={() => { setSheet(null); flash("Eligibility check started"); }}>Check eligibility</GradientButton>
    </div>
  );
}

function CashbackSheet() {
  return (
    <div className="space-y-3">
      {["Save or spend through Saathi", "Earn eligible cashback/tokens", "Use rewards later"].map((step, index) => (
        <div key={step} className="flex items-center gap-4 rounded-2xl bg-violet-50/50 p-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-600 font-bold text-white">{index + 1}</span>
          <span className="font-semibold text-slate-700">{step}</span>
        </div>
      ))}
    </div>
  );
}

function ImproveSheet({ flash, setSheet }) {
  return (
    <div className="space-y-3">
      {["Save ₹50 this week", "Pay EMI on time", "Review spending"].map((action) => (
        <button key={action} className="tap flex w-full items-center justify-between rounded-2xl bg-violet-50/50 p-4 font-semibold" onClick={() => { setSheet(null); flash(`${action} added`); }}>
          {action}
          <ChevronRight size={18} />
        </button>
      ))}
    </div>
  );
}

function SupportSheet() {
  return (
    <div className="space-y-3 text-sm leading-6 text-slate-500">
      <p className="rounded-2xl bg-violet-50/50 p-4"><span className="block font-bold text-slate-950">Call support</span>Talk to a Saathi guide in your preferred language.</p>
      <p className="rounded-2xl bg-violet-50/50 p-4"><span className="block font-bold text-slate-950">FAQs</span>Simple answers about savings, loans, rewards, and account safety.</p>
    </div>
  );
}

function LanguageSheet({ language, setLanguage, setSheet }) {
  return (
    <div className="space-y-3">
      {languages.map((item) => (
        <button
          key={item.id}
          className={`tap flex w-full items-center justify-between rounded-2xl border p-4 font-bold ${language === item.id ? "border-violet-500 text-violet-600" : "border-slate-200 text-slate-500"}`}
          onClick={() => { setLanguage(item.id); setSheet(null); }}
        >
          {item.label}
          {language === item.id && <Check size={20} />}
        </button>
      ))}
    </div>
  );
}

function sheetTitle(sheet) {
  return {
    addMoney: "Add Money",
    goal: "Create Goal",
    loan: "Apply for Loan",
    cashback: "How cashback works",
    improve: "Improve My Score",
    support: "Help & Support",
    language: "Choose Language",
  }[sheet];
}

export default App;
