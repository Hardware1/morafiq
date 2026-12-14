
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  LayoutDashboard,
  FileText,
  ClipboardCheck,
  Users,
  Settings,
  Languages,
  Hospital,
  House,
  ArrowLeft,
  ArrowRight,
  Upload,
  File,
  FileImage,
  X,
  Sparkles,
  Loader2,
  Volume2,
  VolumeX,
  CheckCircle2,
  Circle,
  ShieldCheck,
  CalendarDays,
  Clock3,
  MessageCircle,
  Menu,
  Plus,
  Activity,
  ChevronLeft,
  Stethoscope,
  Send,
  Heart,
} from "lucide-react";

type Language = "ar" | "fr" | "en";
type Tab = "home" | "understand" | "journey" | "family" | "settings";
type EntryPath = "hospital" | "home";

const translations: Record<Language, Record<string, string>> = {
  ar: {
    appName: "مرافِق",
    slogan: "رفيقك الرقمي في رحلتك الصحية",
    demo: "نسخة تجريبية",
    welcome: "مرحباً بك في مرافِق",
    welcomeDesc: "رحلتك الصحية تستحق رفيقاً يساعدك في كل خطوة.",
    choosePath: "من أين تبدأ رحلتك؟",
    hospitalOption: "أنا في المستشفى",
    hospitalOptionDesc: "أحتاج إلى فهم وضعي والاستعداد للخروج.",
    homeOption: "أنا في المنزل",
    homeOptionDesc: "خرجت من المستشفى وأحتاج إلى متابعة تعليماتي.",
    start: "ابدأ رحلتك",
    dashboard: "الرئيسية",
    understand: "فهمني",
    journey: "رحلتي",
    family: "سند",
    settings: "الإعدادات",
    greeting: "أهلاً بك في مرافِق",
    dashboardDesc: "نرافقك في رحلتك الصحية خطوة بخطوة.",
    journeyCard: "رحلتك الصحية",
    journeyCardDesc: "تابع تعليماتك ومهامك اليومية.",
    understandCard: "فهمني",
    understandCardDesc: "افهم وثائقك الطبية بلغة بسيطة.",
    familyCard: "سند العائلة",
    familyCardDesc: "اجعل عائلتك قريبة من رحلتك.",
    assistant: "تَقوى | مرافقة",
    assistantDesc: "مساعدتك الرقمية لفهم رحلتك الصحية.",
    uploadTitle: "حلّل وثيقتك الطبية",
    uploadDesc: "ارفع وثيقة طبية للحصول على شرح مبسط لمحتواها.",
    selectFile: "اختر وثيقة",
    dragFile: "PDF أو JPG أو PNG",
    maxSize: "الحد الأقصى 10 MB",
    analyze:"حلل الوثيقة بش تفهمها مليح",
    analyzing: "جارٍ تحليل الوثيقة...",
    result: "نتيجة التحليل",
    disclaimer: "هذا الشرح للتوعية والفهم فقط، وليس تشخيصاً طبياً أو بديلاً عن الطبيب.",
    noFile: "لم تختر أي وثيقة بعد.",
    invalidType: "نوع الملف غير مدعوم. اختر PDF أو JPG أو PNG.",
    tooLarge: "حجم الملف كبير. الحد الأقصى هو 10 MB.",
    analysisError: "تعذر تحليل الوثيقة. حاول مرة أخرى.",
    speak: "استمع إلى الشرح",
    stopSpeaking: "إيقاف القراءة",
    journeyTitle: "رحلتك الصحية",
    journeyDesc: "نظّم تعليماتك اليومية وتابع تقدمك.",
    addTask: "إضافة مهمة",
    taskPlaceholder: "اكتب المهمة الجديدة...",
    tasks: "المهام اليومية",
    completed: "مكتملة",
    remaining: "متبقية",
    progress: "نسبة الإنجاز",
    emptyTasks: "لا توجد مهام بعد. أضف أول مهمة لك.",
    familyTitle: "سند العائلة",
    familyDesc: "المرافقة العائلية تبدأ بالمشاركة التي تختارها.",
    familyPrivacy: "خصوصيتك أولاً",
    familyPrivacyDesc: "أنت تتحكم فيما تشاركه ومع من تشاركه.",
    familyName: "اسم الشخص",
    familyPlaceholder: "أدخل اسم أحد أفراد العائلة",
    addFamily: "إضافة فرد",
    familyEmpty: "لم تضف أي فرد من العائلة بعد.",
    shareNote: "هذه الواجهة نموذج أولي. لا يتم إرسال البيانات إلى أفراد العائلة حالياً.",
    settingsTitle: "الإعدادات",
    language: "لغة التطبيق",
    currentPath: "بداية رحلتك",
    changePath: "تغيير البداية",
    reset: "العودة إلى البداية",
    footer: "MORAFIQ · رفيقك الرقمي في رحلتك الصحية",
    back: "رجوع",
    today: "اليوم",
    safe: "خصوصيتك وأمانك",
    safeDesc: "لا ترفع وثائق طبية حقيقية أو معلومات شخصية في هذه النسخة التجريبية.",
    askDoctor: "حضّر أسئلتك للطبيب",
    askDoctorDesc: "دوّن الأسئلة التي تريد طرحها على طبيبك.",
    questionPlaceholder: "اكتب سؤالك هنا...",
    send: "إضافة السؤال",
    questions: "أسئلتي",
    noQuestions: "لم تضف أسئلة بعد.",
    remove: "حذف",
    home: "الرئيسية",
  },
  fr: {
    appName: "MORAFIQ",
    slogan: "Votre compagnon numérique de santé",
    demo: "Version démo",
    welcome: "Bienvenue sur MORAFIQ",
    welcomeDesc: "Votre parcours de santé mérite un compagnon à chaque étape.",
    choosePath: "Où commence votre parcours ?",
    hospitalOption: "Je suis à l'hôpital",
    hospitalOptionDesc: "Je souhaite comprendre ma situation et préparer ma sortie.",
    homeOption: "Je suis à la maison",
    homeOptionDesc: "Je suis sorti de l'hôpital et je souhaite suivre mes consignes.",
    start: "Commencer",
    dashboard: "Accueil",
    understand: "Comprendre",
    journey: "Mon parcours",
    family: "Famille",
    settings: "Paramètres",
    greeting: "Bienvenue sur MORAFIQ",
    dashboardDesc: "Nous vous accompagnons à chaque étape.",
    journeyCard: "Mon parcours",
    journeyCardDesc: "Suivez vos consignes et vos tâches quotidiennes.",
    understandCard: "Comprendre",
    understandCardDesc: "Comprenez vos documents médicaux simplement.",
    familyCard: "Soutien familial",
    familyCardDesc: "Restez proche de votre famille.",
    assistant: "TAQWA | MORAFIQ",
    assistantDesc: "Votre assistante numérique.",
    uploadTitle: "Analyser un document médical",
    uploadDesc: "Importez un document pour obtenir une explication simplifiée.",
    selectFile: "Choisir un document",
    dragFile: "PDF ou JPG ou PNG",
    maxSize: "Maximum 10 MB",
    analyze: "Analyser avec l'IA",
    analyzing: "Analyse en cours...",
    result: "Résultat",
    disclaimer: "Cette explication est informative et ne remplace pas un médecin.",
    noFile: "Aucun document sélectionné.",
    invalidType: "Format non pris en charge. Choisissez PDF, JPG ou PNG.",
    tooLarge: "Fichier trop volumineux. Maximum 10 MB.",
    analysisError: "Impossible d'analyser le document. Réessayez.",
    speak: "Écouter",
    stopSpeaking: "Arrêter la lecture",
    journeyTitle: "Mon parcours de santé",
    journeyDesc: "Organisez vos consignes et suivez vos progrès.",
    addTask: "Ajouter une tâche",
    taskPlaceholder: "Écrivez une nouvelle tâche...",
    tasks: "Tâches quotidiennes",
    completed: "Terminées",
    remaining: "Restantes",
    progress: "Progression",
    emptyTasks: "Aucune tâche. Ajoutez votre première tâche.",
    familyTitle: "Soutien familial",
    familyDesc: "Vous choisissez ce que vous partagez.",
    familyPrivacy: "Votre confidentialité d'abord",
    familyPrivacyDesc: "Vous contrôlez les informations partagées.",
    familyName: "Nom",
    familyPlaceholder: "Nom d'un membre de la famille",
    addFamily: "Ajouter",
    familyEmpty: "Aucun membre ajouté.",
    shareNote: "Cette interface est une maquette. Aucune donnée n'est envoyée.",
    settingsTitle: "Paramètres",
    language: "Langue",
    currentPath: "Début du parcours",
    changePath: "Changer",
    reset: "Recommencer",
    footer: "MORAFIQ · Votre compagnon numérique de santé",
    back: "Retour",
    today: "Aujourd'hui",
    safe: "Confidentialité et sécurité",
    safeDesc: "N'importez pas de vrais dossiers médicaux dans cette version démo.",
    askDoctor: "Questions pour le médecin",
    askDoctorDesc: "Préparez vos questions avant votre rendez-vous.",
    questionPlaceholder: "Écrivez votre question...",
    send: "Ajouter",
    questions: "Mes questions",
    noQuestions: "Aucune question ajoutée.",
    remove: "Supprimer",
    home: "Accueil",
  },
  en: {
    appName: "MORAFIQ",
    slogan: "Your digital companion on your health journey",
    demo: "Demo Version",
    welcome: "Welcome to MORAFIQ",
    welcomeDesc: "Your health journey deserves a companion at every step.",
    choosePath: "Where does your journey begin?",
    hospitalOption: "I am at the hospital",
    hospitalOptionDesc: "I want to understand my situation and prepare for discharge.",
    homeOption: "I am at home",
    homeOptionDesc: "I have left the hospital and need help following my instructions.",
    start: "Start your journey",
    dashboard: "Dashboard",
    understand: "Understand",
    journey: "My journey",
    family: "Family",
    settings: "Settings",
    greeting: "Welcome to MORAFIQ",
    dashboardDesc: "We accompany you through every step of your health journey.",
    journeyCard: "Your journey",
    journeyCardDesc: "Follow your instructions and daily tasks.",
    understandCard: "Understand",
    understandCardDesc: "Understand your medical documents in simple language.",
    familyCard: "Family support",
    familyCardDesc: "Keep your family close to your journey.",
    assistant: "TAQWA | MORAFIQ",
    assistantDesc: "Your digital companion.",
    uploadTitle: "Analyze a medical document",
    uploadDesc: "Upload a document to receive a simplified explanation.",
    selectFile: "Choose a document",
    dragFile: "PDF, JPG or PNG",
    maxSize: "Maximum 10 MB",
    analyze: "Analyze with AI",
    analyzing: "Analyzing...",
    result: "Analysis result",
    disclaimer: "This explanation is for information only and does not replace a doctor.",
    noFile: "No document selected.",
    invalidType: "Unsupported file type. Choose PDF, JPG or PNG.",
    tooLarge: "File is too large. Maximum 10 MB.",
    analysisError: "Unable to analyze the document. Please try again.",
    speak: "Listen",
    stopSpeaking: "Stop reading",
    journeyTitle: "Your health journey",
    journeyDesc: "Organize your instructions and track your progress.",
    addTask: "Add task",
    taskPlaceholder: "Write a new task...",
    tasks: "Daily tasks",
    completed: "Completed",
    remaining: "Remaining",
    progress: "Progress",
    emptyTasks: "No tasks yet. Add your first task.",
    familyTitle: "Family support",
    familyDesc: "You choose what you share.",
    familyPrivacy: "Your privacy comes first",
    familyPrivacyDesc: "You control what information is shared.",
    familyName: "Name",
    familyPlaceholder: "Enter a family member's name",
    addFamily: "Add member",
    familyEmpty: "No family members added.",
    shareNote: "This is a prototype. No data is currently sent to family members.",
    settingsTitle: "Settings",
    language: "App language",
    currentPath: "Journey starting point",
    changePath: "Change",
    reset: "Start over",
    footer: "MORAFIQ · Your digital health companion",
    back: "Back",
    today: "Today",
    safe: "Privacy and security",
    safeDesc: "Do not upload real medical records or personal information in this demo.",
    askDoctor: "Prepare questions for your doctor",
    askDoctorDesc: "Write down the questions you want to ask your doctor.",
    questionPlaceholder: "Write your question...",
    send: "Add question",
    questions: "My questions",
    noQuestions: "No questions added.",
    remove: "Remove",
    home: "Home",
  },
};

const initialTasks = [
  { id: 1, title: "مراجعة تعليمات الطبيب", done: false },
  { id: 2, title: "تحضير الأسئلة للموعد القادم", done: false },
  { id: 3, title: "تنظيم الوثائق الطبية", done: true },
];

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("ar");
  const [hasStarted, setHasStarted] = useState(false);
  const [entryPath, setEntryPath] = useState<EntryPath>("home");
  const [tab, setTab] = useState<Tab>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [familyMembers, setFamilyMembers] = useState<string[]>([]);
  const [familyInput, setFamilyInput] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [questionInput, setQuestionInput] = useState("");

  const t = translations[language];
  const isArabic = language === "ar";
  const completedTasks = tasks.filter((task) => task.done).length;
  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [previewUrl]);

  function navigate(next: Tab) {
    setTab(next);
    setMenuOpen(false);
    setIsSpeaking(false);
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setAnalysis("");
    setAnalysisError("");

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadError(t.invalidType);
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError(t.tooLarge);
      e.target.value = "";
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function removeFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setAnalysis("");
    setAnalysisError("");
    setUploadError("");
  }

async function speakTaqwa(text: string) {
  try {
    const response = await fetch("/api/speak", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: `سلام، أنا تَقوى، مرافقتك الرقمية. راني هنا باش نشرحلك وثيقتك خطوة بخطوة. ${text}`,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.audio) {
      throw new Error(data.error || "تعذر إنشاء الصوت.");
    }

    const binary = atob(data.audio);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const audioBlob = new Blob([bytes], {
      type: "audio/wav",
    });

    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);

    audio.onended = () => URL.revokeObjectURL(audioUrl);

    await audio.play();
  } catch (error) {
    console.error("Taqwa voice error:", error);
    setAnalysisError(
      "تم التحليل،لكن المحاولات اليومية للمرافقة تقوى تجاوزت الحد الاقصى اليومي"
    );
  }
}

  async function handleAnalyze() {
    if (!selectedFile) {
      setUploadError(t.noFile);
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError("");
    setAnalysis("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t.analysisError);
      }

      const result = data.analysis || data.result || data.output_text;

      if (!result) {
        throw new Error(t.analysisError);
      }

      setAnalysis(String(result));
    } catch (error) {
      console.error("MORAFIQ analysis:", error);
      setAnalysisError(
        error instanceof Error ? error.message : t.analysisError
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

 
async function speakAnalysis() {
  if (!analysis) return;

  setIsSpeaking(true);
  setAnalysisError("");

  try {
    await speakTaqwa(analysis);
  } catch (error) {
    console.error("Taqwa playback error:", error);
    setAnalysisError("تعذر تشغيل صوت تَقوى. حاول مجددًا.");
  } finally {
    setIsSpeaking(false);
  }
}


  function addTask() {
    if (!newTask.trim()) return;

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: newTask.trim(),
        done: false,
      },
    ]);
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function addFamilyMember() {
    if (!familyInput.trim()) return;
    setFamilyMembers((current) => [...current, familyInput.trim()]);
    setFamilyInput("");
  }

  function addQuestion() {
    if (!questionInput.trim()) return;
    setQuestions((current) => [...current, questionInput.trim()]);
    setQuestionInput("");
  }

  const navItems: {
    id: Tab;
    label: string;
    icon: typeof LayoutDashboard;
  }[] = [
    { id: "home", label: t.dashboard, icon: LayoutDashboard },
    { id: "understand", label: t.understand, icon: FileText },
    { id: "journey", label: t.journey, icon: ClipboardCheck },
    { id: "family", label: t.family, icon: Users },
    { id: "settings", label: t.settings, icon: Settings },
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
  };

  if (!hasStarted) {
    return (
      <main
        dir={isArabic ? "rtl" : "ltr"}
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071c30] px-4 py-8 text-white"
      >
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative w-full max-w-5xl">
          <header className="mb-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 p-3 text-[#071c30]">
                <HeartPulse size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-wider">MORAFIQ</h1>
                <p className="text-xs text-teal-300">مَرافِق</p>
              </div>
            </div>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-white outline-none"
              aria-label={t.language}
            >
              <option className="text-black" value="ar">العربية</option>
              <option className="text-black" value="fr">Français</option>
              <option className="text-black" value="en">English</option>
            </select>
          </header>

          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-bold text-teal-300">
                <Sparkles size={14} className="ml-2" />
                {t.demo}
              </span>

              <h2 className="mb-5 text-4xl font-black leading-tight sm:text-5xl">
                {t.welcome}
              </h2>

              <p className="mb-8 max-w-lg text-base leading-8 text-slate-300">
                {t.slogan}
                <br />
                {t.welcomeDesc}
              </p>

              <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl">
                <h3 className="mb-5 text-lg font-bold">{t.choosePath}</h3>

                <div className="grid gap-3">
                  {([
                    {
                      id: "hospital" as const,
                      icon: Hospital,
                      title: t.hospitalOption,
                      desc: t.hospitalOptionDesc,
                    },
                    {
                      id: "home" as const,
                      icon: House,
                      title: t.homeOption,
                      desc: t.homeOptionDesc,
                    },
                  ]).map((option) => {
                    const Icon = option.icon;
                    const active = entryPath === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setEntryPath(option.id)}
                        className={`flex items-center gap-4 rounded-2xl border p-4 text-start transition ${
                          active
                            ? "border-teal-400 bg-teal-400/10"
                            : "border-white/10 bg-white/[0.04] hover:bg-white/10"
                        }`}
                      >
                        <div className="rounded-xl bg-white/10 p-3 text-teal-300">
                          <Icon size={24} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold">{option.title}</p>
                          <p className="mt-1 text-xs leading-6 text-slate-400">
                            {option.desc}
                          </p>
                        </div>
                        {active && (
                          <CheckCircle2 className="text-teal-300" size={21} />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setHasStarted(true);
                    setTab("home");
                  }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-500 px-5 py-4 font-black text-[#071c30] shadow-lg shadow-teal-500/20 transition hover:scale-[1.01]"
                >
                  {t.start}
                  {isArabic ? <ArrowLeft size={19} /> : <ArrowRight size={19} />}
                </button>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="relative mx-auto flex aspect-square max-w-md items-center justify-center rounded-full border border-teal-300/20 bg-gradient-to-br from-teal-400/10 to-blue-500/10">
                <div className="absolute inset-8 rounded-full border border-teal-300/20" />
                <div className="absolute inset-16 rounded-full border border-teal-300/20" />
                <motion.div
                  animate={{ scale: [1, 1.07, 1], rotate: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="rounded-[2.5rem] bg-gradient-to-br from-teal-400 to-cyan-500 p-10 text-[#071c30] shadow-2xl shadow-teal-500/30"
                >
                  <HeartPulse size={105} strokeWidth={1.5} />
                </motion.div>
                <div className="absolute right-10 top-16 rounded-2xl border border-white/10 bg-[#102c43] p-4 shadow-xl">
                  <ShieldCheck size={27} className="text-teal-300" />
                </div>
                <div className="absolute bottom-16 left-8 rounded-2xl border border-white/10 bg-[#102c43] p-4 shadow-xl">
                  <Activity size={27} className="text-cyan-300" />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-12 text-center text-xs text-slate-500">{t.footer}</p>
        </div>
      </main>
    );
  }

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f3f7fa] text-[#183047]"
    >
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside
          className={`fixed inset-y-0 z-40 w-72 border-slate-200 bg-[#0b2238] p-6 text-white transition-transform duration-300 md:sticky md:top-0 md:flex md:h-screen md:translate-x-0 md:flex-col md:border-l ${
            isArabic ? "right-0" : "left-0"
          } ${menuOpen ? "translate-x-0" : isArabic ? "translate-x-full" : "-translate-x-full"}`}
        >
          <div className="mb-10 flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 p-3 text-[#092238]">
              <HeartPulse size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-wider">MORAFIQ</h1>
              <p className="text-[10px] tracking-widest text-teal-300">مَرافِق</p>
            </div>
          </div>

          <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
            <div className="mb-2 flex items-center gap-2 text-teal-300">
              <Sparkles size={16} />
              <span className="text-xs font-bold">{t.assistant}</span>
            </div>
            <p className="text-xs leading-6 text-slate-400">{t.assistantDesc}</p>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-gradient-to-r from-teal-400/20 to-cyan-400/10 text-teal-300"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                  {active && (
                    <span className="mr-auto h-2 w-2 rounded-full bg-teal-400" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 rounded-2xl border border-teal-400/20 bg-teal-400/10 p-4">
            <ShieldCheck className="mb-2 text-teal-300" size={22} />
            <p className="text-xs font-bold text-teal-200">{t.safe}</p>
            <p className="mt-2 text-[11px] leading-5 text-slate-400">{t.safeDesc}</p>
          </div>

          <button
            type="button"
            onClick={() => setHasStarted(false)}
            className="mt-5 flex items-center gap-2 text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft size={15} />
            {t.reset}
          </button>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
              >
                <Menu size={22} />
              </button>
              <div>
                <p className="text-sm font-black text-[#123b59]">{t.appName}</p>
                <p className="text-[10px] text-slate-400">{t.slogan}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden rounded-full bg-teal-50 px-3 py-2 text-[10px] font-bold text-teal-700 sm:block">
                {t.demo}
              </span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="max-w-[105px] rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs font-bold outline-none"
                aria-label={t.language}
              >
                <option value="ar">العربية</option>
                <option value="fr">Français</option>
                <option value="en">English</option>
              </select>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#123b59] text-teal-300">
                <HeartPulse size={20} />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-9">
            <AnimatePresence mode="wait">
              <motion.section
                key={tab}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2 }}
              >
                {tab === "home" && (
                  <div>
                    <div className="relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0c2942] via-[#123b59] to-[#087f82] p-7 text-white shadow-xl sm:p-10">
                      <div className="absolute -left-12 -top-20 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl" />
                      <div className="relative max-w-2xl">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-teal-200">
                          <Activity size={14} />
                          {t.today}
                        </span>
                        <h2 className="mb-3 text-3xl font-black sm:text-4xl">
                          {t.greeting}
                        </h2>
                        <p className="max-w-xl text-sm leading-7 text-slate-300">
                          {t.dashboardDesc}
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate("journey")}
                          className="mt-6 flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-3 text-sm font-black text-[#0b263d] transition hover:bg-teal-300"
                        >
                          {t.journey}
                          <ChevronLeft size={17} />
                        </button>
                      </div>
                      <HeartPulse className="absolute bottom-5 left-7 hidden text-white/10 sm:block" size={125} />
                    </div>

                    <div className="mb-8 grid gap-4 sm:grid-cols-3">
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                          <span className="rounded-xl bg-teal-50 p-3 text-teal-700">
                            <ClipboardCheck size={23} />
                          </span>
                          <span className="text-xs text-slate-400">{t.progress}</span>
                        </div>
                        <p className="text-3xl font-black text-[#123b59]">{progress}%</p>
                        <p className="mt-1 text-xs text-slate-500">{t.journeyCard}</p>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                          <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
                            <CheckCircle2 size={23} />
                          </span>
                          <span className="text-xs text-slate-400">{t.completed}</span>
                        </div>
                        <p className="text-3xl font-black text-[#123b59]">{completedTasks}</p>
                        <p className="mt-1 text-xs text-slate-500">{t.tasks}</p>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                          <span className="rounded-xl bg-violet-50 p-3 text-violet-700">
                            <Users size={23} />
                          </span>
                          <span className="text-xs text-slate-400">{t.family}</span>
                        </div>
                        <p className="text-3xl font-black text-[#123b59]">{familyMembers.length}</p>
                        <p className="mt-1 text-xs text-slate-500">{t.familyTitle}</p>
                      </div>
                    </div>

                    <h3 className="mb-5 text-lg font-black text-[#123b59]">
                      {t.dashboard}
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        {
                          id: "understand" as const,
                          icon: FileText,
                          title: t.understandCard,
                          desc: t.understandCardDesc,
                          color: "bg-blue-50 text-blue-700",
                        },
                        {
                          id: "journey" as const,
                          icon: ClipboardCheck,
                          title: t.journeyCard,
                          desc: t.journeyCardDesc,
                          color: "bg-teal-50 text-teal-700",
                        },
                        {
                          id: "family" as const,
                          icon: Users,
                          title: t.familyCard,
                          desc: t.familyCardDesc,
                          color: "bg-violet-50 text-violet-700",
                        },
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() => navigate(card.id)}
                            className="group rounded-2xl border border-slate-200 bg-white p-6 text-start shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                          >
                            <div className={`mb-5 inline-flex rounded-2xl p-4 ${card.color}`}>
                              <Icon size={25} />
                            </div>
                            <h4 className="mb-2 font-black text-[#123b59]">{card.title}</h4>
                            <p className="text-xs leading-6 text-slate-500">{card.desc}</p>
                            <div className="mt-5 flex items-center justify-end text-teal-600">
                              <ArrowLeft size={18} className="transition group-hover:-translate-x-1" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {tab === "understand" && (
                  <div className="mx-auto max-w-4xl">
                    <div className="mb-7">
                      <span className="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                        <Sparkles size={14} className="ml-2" />
                        FAHEMNI
                      </span>
                      <h2 className="text-3xl font-black text-[#123b59]">{t.understand}</h2>
                      <p className="mt-2 text-sm text-slate-500">{t.uploadDesc}</p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-2xl bg-blue-50 p-3 text-blue-700">
                          <FileText size={25} />
                        </div>
                        <div>
                          <h3 className="font-black text-[#123b59]">{t.uploadTitle}</h3>
                          <p className="mt-1 text-xs text-slate-400">{t.maxSize}</p>
                        </div>
                      </div>

                      <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition hover:border-teal-400 hover:bg-teal-50/40">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                        <div className="mb-4 rounded-2xl bg-white p-4 text-teal-600 shadow-sm">
                          <Upload size={30} />
                        </div>
                        <span className="font-bold text-[#123b59]">{t.selectFile}</span>
                        <span className="mt-2 text-xs text-slate-400">{t.dragFile}</span>
                        <span className="mt-1 text-[10px] text-slate-400">{t.maxSize}</span>
                      </label>

                      {uploadError && (
                        <p className="mt-3 rounded-xl bg-red-50 p-3 text-xs text-red-600">
                          {uploadError}
                        </p>
                      )}

                      {selectedFile && (
                        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-white p-3 text-teal-600">
                              {selectedFile.type === "application/pdf" ? (
                                <File size={22} />
                              ) : (
                                <FileImage size={22} />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-bold text-[#123b59]">
                                {selectedFile.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={removeFile}
                              className="rounded-xl p-2 text-red-500 hover:bg-red-50"
                              aria-label={t.remove}
                            >
                              <X size={19} />
                            </button>
                          </div>

                          {previewUrl && selectedFile.type.startsWith("image/") && (
                            <img
                              src={previewUrl}
                              alt="Document preview"
                              className="mt-4 max-h-64 w-full rounded-xl object-contain"
                            />
                          )}

                          <button
                            type="button"
                            disabled={isAnalyzing}
                            onClick={handleAnalyze}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123b59] to-[#087f82] px-5 py-4 text-sm font-black text-white shadow-lg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isAnalyzing ? (
                              <Loader2 className="animate-spin" size={19} />
                            ) : (
                              <Sparkles size={19} />
                            )}
                            {isAnalyzing ? t.analyzing : t.analyze}
                          </button>
                        </div>
                      )}

                      {analysisError && (
                        <div className="mt-5 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                          {analysisError}
                        </div>
                      )}

                      {analysis && (
                        <div className="mt-7 rounded-2xl border border-teal-100 bg-teal-50/50 p-5 sm:p-6">
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 font-black text-[#123b59]">
                              <Sparkles className="text-teal-600" size={20} />
                              {t.result}
                            </div>
                            <button
                              type="button"
                              onClick={speakAnalysis}
                              className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-teal-700 shadow-sm"
                            >
                              {isSpeaking ? <VolumeX size={17} /> : <Volume2 size={17} />}
                              {isSpeaking ? t.stopSpeaking : t.speak}
                            </button>
                          </div>

                          <div className="whitespace-pre-wrap text-sm leading-8 text-slate-700">
                            {analysis}
                          </div>

                          <div className="mt-5 rounded-xl border border-teal-100 bg-white p-3 text-xs leading-6 text-slate-500">
                            <ShieldCheck className="mb-1 inline ml-2 text-teal-600" size={16} />
                            {t.disclaimer}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50 p-4 text-xs leading-6 text-amber-800">
                      <ShieldCheck size={17} className="mb-1 inline ml-2" />
                      {t.safeDesc}
                    </div>

                    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                          <MessageCircle size={22} />
                        </div>
                        <div>
                          <h3 className="font-black text-[#123b59]">{t.askDoctor}</h3>
                          <p className="mt-1 text-xs text-slate-400">{t.askDoctorDesc}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <input
                          value={questionInput}
                          onChange={(e) => setQuestionInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") addQuestion();
                          }}
                          placeholder={t.questionPlaceholder}
                          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-400"
                        />
                        <button
                          type="button"
                          onClick={addQuestion}
                          className="rounded-xl bg-[#123b59] px-4 text-white transition hover:bg-teal-700"
                        >
                          <Plus size={20} />
                        </button>
                      </div>

                      <div className="mt-4 space-y-2">
                        {questions.length === 0 ? (
                          <p className="text-xs text-slate-400">{t.noQuestions}</p>
                        ) : (
                          questions.map((question, index) => (
                            <div key={index} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                              <span>{question}</span>
                              <button
                                type="button"
                                onClick={() => setQuestions((current) => current.filter((_, i) => i !== index))}
                                className="text-red-500"
                              >
                                <X size={17} />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {tab === "journey" && (
                  <div className="mx-auto max-w-4xl">
                    <div className="mb-8">
                      <span className="mb-3 inline-flex rounded-full bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700">
                        AFTERCARE
                      </span>
                      <h2 className="text-3xl font-black text-[#123b59]">{t.journeyTitle}</h2>
                      <p className="mt-2 text-sm text-slate-500">{t.journeyDesc}</p>
                    </div>

                    <div className="mb-6 rounded-3xl bg-gradient-to-br from-[#123b59] to-[#087f82] p-6 text-white shadow-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-teal-100">{t.progress}</p>
                          <p className="mt-2 text-4xl font-black">{progress}%</p>
                          <p className="mt-2 text-xs text-slate-300">
                            {completedTasks} / {tasks.length} · {t.completed}
                          </p>
                        </div>
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border-[7px] border-teal-300/40 text-xl font-black">
                          {progress}%
                        </div>
                      </div>
                      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          className="h-full rounded-full bg-teal-300"
                        />
                      </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                      <div className="mb-6 flex items-center justify-between">
                        <h3 className="font-black text-[#123b59]">{t.tasks}</h3>
                        <span className="rounded-full bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700">
                          {tasks.length} 
                        </span>
                      </div>

                      <div className="mb-5 flex gap-2">
                        <input
                          value={newTask}
                          onChange={(e) => setNewTask(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") addTask();
                          }}
                          placeholder={t.taskPlaceholder}
                          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-400"
                        />
                        <button
                          type="button"
                          onClick={addTask}
                          className="flex items-center gap-2 rounded-xl bg-[#123b59] px-4 text-sm font-bold text-white hover:bg-teal-700"
                        >
                          <Plus size={18} />
                          <span className="hidden sm:inline">{t.addTask}</span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        {tasks.length === 0 ? (
                          <p className="py-8 text-center text-sm text-slate-400">{t.emptyTasks}</p>
                        ) : (
                          tasks.map((task) => (
                            <button
                              key={task.id}
                              type="button"
                              onClick={() => toggleTask(task.id)}
                              className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-start transition hover:border-teal-200"
                            >
                              {task.done ? (
                                <CheckCircle2 className="shrink-0 text-teal-600" size={22} />
                              ) : (
                                <Circle className="shrink-0 text-slate-300" size={22} />
                              )}
                              <span className={`flex-1 text-sm font-semibold ${task.done ? "text-slate-400 line-through" : "text-slate-700"}`}>
                                {task.title}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-amber-100 bg-amber-50 p-4 text-xs leading-6 text-amber-800">
                      <ShieldCheck size={17} className="mb-1 inline ml-2" />
                      لا تعتمد على هذه القائمة لتحديد جرعات الأدوية أو تغيير العلاج. أدخل فقط التعليمات التي أعطاها لك الطبيب.
                    </div>
                  </div>
                )}

                {tab === "family" && (
                  <div className="mx-auto max-w-4xl">
                    <div className="mb-8">
                      <span className="mb-3 inline-flex rounded-full bg-violet-50 px-3 py-2 text-xs font-bold text-violet-700">
                        SANAD
                      </span>
                      <h2 className="text-3xl font-black text-[#123b59]">{t.familyTitle}</h2>
                      <p className="mt-2 text-sm text-slate-500">{t.familyDesc}</p>
                    </div>

                    <div className="mb-6 rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-6">
                      <div className="flex items-start gap-4">
                        <div className="rounded-2xl bg-white p-3 text-teal-700 shadow-sm">
                          <ShieldCheck size={27} />
                        </div>
                        <div>
                          <h3 className="font-black text-[#123b59]">{t.familyPrivacy}</h3>
                          <p className="mt-2 text-sm leading-7 text-slate-500">{t.familyPrivacyDesc}</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="mb-5 font-black text-[#123b59]">{t.familyTitle}</h3>
                      <div className="flex gap-2">
                        <input
                          value={familyInput}
                          onChange={(e) => setFamilyInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") addFamilyMember();
                          }}
                          placeholder={t.familyPlaceholder}
                          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-400"
                        />
                        <button
                          type="button"
                          onClick={addFamilyMember}
                          className="flex items-center gap-2 rounded-xl bg-[#123b59] px-4 text-sm font-bold text-white hover:bg-teal-700"
                        >
                          <Plus size={18} />
                          <span className="hidden sm:inline">{t.addFamily}</span>
                        </button>
                      </div>

                      <div className="mt-5 space-y-3">
                        {familyMembers.length === 0 ? (
                          <p className="py-6 text-center text-sm text-slate-400">{t.familyEmpty}</p>
                        ) : (
                          familyMembers.map((member, index) => (
                            <div key={`${member}-${index}`} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                              <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
                                <Heart size={19} />
                              </div>
                              <span className="flex-1 text-sm font-bold text-slate-700">{member}</span>
                              <button
                                type="button"
                                onClick={() => setFamilyMembers((current) => current.filter((_, i) => i !== index))}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                              >
                                <X size={18} />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <p className="mt-5 rounded-2xl border border-amber-100 bg-amber-50 p-4 text-xs leading-6 text-amber-800">
                      {t.shareNote}
                    </p>
                  </div>
                )}

                {tab === "settings" && (
                  <div className="mx-auto max-w-3xl">
                    <div className="mb-8">
                      <h2 className="text-3xl font-black text-[#123b59]">{t.settingsTitle}</h2>
                      <p className="mt-2 text-sm text-slate-500">{t.slogan}</p>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                            <Languages size={22} />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-black text-[#123b59]">{t.language}</h3>
                            <p className="mt-1 text-xs text-slate-400">Arabic · Français · English</p>
                          </div>
                        </div>
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value as Language)}
                          className="mt-5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
                        >
                          <option value="ar">العربية</option>
                          <option value="fr">Français</option>
                          <option value="en">English</option>
                        </select>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                            {entryPath === "hospital" ? <Hospital size={22} /> : <House size={22} />}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-black text-[#123b59]">{t.currentPath}</h3>
                            <p className="mt-1 text-xs text-slate-400">
                              {entryPath === "hospital" ? t.hospitalOption : t.homeOption}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setHasStarted(false)}
                          className="mt-5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#123b59] hover:bg-slate-50"
                        >
                          {t.changePath}
                        </button>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3">
                          <ShieldCheck size={24} className="text-teal-600" />
                          <div>
                            <h3 className="font-black text-[#123b59]">{t.safe}</h3>
                            <p className="mt-1 text-xs leading-6 text-slate-500">{t.safeDesc}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.section>
            </AnimatePresence>

            <footer className="mt-12 border-t border-slate-200 py-6 text-center text-[10px] text-slate-400">
              {t.footer}
              <span className="mx-2">·</span>
              powered by dv NOURELISSLAM LAGRAA
            </footer>
          </div>
        </div>

        {menuOpen && (
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/30 md:hidden"
          />
        )}
      </div>
    </main>
  );
}