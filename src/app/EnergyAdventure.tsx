"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type CSSProperties } from "react";
import {
  Activity, ArrowLeft, ArrowRight, Award, BarChart3, Battery, BookOpen, Bot, Check, CheckCircle2,
  ChevronDown, ChevronRight, Clock3, Compass, Droplets, FileText, Flag, FlaskConical, Gamepad2,
  GraduationCap, HelpCircle, Home, Info, Leaf, Lightbulb, LockKeyhole, Map, Maximize2, Minus,
  Play, Plus, Printer, RotateCcw, Search, Settings, ShieldCheck, Sparkles, Star, Sun, Trophy,
  Users, Volume2, VolumeX, Wind, X, Zap, type LucideIcon,
} from "lucide-react";
import EnergyScene from "./EnergyScene";
import GameArena, { type GameId } from "./GameArena";
import TeacherDashboard from "./TeacherDashboard";
import Evaluation from "./Evaluation";
import type { AppSettings, EvaluationReport, PlayerProgress } from "./app-types";
import { caseStudies, gameCatalog, glossary, lessons, questionBank, robots, zones, type Question } from "./energy-data";

type ViewId = "map" | "materials" | "lab" | "challenges" | "encyclopedia" | "achievements" | "teacher" | "about" | "evaluation";
type MissionSession = { zoneId: number; mission: number; questions: Question[]; index: number; correct: number; selected: string | null; feedback: string | null; result: boolean };
type NavItem = { id: ViewId; label: string; icon: LucideIcon };

const STORAGE_KEY = "energy-robot-adventure-v1";
const DEFAULT_SETTINGS: AppSettings = { evaluationMinutes: 30, unlockStars: 4, difficulty: "Campuran", graphics: "Normal", music: false, sound: true, zoneNames: {} };
const navigation: NavItem[] = [
  { id: "map", label: "Peta Petualangan", icon: Map },
  { id: "materials", label: "Materi", icon: BookOpen },
  { id: "lab", label: "Laboratorium Energi", icon: FlaskConical },
  { id: "challenges", label: "Tantangan", icon: Gamepad2 },
  { id: "encyclopedia", label: "Ensiklopedia", icon: Lightbulb },
  { id: "achievements", label: "Pencapaian", icon: Trophy },
  { id: "teacher", label: "Mode Guru", icon: GraduationCap },
];
const zonePositions = [
  { row: 1, column: 1 }, { row: 1, column: 2 }, { row: 1, column: 3 }, { row: 1, column: 4 },
  { row: 2, column: 4 }, { row: 2, column: 3 }, { row: 2, column: 2 }, { row: 2, column: 1 },
  { row: 3, column: 2 }, { row: 3, column: 3 },
];
const badgeNames = ["Energy Beginner", "Solar Explorer", "Wind Master", "Hydro Hero", "Electricity Expert", "Energy Transformer", "Renewable Ranger", "Energy Guardian", "City Saver", "Energy Master"];
const badgeDescriptions = ["Misi pertamamu dimulai!", "Ahli cahaya Matahari", "Penjelajah angin", "Penjaga tenaga air", "Jagoan energi listrik", "Pakar perubahan energi", "Penjelajah energi terbarukan", "Pelindung sumber daya", "Pahlawan kota hemat energi", "Juara seluruh dunia energi"];
const resourceOptions = [
  { id: "solar", title: "Panel surya", icon: "☀️", capacity: 44, cost: 22, impact: 8, clean: true },
  { id: "wind", title: "Turbin angin", icon: "🌬️", capacity: 34, cost: 19, impact: 7, clean: true },
  { id: "hydro", title: "Pembangkit air", icon: "💧", capacity: 39, cost: 25, impact: 12, clean: true },
  { id: "fossil", title: "Gas / fosil", icon: "🔥", capacity: 47, cost: 31, impact: 37, clean: false },
];
const applianceChallenges = [
  { name: "Lampu LED", icon: "💡", source: "Listrik", changes: "Listrik → cahaya + panas" },
  { name: "Kipas angin", icon: "🌀", source: "Listrik", changes: "Listrik → gerak" },
  { name: "Setrika", icon: "♨️", source: "Listrik", changes: "Listrik → panas" },
  { name: "Televisi", icon: "📺", source: "Listrik", changes: "Listrik → cahaya + bunyi" },
  { name: "Speaker", icon: "🔊", source: "Listrik", changes: "Listrik → bunyi" },
  { name: "Panel surya", icon: "🔆", source: "Cahaya Matahari", changes: "Cahaya → listrik" },
  { name: "Baterai", icon: "🔋", source: "Energi kimia", changes: "Kimia → listrik" },
];

const emptyPlayer = (name: string): PlayerProgress => ({ name, points: 0, stars: 0, missions: {}, badges: [], activities: ["Memulai petualangan energi"], createdAt: new Date().toISOString(), lastActive: new Date().toISOString() });
const progressCount = (player: PlayerProgress) => Object.keys(player.missions).length;
const zoneStarCount = (player: PlayerProgress, zoneId: number) => Object.entries(player.missions).filter(([key]) => key.startsWith(`${zoneId}-`)).reduce((sum, [, value]) => sum + value.stars, 0);
const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);

export default function EnergyAdventure() {
  const shellRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [player, setPlayer] = useState<PlayerProgress | null>(null);
  const [profiles, setProfiles] = useState<Record<string, PlayerProgress>>({});
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [questionOverrides, setQuestionOverrides] = useState<Record<string, Question>>({});
  const [deletedQuestionIds, setDeletedQuestionIds] = useState<string[]>([]);
  const [view, setView] = useState<ViewId>("map");
  const [welcomeName, setWelcomeName] = useState("");
  const [welcomeError, setWelcomeError] = useState("");
  const [selectedZone, setSelectedZone] = useState<number | null>(null);
  const [mission, setMission] = useState<MissionSession | null>(null);
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [selectedLesson, setSelectedLesson] = useState(lessons[0].id);
  const [teacherAuthenticated, setTeacherAuthenticated] = useState(false);
  const [teacherPassword, setTeacherPassword] = useState("");
  const [teacherError, setTeacherError] = useState("");
  const [showGuide, setShowGuide] = useState(false);
  const [showQuickSettings, setShowQuickSettings] = useState(false);
  const [toast, setToast] = useState("");
  const [encyclopediaQuery, setEncyclopediaQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { player?: PlayerProgress | null; profiles?: Record<string, PlayerProgress>; settings?: Partial<AppSettings>; customQuestions?: Question[]; questionOverrides?: Record<string, Question>; deletedQuestionIds?: string[]; mission?: MissionSession | null };
        setPlayer(parsed.player ?? null);
        setMission(parsed.mission ?? null);
        setProfiles(parsed.profiles ?? {});
        setSettings({ ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) });
        setCustomQuestions(parsed.customQuestions ?? []);
        setQuestionOverrides(parsed.questionOverrides ?? {});
        setDeletedQuestionIds(parsed.deletedQuestionIds ?? []);
        if (parsed.player?.name) setWelcomeName(parsed.player.name);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ player, profiles, settings, customQuestions, questionOverrides, deletedQuestionIds, mission }));
  }, [ready, player, profiles, settings, customQuestions, questionOverrides, deletedQuestionIds, mission]);

  useEffect(() => {
    if (!settings.music) return;
    let context: AudioContext | null = null;
    let oscillators: OscillatorNode[] = [];
    let gain: GainNode | null = null;
    try {
      context = new AudioContext();
      gain = context.createGain();
      gain.gain.value = 0.018;
      gain.connect(context.destination);
      [110, 164.81].forEach((frequency, index) => {
        const oscillator = context!.createOscillator();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        oscillator.connect(gain!);
        oscillator.start();
        oscillators.push(oscillator);
      });
    } catch { /* Audio can be unavailable; the rest of the game remains playable. */ }
    return () => { oscillators.forEach((oscillator) => oscillator.stop()); void context?.close(); };
  }, [settings.music]);

  const effectiveQuestions = useMemo(() => [...questionBank.filter((question) => !deletedQuestionIds.includes(question.id)).map((question) => questionOverrides[question.id] ?? question), ...customQuestions], [customQuestions, questionOverrides, deletedQuestionIds]);
  const selectedQuestionPool = settings.difficulty === "Campuran" ? effectiveQuestions : effectiveQuestions.filter((question) => question.difficulty === settings.difficulty);
  const totalMissions = player ? progressCount(player) : 0;
  const progress = Math.round((totalMissions / 50) * 100);
  const currentLevel = player ? Math.floor(player.points / 250) + 1 : 1;
  const levelProgress = player ? Math.round(((player.points % 250) / 250) * 100) : 0;
  const evaluationUnlocked = player ? zones.every((zone) => zoneStarCount(player, zone.id) >= settings.unlockStars) : false;

  const showMessage = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2700);
  }, []);
  const updateCurrentPlayer = (next: PlayerProgress) => {
    const key = next.name.toLocaleLowerCase("id-ID");
    setPlayer(next);
    setProfiles((current) => ({ ...current, [key]: next }));
  };
  const updateSettings = (next: AppSettings) => setSettings(next);
  const playAnswerTone = (correct: boolean) => {
    if (!settings.sound) return;
    try {
      const audio = new AudioContext();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = correct ? 720 : 240;
      gain.gain.value = 0.055;
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.18);
      oscillator.stop(audio.currentTime + 0.18);
      oscillator.onended = () => void audio.close();
    } catch { /* Ignore unavailable audio hardware. */ }
  };
  const goTo = (nextView: ViewId) => {
    setView(nextView);
    setSelectedZone(null);
    setActiveGame(null);
    if (nextView !== "map") setMission(null);
  };
  const startWithName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = welcomeName.trim().replace(/\s+/g, " ");
    if (name.length < 2) { setWelcomeError("Masukkan nama minimal 2 huruf agar EVO tahu siapa penjelajahnya."); return; }
    if (name.length > 24) { setWelcomeError("Nama maksimal 24 karakter ya."); return; }
    const key = name.toLocaleLowerCase("id-ID");
    const existing = profiles[key];
    const nextPlayer = existing ? { ...existing, lastActive: new Date().toISOString() } : emptyPlayer(name);
    setProfiles((current) => ({ ...current, [key]: nextPlayer }));
    setPlayer(nextPlayer);
    setMission(null);
    setWelcomeError("");
    showMessage(existing ? `Selamat datang kembali, ${nextPlayer.name}!` : `Petualanganmu dimulai, ${nextPlayer.name}!`);
  };
  const chooseExistingProfile = (key: string) => {
    const saved = profiles[key];
    if (!saved) return;
    setWelcomeName(saved.name);
    const nextPlayer = { ...saved, lastActive: new Date().toISOString() };
    setPlayer(nextPlayer);
    setProfiles((current) => ({ ...current, [key]: nextPlayer }));
  };
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) void shellRef.current?.requestFullscreen().catch(() => showMessage("Layar penuh tidak tersedia di browser ini."));
    else void document.exitFullscreen();
  };
  const unlockZone = (zoneId: number) => zoneId === 1 || (player !== null && zoneStarCount(player, zoneId - 1) >= settings.unlockStars);
  const openZone = (zoneId: number) => {
    if (!unlockZone(zoneId)) { showMessage(`Selesaikan minimal ${settings.unlockStars} bintang di zona sebelumnya untuk membuka zona ini.`); return; }
    setSelectedZone(zoneId);
  };
  const startMission = (zoneId: number, missionNumber: number) => {
    const filtered = settings.difficulty === "Campuran" ? effectiveQuestions : effectiveQuestions.filter((question) => question.difficulty === settings.difficulty);
    const pool = filtered.length >= 10 ? filtered : effectiveQuestions;
    setMission({ zoneId, mission: missionNumber, questions: shuffle(pool).slice(0, 10), index: 0, correct: 0, selected: null, feedback: null, result: false });
  };
  const answerMission = (answer: string) => {
    if (!mission || mission.feedback) return;
    const question = mission.questions[mission.index];
    const correct = answer === question.answer;
    setMission({ ...mission, selected: answer, correct: mission.correct + (correct ? 1 : 0), feedback: `${correct ? "Tepat sekali!" : `Jawaban yang benar: ${question.answer}.`} ${question.explanation}` });
    playAnswerTone(correct);
  };
  const advanceMission = () => {
    if (!mission) return;
    if (mission.index === mission.questions.length - 1) setMission({ ...mission, result: true });
    else setMission({ ...mission, index: mission.index + 1, selected: null, feedback: null });
  };
  const finishMission = () => {
    if (!player || !mission) return;
    const earnedStars = Math.min(5, Math.floor(mission.correct / 2));
    const missionKey = `${mission.zoneId}-${mission.mission}`;
    const previous = player.missions[missionKey];
    const record = { stars: Math.max(previous?.stars ?? 0, earnedStars), correct: Math.max(previous?.correct ?? 0, mission.correct), total: 10, completedAt: new Date().toISOString() };
    const nextMissions = { ...player.missions, [missionKey]: record };
    const nextStars = Object.values(nextMissions).reduce((sum, value) => sum + value.stars, 0);
    const badge = badgeNames[mission.zoneId - 1];
    const badges = earnedStars > 0 && !player.badges.includes(badge) ? [...player.badges, badge] : player.badges;
    const points = player.points + mission.correct * 10 + earnedStars * 16;
    const activity = `${zones[mission.zoneId - 1].title} · Misi ${mission.mission} (${earnedStars}★)`;
    updateCurrentPlayer({ ...player, points, stars: nextStars, missions: nextMissions, badges, activities: [activity, ...player.activities].slice(0, 30), lastActive: new Date().toISOString() });
    setMission(null);
    setSelectedZone(null);
    showMessage(earnedStars >= 4 ? `Misi tuntas! ${badge} terbuka dan kamu mendapat ${earnedStars} bintang.` : `Misi tersimpan. Dapatkan 4 bintang di zona ini untuk membuka selanjutnya.`);
  };
  const completeGame = (points: number, label: string) => {
    if (!player) return;
    const badges = player.badges.includes("Energy Challenger") ? player.badges : [...player.badges, "Energy Challenger"];
    updateCurrentPlayer({ ...player, points: player.points + points, badges, activities: [`Tantangan · ${label}`, ...player.activities].slice(0, 30), lastActive: new Date().toISOString() });
    setActiveGame(null);
    showMessage(`Hebat! +${points} Energy Points dari ${label}.`);
  };
  const saveEvaluation = useCallback((report: EvaluationReport) => {
    if (!player) return;
    const badges = report.score >= 90 && !player.badges.includes("Energy Master") ? [...player.badges, "Energy Master"] : player.badges;
    updateCurrentPlayer({ ...player, evaluation: report, badges, activities: [`Evaluasi akhir · ${report.score}%`, ...player.activities].slice(0, 30), lastActive: new Date().toISOString() });
    showMessage(`Rapor tersimpan. Hasilmu ${report.score}% — ${report.category}.`);
  }, [player]);
  const saveQuestion = (question: Question) => {
    if (questionBank.some((item) => item.id === question.id)) {
      setQuestionOverrides((current) => ({ ...current, [question.id]: question }));
      setDeletedQuestionIds((current) => current.filter((id) => id !== question.id));
    } else setCustomQuestions((current) => current.some((item) => item.id === question.id) ? current.map((item) => item.id === question.id ? question : item) : [...current, question]);
  };
  const deleteQuestion = (question: Question) => {
    if (questionBank.some((item) => item.id === question.id)) {
      setQuestionOverrides((current) => { const next = { ...current }; delete next[question.id]; return next; });
      setDeletedQuestionIds((current) => current.includes(question.id) ? current : [...current, question.id]);
    } else setCustomQuestions((current) => current.filter((item) => item.id !== question.id));
  };
  const importQuestions = (incoming: Question[]) => setCustomQuestions((current) => [...current, ...incoming.map((question, index) => ({ ...question, id: `IMP-${Date.now()}-${index}` }))]);
  const resetStudent = (key: string) => {
    setProfiles((current) => { const next = { ...current }; delete next[key]; return next; });
    if (player && player.name.toLocaleLowerCase("id-ID") === key) { setPlayer(null); setMission(null); }
    showMessage("Progres penjelajah berhasil diatur ulang.");
  };
  const speakGuide = () => {
    if (!("speechSynthesis" in window)) { showMessage("Narasi suara tidak didukung browser ini; baca petunjuk EVO pada layar ya."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`Hai ${player?.name ?? "Penjelajah"}! Aku EVO, Energy Virtual Operator. Ayo jelajahi energi, taklukkan tantangan, dan jadilah Energy Master!`);
    utterance.lang = "id-ID";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  if (!ready) return <div className="app-loading"><div className="loading-orbit">⚡</div><span>Menyiapkan dunia energi...</span></div>;
  if (!player) return <WelcomeScreen name={welcomeName} setName={(name) => { setWelcomeName(name); setWelcomeError(""); }} error={welcomeError} onSubmit={startWithName} profiles={profiles} onChoose={chooseExistingProfile} />;

  const grade = Math.floor((player.points % 250) / 50);
  const zoneLabel = (zoneId: number) => settings.zoneNames[zoneId] || zones[zoneId - 1].name;

  return <div className={`app-shell graphics-${settings.graphics.toLowerCase()}`} ref={shellRef}>
    <aside className="sidebar">
      <div className="brand-lockup"><div className="brand-bolt">ϟ</div><div><span>ENERGY</span><strong>ROBOT ADVENTURE</strong><small>MISI PENJELAJAH ENERGI</small></div></div>
      <div className="sidebar-evo-card"><div className="evo-card-glow" /><Image src="/images/evo-guide.webp" alt="Robot EVO, pemandu energi" width={250} height={300} priority className="sidebar-evo-image" /><div className="evo-caption"><span><i /> EVO AKTIF</span><strong>Siap berpetualang?</strong><button onClick={speakGuide}><Volume2 size={13} /> Dengarkan EVO</button></div><span className="sidebar-energy-orb">✦</span></div>
      <nav className="side-navigation" aria-label="Navigasi utama">{navigation.map((item) => {
        const Icon = item.icon;
        return <button key={item.id} className={`nav-link ${view === item.id ? "active" : ""}`} onClick={() => { goTo(item.id); if (item.id !== "teacher") setTeacherError(""); }}><Icon size={18} strokeWidth={2.1} /><span>{item.label}</span>{item.id === "map" && <i className="nav-live-dot" />}</button>;
      })}</nav>
      <div className="sidebar-progress"><div className="progress-title"><div><span className="eyebrow">PROGRESS BELAJAR</span><strong>{progress}%</strong></div><BarChart3 size={20} /></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><div className="sidebar-progress-meta"><span>{totalMissions}/50 misi</span><span>Level {currentLevel}</span></div></div>
      <div className="sidebar-footer"><button onClick={() => setShowGuide(true)}><HelpCircle size={14} /> Panduan</button><button onClick={() => goTo("about")}><Info size={14} /> Tentang</button><small>Created by Wiyanto Abu Hanif</small></div>
    </aside>

    <div className="main-column">
      <header className="topbar"><div className="mobile-brand"><span>ϟ</span> ENERGY ROBOT <b>ADVENTURE</b></div><div className="player-identity" onClick={() => { setPlayer(null); setMission(null); setWelcomeName(""); }} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter") { setPlayer(null); setMission(null); setWelcomeName(""); } }} title="Ganti penjelajah"><span className="player-avatar">{player.name.slice(0, 1).toUpperCase()}</span><div className="player-name-level"><b>{player.name}</b><span>Level {currentLevel} <i>·</i> Penjelajah energi</span><div className="level-track"><span style={{ width: `${levelProgress}%` }} /></div></div></div><div className="top-stat"><span className="stat-icon energy">⚡</span><div><b>{player.points.toLocaleString("id-ID")}</b><small>Energy Points</small></div></div><div className="top-stat"><span className="stat-icon star">⭐</span><div><b>{player.stars}</b><small>Bintang</small></div></div><div className="top-stat missions-top"><span className="stat-icon flag">🏁</span><div><b>{totalMissions}/50</b><small>Misi</small></div></div><div className="topbar-actions"><button className="icon-button" onClick={() => { setSettings({ ...settings, sound: !settings.sound }); if (!settings.sound) showMessage("Efek suara diaktifkan."); }} title={settings.sound ? "Matikan efek suara" : "Nyalakan efek suara"} aria-label="Atur suara">{settings.sound ? <Volume2 size={18} /> : <VolumeX size={18} />}</button><button className="icon-button" onClick={toggleFullscreen} title="Layar penuh" aria-label="Layar penuh"><Maximize2 size={17} /></button><button className="icon-button quick-settings-trigger" onClick={() => setShowQuickSettings(true)} title="Pengaturan tampilan" aria-label="Pengaturan tampilan"><Settings size={17} /></button></div></header>

      <main className="workspace">
        {view === "map" && <WorldMap player={player} settings={settings} zoneLabel={zoneLabel} zoneStars={zoneStarCount} unlocked={unlockZone} onZoneClick={openZone} onTalk={speakGuide} onEvaluation={() => goTo("evaluation")} evaluationUnlocked={evaluationUnlocked} />}
        {view === "materials" && <MaterialsView selectedLesson={selectedLesson} onSelect={setSelectedLesson} onPractice={() => { setView("challenges"); setActiveGame("quiz"); }} />}
        {view === "lab" && <LaboratoryView />}
        {view === "challenges" && <ChallengesView activeGame={activeGame} questionPool={selectedQuestionPool.length >= 25 ? selectedQuestionPool : effectiveQuestions} onSelect={(id) => setActiveGame(id)} onExit={() => setActiveGame(null)} onComplete={completeGame} onAnswerSound={playAnswerTone} />}
        {view === "encyclopedia" && <EncyclopediaView query={encyclopediaQuery} setQuery={setEncyclopediaQuery} />}
        {view === "achievements" && <AchievementsView player={player} onEvaluation={() => goTo("evaluation")} evaluationUnlocked={evaluationUnlocked} />}
        {view === "evaluation" && <Evaluation player={player} minutes={settings.evaluationMinutes} questionPool={selectedQuestionPool.length >= 25 ? selectedQuestionPool : effectiveQuestions} unlocked={evaluationUnlocked} onSave={saveEvaluation} />}
        {view === "about" && <AboutView onGuide={() => setShowGuide(true)} />}
        {view === "teacher" && (teacherAuthenticated ? <TeacherDashboard profiles={profiles} questions={effectiveQuestions} settings={settings} onSaveQuestion={saveQuestion} onDeleteQuestion={deleteQuestion} onImportQuestions={importQuestions} onSettingsChange={updateSettings} onResetPlayer={resetStudent} onLogout={() => setTeacherAuthenticated(false)} /> : <TeacherLogin password={teacherPassword} setPassword={setTeacherPassword} error={teacherError} onSubmit={(event) => { event.preventDefault(); if (teacherPassword === "Inovatif") { setTeacherAuthenticated(true); setTeacherPassword(""); setTeacherError(""); } else setTeacherError("Kata sandi belum tepat. Coba lagi."); }} />)}
      </main>
      <footer className="main-footer"><span>IPAS KELAS 6 · FASE C <i>•</i> KURIKULUM MERDEKA</span><button onClick={() => goTo("about")}>Tentang aplikasi <ChevronRight size={13} /></button><span>Created by Wiyanto Abu Hanif</span></footer>
    </div>

    {selectedZone && <ZoneMissionModal zone={zones[selectedZone - 1]} displayName={zoneLabel(selectedZone)} player={player} zoneStars={zoneStarCount(player, selectedZone)} onClose={() => setSelectedZone(null)} onStart={(missionNumber) => startMission(selectedZone, missionNumber)} />}
    {mission && <MissionOverlay session={mission} onAnswer={answerMission} onNext={advanceMission} onFinish={finishMission} onClose={() => setMission(null)} />}
    {showGuide && <GuideModal onClose={() => setShowGuide(false)} onTalk={speakGuide} />}
    {showQuickSettings && <QuickSettings settings={settings} onSave={updateSettings} onClose={() => setShowQuickSettings(false)} />}
    {toast && <div className="toast-message"><Sparkles size={16} /> {toast}</div>}
  </div>;
}

function WelcomeScreen({ name, setName, error, onSubmit, profiles, onChoose }: { name: string; setName: (name: string) => void; error: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void; profiles: Record<string, PlayerProgress>; onChoose: (key: string) => void }) {
  const savedProfiles = Object.entries(profiles).sort(([, a], [, b]) => a.name.localeCompare(b.name, "id"));
  return <main className="welcome-screen"><div className="welcome-backdrop" /><div className="welcome-stars">✦　　　·　　✧　　　　·　　　　✦</div><div className="welcome-brand"><span className="brand-bolt">ϟ</span><div><b>ENERGY ROBOT</b><strong>ADVENTURE</strong><small>MISI PENJELAJAH ENERGI</small></div></div><section className="welcome-card"><div className="welcome-visual"><div className="welcome-glow" /><Image src="/images/evo-guide.webp" alt="EVO menyambut penjelajah" width={290} height={360} priority /><span className="welcome-float-tag">🤖 EVO ONLINE</span><span className="welcome-spark spark-one">✦</span><span className="welcome-spark spark-two">⚡</span></div><div className="welcome-copy"><span className="eyebrow">MISI PENJELAJAH ENERGI · IPAS KELAS 6</span><h1>Selamat datang,<br /><em>Penjelajah Energi!</em></h1><p>Temani EVO menjelajahi planet, menyalakan kota masa depan, dan mengumpulkan Energy Crystal.</p><div className="welcome-tagline">“Jelajahi Energi, Taklukkan Tantangan, Jadilah Energy Master!”</div><form onSubmit={onSubmit} className="welcome-form"><label htmlFor="player-name">Nama penjelajah</label><div className="name-input-wrap"><Bot size={18} /><input id="player-name" autoComplete="given-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Tulis namamu di sini..." maxLength={24} /></div>{error && <p className="form-error">{error}</p>}<button className="primary-button welcome-submit" type="submit"><Play size={17} fill="currentColor" /> MULAI PETUALANGAN <ArrowRight size={16} /></button></form>{savedProfiles.length > 0 && <details className="returning-player"><summary>Sudah pernah bermain? Pilih profil penjelajah</summary><div>{savedProfiles.map(([key, saved]) => <button key={key} onClick={() => onChoose(key)}>{saved.name}<small>Level {Math.floor(saved.points / 250) + 1} · {saved.points} EP</small></button>)}</div></details>}<div className="welcome-trust"><span><ShieldCheck size={14} /> Progres tersimpan otomatis</span><span><Star size={14} /> 10 zona petualangan</span></div></div></section><div className="welcome-footer">Created by Wiyanto Abu Hanif <span>·</span> Media belajar interaktif IPAS Fase C</div></main>;
}

function WorldMap({ player, settings, zoneLabel, zoneStars, unlocked, onZoneClick, onTalk, onEvaluation, evaluationUnlocked }: { player: PlayerProgress; settings: AppSettings; zoneLabel: (zoneId: number) => string; zoneStars: (player: PlayerProgress, zoneId: number) => number; unlocked: (zoneId: number) => boolean; onZoneClick: (zoneId: number) => void; onTalk: () => void; onEvaluation: () => void; evaluationUnlocked: boolean }) {
  const completed = Object.keys(player.missions).length;
  return <div className="world-map-view">
    <section className="map-scene"><Image src="/images/energy-world.webp" alt="Dunia futuristik energi dengan panel surya, turbin angin, kota, dan air terjun" fill priority sizes="(max-width: 900px) 100vw, 80vw" className="map-background" /><div className="map-vignette" /><div className="map-top-copy"><div><span className="map-kicker"><span className="pulse-dot" /> PETA DUNIA ENERGI · SEKTOR 01—10</span><h1>Petualangan dimulai,<br /><em>{player.name}!</em></h1><p>Jelajahi zona satu demi satu dan kumpulkan Energy Crystal.</p></div><div className="map-completion-chip"><div className="completion-ring"><span>{Math.round((completed / 50) * 100)}<small>%</small></span></div><div><b>PROGRESS MISI</b><span>{completed} dari 50 misi</span></div></div></div>
      <div className="map-guide-bubble"><div className="guide-bubble-avatar"><Image src="/images/evo-guide.webp" alt="EVO" width={78} height={86} /></div><div><span>✦ EVO BERBICARA</span><p>“Ayo, {player.name}! Kota futuristik butuh bantuanmu.”</p><button onClick={onTalk}><Volume2 size={12} /> Dengarkan</button></div></div>
      <svg className="map-energy-trail" viewBox="0 0 1000 480" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="glow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs><path d="M285 138 C335 90 360 90 445 138 S560 180 612 138 S735 92 780 138 C835 192 840 235 780 268 S690 312 612 268 S500 228 445 268 S330 314 285 268 C230 315 310 386 445 402 S545 420 612 402" fill="none" stroke="rgba(54,225,255,.35)" strokeWidth="7" strokeLinecap="round" filter="url(#glow)" /><path d="M285 138 C335 90 360 90 445 138 S560 180 612 138 S735 92 780 138 C835 192 840 235 780 268 S690 312 612 268 S500 228 445 268 S330 314 285 268 C230 315 310 386 445 402 S545 420 612 402" fill="none" stroke="rgba(169,250,255,.84)" strokeWidth="2.4" strokeDasharray="5 10" strokeLinecap="round" /></svg>
      <div className="zone-grid">{zones.map((zone) => {
        const stars = zoneStars(player, zone.id);
        const isUnlocked = unlocked(zone.id);
        const isCompleted = stars >= settings.unlockStars;
        const position = zonePositions[zone.id - 1];
        return <button key={zone.id} onClick={() => onZoneClick(zone.id)} className={`zone-node ${isUnlocked ? "unlocked" : "locked"} ${isCompleted ? "zone-complete" : ""} ${zone.id === 1 ? "first-zone" : ""}`} style={{ gridColumn: position.column, gridRow: position.row, "--zone-color": zone.color } as CSSProperties} aria-label={`${zoneLabel(zone.id)}${isUnlocked ? "" : ", terkunci"}`}><span className="zone-number">{isUnlocked ? zone.id : <LockKeyhole size={12} />}</span><span className="zone-icon">{zone.icon}</span><span className="zone-node-copy"><b>{zoneLabel(zone.id)}</b><small>{zone.title}</small></span><span className="zone-stars">{stars > 0 ? `⭐ ${stars}` : isUnlocked ? "✦ Misi" : "Terkunci"}</span>{isCompleted && <span className="zone-complete-check"><Check size={11} /></span>}</button>;
      })}</div>
      <div className="map-squad"><span className="squad-label">TIM ROBOT PENDUKUNG</span>{robots.filter((robot) => robot.name !== "EVO").map((robot) => <div key={robot.name} className="squad-bot" style={{ "--robot-color": robot.color } as CSSProperties}><span>{robot.icon}</span><b>{robot.name}</b></div>)}<button onClick={onEvaluation} className={`map-exam-button ${evaluationUnlocked ? "ready" : ""}`}><Trophy size={15} /> {evaluationUnlocked ? "EVALUASI AKHIR" : "EVALUASI TERKUNCI"}</button></div>
      <div className="map-orbit-label"><span>◉</span> SEKTOR ENERGI BUMI <i>·</i> {settings.difficulty.toUpperCase()}</div>
    </section>
    <div className="map-below"><div className="map-tip"><span className="tip-icon">💡</span><div><b>Petunjuk EVO</b><p>Selesaikan misi di tiap zona dan kumpulkan minimal {settings.unlockStars} bintang untuk membuka zona berikutnya.</p></div><button onClick={onTalk} className="icon-button" aria-label="Dengarkan petunjuk"><Volume2 size={16} /></button></div><div className="map-achievement-preview"><span>🏆</span><div><b>{player.badges.length} lencana diperoleh</b><small>{player.badges.slice(-2).join(" · ") || "Selesaikan misi pertamamu untuk mendapat lencana."}</small></div></div></div>
  </div>;
}

function ZoneMissionModal({ zone, displayName, player, zoneStars, onClose, onStart }: { zone: (typeof zones)[number]; displayName: string; player: PlayerProgress; zoneStars: number; onClose: () => void; onStart: (mission: number) => void }) {
  const totalProgress = Math.min(100, Math.round((zoneStars / 25) * 100));
  return <div className="modal-backdrop zone-modal-backdrop"><section className="zone-mission-modal"><div className="zone-modal-cover" style={{ "--zone-color": zone.color } as CSSProperties}><button className="modal-close" onClick={onClose} aria-label="Tutup"><X size={18} /></button><div className="zone-modal-icon">{zone.icon}</div><div><span className="eyebrow">ZONA {String(zone.id).padStart(2, "0")} · ROBOT PENDUKUNG {zone.guide}</span><h2>{displayName}</h2><p>{zone.title} · {zone.terrain}</p></div><div className="zone-modal-progress"><b>{zoneStars}<small>/25</small></b><span>⭐ BINTANG ZONA</span></div></div><div className="zone-modal-body"><div className="zone-mission-heading"><div><span className="eyebrow">PILIH MISI</span><h3>Lima tantangan di zona ini</h3></div><div className="zone-mini-progress"><span style={{ width: `${totalProgress}%` }} /></div></div><div className="mission-list">{Array.from({ length: 5 }, (_, index) => { const missionNo = index + 1; const record = player.missions[`${zone.id}-${missionNo}`]; return <article key={missionNo} className={`mission-row ${record ? "mission-done" : ""}`}><div className="mission-index">{record ? <Check size={16} /> : String(missionNo).padStart(2, "0")}</div><div className="mission-copy"><b>{["Aktifkan stasiun", "Jejak kristal energi", "Tantangan penjelajah", "Koneksi pembangkit", "Misi penyelamatan"][index]}</b><small>5 checkpoint · 10 pertanyaan · pembahasan langsung</small></div><div className="mission-earned-stars">{Array.from({ length: 5 }, (_, starIndex) => <span key={starIndex} className={starIndex < (record?.stars ?? 0) ? "earned" : ""}>★</span>)}</div><button className="mission-play-button" onClick={() => onStart(missionNo)}>{record ? <RotateCcw size={15} /> : <Play size={15} fill="currentColor" />}<span>{record ? "Ulangi" : "Main"}</span></button></article>; })}</div><div className="zone-modal-tip"><span>🤖</span><p><b>Pesan {zone.guide}:</b> Jawab 2 soal dengan benar untuk mendapat 1 bintang. Setiap misi menawarkan hingga 5 bintang.</p></div></div></section></div>;
}

function MissionOverlay({ session, onAnswer, onNext, onFinish, onClose }: { session: MissionSession; onAnswer: (answer: string) => void; onNext: () => void; onFinish: () => void; onClose: () => void }) {
  const question = session.questions[session.index];
  const options = useMemo(() => shuffle(question.options), [question.id]);
  const stars = Math.min(5, Math.floor(session.correct / 2));
  if (session.result) return <div className="modal-backdrop mission-backdrop"><section className="mission-result-modal"><button className="modal-close" onClick={onClose} aria-label="Tutup"><X size={18} /></button><div className="mission-result-crystal"><span>💎</span><i>✦</i><b>✧</b></div><span className="eyebrow">CHECKPOINT SELESAI · ZONA {session.zoneId}</span><h2>{stars >= 4 ? "Misi sukses!" : "Misi tersimpan!"}</h2><p>Kamu menjawab <b>{session.correct} dari 10</b> soal dengan benar. Pelajari pembahasan, lalu coba lagi untuk mengumpulkan lebih banyak bintang.</p><div className="mission-result-stars">{Array.from({ length: 5 }, (_, index) => <span key={index} className={index < stars ? "earned" : ""}>★</span>)}</div><strong className="earned-star-count">{stars} BINTANG DARI 5</strong><div className="mission-result-stats"><span><Zap size={17} /> +{session.correct * 10 + stars * 16} EP</span><span><CheckCircle2 size={17} /> {session.correct}/10 benar</span></div><button className="primary-button" onClick={onFinish}><Sparkles size={16} /> Simpan hasil misi <ArrowRight size={16} /></button></section></div>;
  return <div className="modal-backdrop mission-backdrop"><section className="mission-play-modal"><div className="mission-play-head"><div className="mission-evo-avatar"><Image src="/images/evo-guide.webp" alt="EVO" width={50} height={60} /></div><div><span className="eyebrow">ZONA {session.zoneId} · MISI {session.mission}</span><h2>Checkpoint {Math.ceil((session.index + 1) / 2)} <small>— Tantangan energi</small></h2></div><button className="modal-close" onClick={onClose} aria-label="Tutup misi"><X size={18} /></button></div><div className="mission-mini-meta"><span><span className="mission-question-bullet">{session.index + 1}</span> Pertanyaan {session.index + 1} / 10</span><span>⭐ {stars} bintang sementara</span></div><div className="question-progress"><span style={{ width: `${((session.index + 1) / 10) * 100}%` }} /></div><div className="mission-question-content"><span className="topic-chip">{question.topic} · {question.difficulty}</span><h3>{question.prompt}</h3><div className="mission-answer-grid">{options.map((option, index) => <button key={option} className={`answer-option ${session.feedback && option === question.answer ? "is-correct" : ""} ${session.feedback && session.selected === option && option !== question.answer ? "is-wrong" : ""}`} onClick={() => onAnswer(option)} disabled={Boolean(session.feedback)}><span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}{session.feedback && option === question.answer && <Check size={16} />}</button>)}</div>{session.feedback && <div className={`answer-feedback ${session.selected === question.answer ? "good" : "try-again"}`}><span className="feedback-icon">{session.selected === question.answer ? "✦" : "💡"}</span><div><strong>{session.selected === question.answer ? "Energi pengetahuan bertambah!" : "Yuk pahami konsepnya."}</strong><p>{session.feedback}</p></div></div>}</div><div className="mission-play-footer"><span><Zap size={15} /> {session.correct} jawaban tepat</span>{session.feedback && <button className="primary-button compact" onClick={onNext}>{session.index === 9 ? "Lihat hasil" : "Lanjutkan"}<ArrowRight size={15} /></button>}</div></section></div>;
}

function MaterialsView({ selectedLesson, onSelect, onPractice }: { selectedLesson: string; onSelect: (id: string) => void; onPractice: () => void }) {
  const lesson = lessons.find((item) => item.id === selectedLesson) ?? lessons[0];
  return <section className="learning-view"><div className="content-heading"><div><span className="eyebrow">PUSAT BELAJAR IPAS · FASE C</span><h1>Materi <em>Energi</em></h1><p>Amati, pahami, dan hubungkan energi dengan kehidupan di sekitarmu.</p></div><span className="curriculum-tag"><BookOpen size={16} /> Kurikulum Merdeka · Fase C</span></div><div className="learning-layout"><aside className="lesson-sidebar glass-panel"><span className="eyebrow">JALUR PEMBELAJARAN</span>{lessons.map((item, index) => <button key={item.id} className={`lesson-nav-item ${item.id === selectedLesson ? "active" : ""}`} onClick={() => onSelect(item.id)}><span className="lesson-nav-icon" style={{ "--lesson-color": item.color } as CSSProperties}>{item.icon}</span><span><small>TOPIK {String(index + 1).padStart(2, "0")}</small><b>{item.title}</b></span><ChevronRight size={15} /></button>)}<div className="lesson-evo-tip"><EnergyScene variant="crystal" /><b>Catatan EVO</b><p>Ilmu energi paling mudah dipahami lewat pengamatan dan percobaan.</p></div></aside><article className="lesson-article glass-panel"><div className="lesson-article-top" style={{ "--lesson-color": lesson.color } as CSSProperties}><div><span className="eyebrow">{lesson.eyebrow} · IPAS FASE C</span><h2>{lesson.title}</h2><p>{lesson.intro}</p></div><div className="lesson-hero-icon">{lesson.icon}</div><div className="lesson-orbit" /></div><div className="lesson-body"><div className="lesson-section-grid">{lesson.sections.map((section, index) => <section className="lesson-section" key={section.heading}><span className="lesson-section-number">0{index + 1}</span><div><h3>{section.heading}</h3><p>{section.body}</p></div></section>)}</div><div className="lesson-examples"><div className="panel-heading"><div><span className="eyebrow">ENERGI DI SEKITAR KITA</span><h3>Contoh dalam kehidupan sehari-hari</h3></div><span className="example-spark">✦</span></div><div className="example-list">{lesson.examples.map((example, index) => <div key={example}><span>{["🏡", "🔋", "🌍"][index]}</span><p>{example}</p></div>)}</div></div><div className="lesson-reflection"><span>🤔</span><div><b>Yuk berpikir seperti ilmuwan!</b><p>{lesson.reflection}</p></div></div><div className="lesson-summary"><span>✦ RANGKUMAN</span><p>{lesson.summary}</p></div><div className="lesson-activity-row"><div><span className="eyebrow">SESUDAH MEMBACA</span><b>Siap menguji pemahamanmu?</b><small>Coba Energy Quiz. Jawaban salah tetap mendapat pembahasan.</small></div><button className="primary-button compact" onClick={onPractice}><Gamepad2 size={16} /> Latihan sekarang <ArrowRight size={14} /></button></div><div className="curriculum-disclaimer"><ShieldCheck size={15} /> Materi dirancang selaras dengan fokus pembelajaran IPAS Fase C. Guru dapat menyesuaikan dengan ATP dan tujuan pembelajaran sekolah.</div></div></article></div></section>;
}

function LaboratoryView() {
  const simulations = [
    { id: "solar", name: "PLTS Surya", icon: "☀️", detail: "Atur arah panel dan amati listrik yang dihasilkan." },
    { id: "wind", name: "Kincir Angin", icon: "🌬️", detail: "Ubah kecepatan angin, gerakkan turbin, hasilkan energi." },
    { id: "water", name: "PLTA Air", icon: "💧", detail: "Atur debit air dan putar turbin pembangkit." },
    { id: "transform", name: "Rantai Energi", icon: "🔌", detail: "Hubungkan sumber energi dengan perangkat yang sesuai." },
    { id: "city", name: "Manajer Kota", icon: "🏙️", detail: "Pilih bauran energi dan jaga kota tetap berdaya." },
  ];
  const [simId, setSimId] = useState("solar");
  const [panelAngle, setPanelAngle] = useState(35);
  const [windSpeed, setWindSpeed] = useState(55);
  const [waterFlow, setWaterFlow] = useState(60);
  const [deviceSources, setDeviceSources] = useState<Record<string, string>>({});
  const [deviceChecked, setDeviceChecked] = useState<Record<string, boolean>>({});
  const [citySources, setCitySources] = useState<string[]>(["solar", "wind"]);
  const selectedSim = simulations.find((simulation) => simulation.id === simId) ?? simulations[0];
  const solarOutput = Math.max(0, Math.round(100 * Math.cos(((panelAngle - 35) * Math.PI) / 180)));
  const windOutput = Math.round(windSpeed * 1.2);
  const waterOutput = Math.round(waterFlow * 1.15);
  const cityMetrics = resourceOptions.filter((source) => citySources.includes(source.id)).reduce((sum, source) => ({ capacity: sum.capacity + source.capacity, cost: sum.cost + source.cost, impact: sum.impact + source.impact }), { capacity: 0, cost: 0, impact: 0 });
  const chooseCitySource = (id: string) => setCitySources((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const checkDevice = (name: string) => setDeviceChecked((current) => ({ ...current, [name]: true }));

  return <section className="lab-view"><div className="content-heading"><div><span className="eyebrow">VIRTUAL ENERGY LAB · COBA SENDIRI</span><h1>Laboratorium <em>Energi</em></h1><p>Atur variabel, amati hasilnya, lalu simpulkan perubahan energi.</p></div><div className="lab-live-tag"><span /> SIMULASI INTERAKTIF</div></div><div className="lab-workspace"><aside className="sim-selector glass-panel"><span className="eyebrow">PILIH SIMULASI</span>{simulations.map((simulation, index) => <button className={`sim-nav-item ${simId === simulation.id ? "active" : ""}`} key={simulation.id} onClick={() => setSimId(simulation.id)}><span className="sim-nav-icon">{simulation.icon}</span><span><small>SIMULASI 0{index + 1}</small><b>{simulation.name}</b></span><ChevronRight size={15} /></button>)}<div className="lab-evo-card"><div className="lab-evo-avatar"><Image src="/images/evo-guide.webp" alt="EVO" width={68} height={76} /></div><div><span>EVO · PEMANDU LAB</span><p>Ubah satu variabel dan amati bagaimana hasil energi ikut berubah.</p></div></div></aside><div className="simulation-panel glass-panel"><div className="sim-panel-heading"><div><span className="eyebrow">{selectedSim.name.toUpperCase()} · MODEL SAINS</span><h2>{selectedSim.detail}</h2></div><span className="simulation-number">0{simulations.findIndex((item) => item.id === simId) + 1}<small>/05</small></span></div>
      {simId === "solar" && <div className="simulation-content solar-simulation"><div className="sim-visual-stage solar-stage"><div className="sim-sun-orb">☀</div><div className="sun-beam beam-one" /><div className="sun-beam beam-two" /><div className="sim-city-silhouette"><span>🏙️</span><span>🏢</span><span>🏙️</span></div><div className="sim-panel-3d" style={{ transform: `rotateX(${panelAngle * 0.26}deg) rotateZ(${-panelAngle * 0.1}deg)` }}><div className="panel-grid-cells">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div><span>PV</span></div><div className={`sim-energy-line ${solarOutput > 40 ? "powered" : ""}`}>⚡</div><div className="sim-orbit-ring" /></div><div className="simulation-controls"><div className="control-heading"><div><span className="eyebrow">PANEL SURYA</span><b>Arah panel</b></div><span className="control-value">{panelAngle}°</span></div><input type="range" min="0" max="90" value={panelAngle} onChange={(event) => setPanelAngle(Number(event.target.value))} aria-label="Atur arah panel surya" /><div className="range-labels"><span>0° mendatar</span><span>90° tegak</span></div><div className="energy-meter"><div className="meter-title"><span>⚡ Energi listrik</span><b>{solarOutput} <small>unit</small></b></div><div className="meter-track"><span style={{ width: `${solarOutput}%` }} /></div><div className="meter-status"><span>{solarOutput >= 80 ? "☀️ Panel menghadap cahaya dengan baik!" : solarOutput >= 45 ? "Panel menangkap sebagian cahaya." : "Arahkan panel agar menangkap lebih banyak cahaya."}</span><i className={solarOutput >= 45 ? "on" : ""} /></div></div><div className="simulation-feedback"><Lightbulb size={18} /><p>Cahaya Matahari → <b>panel fotovoltaik</b> → energi listrik → kota menyala. Arah dan intensitas cahaya memengaruhi keluaran panel.</p></div></div></div>}
      {simId === "wind" && <div className="simulation-content wind-simulation"><div className="sim-visual-stage wind-stage"><div className="wind-cloud cloud-a">☁️</div><div className="wind-cloud cloud-b">☁️</div><div className="wind-turbine turbine-one" style={{ "--spin-speed": `${Math.max(0.4, 4.8 - windSpeed / 26)}s` } as CSSProperties}><div className="turbine-blades"><i /><i /><i /></div><span className="turbine-hub" /><div className="turbine-tower" /></div><div className="wind-turbine turbine-two" style={{ "--spin-speed": `${Math.max(0.4, 5.5 - windSpeed / 25)}s` } as CSSProperties}><div className="turbine-blades"><i /><i /><i /></div><span className="turbine-hub" /><div className="turbine-tower" /></div><div className="wind-stream stream-a">〰 〰 〰 〰</div><div className="wind-stream stream-b">〰 〰 〰</div><EnergyScene variant="crystal" className="wind-crystal" /><span className="wind-stage-label">TURBIN + GENERATOR</span></div><div className="simulation-controls"><div className="control-heading"><div><span className="eyebrow">KECEPATAN ANGIN</span><b>Atur hembusan</b></div><span className="control-value">{windSpeed}%</span></div><input type="range" min="0" max="100" value={windSpeed} onChange={(event) => setWindSpeed(Number(event.target.value))} aria-label="Atur kecepatan angin" /><div className="range-labels"><span>Tenang</span><span>Kencang</span></div><div className="energy-meter"><div className="meter-title"><span>⚡ Listrik dari generator</span><b>{windOutput} <small>unit</small></b></div><div className="meter-track"><span style={{ width: `${windOutput}%` }} /></div><div className="meter-status"><span>{windSpeed < 15 ? "Angin terlalu pelan untuk menghasilkan banyak energi." : "Semakin cepat angin, semakin cepat turbin berputar."}</span><i className={windOutput > 10 ? "on" : ""} /></div></div><div className="simulation-feedback"><Wind size={18} /><p>Energi gerak angin → <b>putaran turbin</b> → generator → energi listrik. Turbin memerlukan angin yang cukup.</p></div></div></div>}
      {simId === "water" && <div className="simulation-content water-simulation"><div className="sim-visual-stage water-stage"><div className="dam-sun">☀️</div><div className="dam-wall"><span>BENDUNGAN</span></div><div className="dam-water" style={{ height: `${28 + waterFlow * 0.53}%` }} /><div className="waterfall-lines"><i /><i /><i /><i /></div><div className="water-turbine"><div className="turbine-wheel" style={{ animationDuration: `${Math.max(0.45, 4.2 - waterFlow / 27)}s` }}><i /><i /><i /><i /><b /></div><span>GENERATOR</span></div><div className="river-glow" /></div><div className="simulation-controls"><div className="control-heading"><div><span className="eyebrow">ALIRAN AIR</span><b>Atur debit air</b></div><span className="control-value">{waterFlow}%</span></div><input type="range" min="0" max="100" value={waterFlow} onChange={(event) => setWaterFlow(Number(event.target.value))} aria-label="Atur debit air" /><div className="range-labels"><span>Aliran kecil</span><span>Aliran deras</span></div><div className="energy-meter"><div className="meter-title"><span>⚡ Daya generator</span><b>{waterOutput} <small>unit</small></b></div><div className="meter-track"><span style={{ width: `${waterOutput}%` }} /></div><div className="meter-status"><span>Air di ketinggian memiliki energi potensial gravitasi.</span><i className="on" /></div></div><div className="simulation-feedback"><Droplets size={18} /><p>Energi potensial air → <b>aliran air</b> → turbin berputar → generator menghasilkan listrik. Perhatikan juga dampak bendungan pada sungai.</p></div></div></div>}
      {simId === "transform" && <div className="device-simulation"><div className="device-sim-intro"><div className="transform-orb">🔁</div><div><b>Hubungkan sumber energi yang tepat</b><p>Pilih sumber untuk perangkat, cek hasilnya, lalu amati perubahan energinya.</p></div></div><div className="device-challenge-list">{applianceChallenges.map((appliance) => { const correct = deviceSources[appliance.name] === appliance.source; const checked = deviceChecked[appliance.name]; return <div className={`device-challenge-row ${checked && correct ? "device-right" : checked ? "device-wrong" : ""}`} key={appliance.name}><span className="device-icon">{appliance.icon}</span><div className="device-details"><b>{appliance.name}</b><small>{checked && correct ? appliance.changes : "Pilih sumber energi"}</small></div><select value={deviceSources[appliance.name] ?? ""} onChange={(event) => { setDeviceSources((current) => ({ ...current, [appliance.name]: event.target.value })); setDeviceChecked((current) => ({ ...current, [appliance.name]: false })); }} aria-label={`Pilih energi untuk ${appliance.name}`}><option value="">Sumber...</option>{["Listrik", "Cahaya Matahari", "Energi kimia", "Gerak"].map((source) => <option key={source}>{source}</option>)}</select><button className="outline-button tiny" onClick={() => checkDevice(appliance.name)} disabled={!deviceSources[appliance.name]}>{checked ? correct ? "✓ Cocok" : "Coba lagi" : "Cek"}</button></div>; })}</div><div className="simulation-feedback"><Zap size={18} /><p>Setiap alat mempunyai masukan energi dan perubahan energi yang khas. Beberapa alat menghasilkan lebih dari satu bentuk energi.</p></div></div>}
      {simId === "city" && <div className="city-manager"><div className="city-live-preview"><div className="city-sky">✦　☁️　✦</div><div className={`city-skyline ${cityMetrics.capacity >= 75 ? "lit" : ""}`}><span>🏙️</span><span>🏢</span><span>🏙️</span><span>🏬</span><span>🏙️</span></div><div className="city-status"><span className={cityMetrics.capacity >= 75 ? "city-powered" : ""}>● {cityMetrics.capacity >= 75 ? "KOTA MENYALA" : "DAYA BELUM CUKUP"}</span><b>{cityMetrics.capacity} <small>/ 100 daya</small></b></div></div><div className="city-source-selector"><div className="panel-heading"><div><span className="eyebrow">BAURAN SUMBER ENERGI</span><h3>Pilih pembangkit kota</h3></div><span className="topic-chip">{citySources.length} dipilih</span></div><div className="city-sources">{resourceOptions.map((source) => <button key={source.id} className={`city-source-card ${citySources.includes(source.id) ? "selected" : ""}`} onClick={() => chooseCitySource(source.id)}><span>{source.icon}</span><b>{source.title}</b><small>{source.capacity} daya · {source.clean ? "emisi rendah saat operasi" : "dampak lebih tinggi"}</small><i>{citySources.includes(source.id) ? "✓ DIPILIH" : "+ TAMBAHKAN"}</i></button>)}</div><div className="city-metrics"><div><span>⚡ Ketersediaan</span><b>{Math.min(100, cityMetrics.capacity)}%</b><i><em style={{ width: `${Math.min(100, cityMetrics.capacity)}%` }} /></i></div><div><span>🪙 Biaya operasi</span><b>{cityMetrics.cost} unit</b><i><em className="cost-bar" style={{ width: `${Math.min(100, cityMetrics.cost * 1.3)}%` }} /></i></div><div><span>🌍 Dampak lingkungan</span><b>{cityMetrics.impact} / 100</b><i><em className="impact-bar" style={{ width: `${Math.min(100, cityMetrics.impact)}%` }} /></i></div></div><div className={`city-feedback ${cityMetrics.capacity >= 75 && cityMetrics.impact < 35 ? "city-success" : ""}`}>{cityMetrics.capacity >= 75 && cityMetrics.impact < 35 ? "🌱 Kota mendapat listrik cukup dengan dampak yang lebih terjaga. Bauran energi bersihmu hebat!" : cityMetrics.capacity < 75 ? "💡 Tambahkan sumber energi agar pasokan listrik kota mencukupi." : "⚖️ Kota menyala. Bandingkan biaya, dampak, dan ketersediaan energinya."}</div></div></div>}
      <div className="sim-footnote"><Activity size={14} /> Model sederhana untuk belajar. Hasil simulasi bukan data keluaran pembangkit nyata.</div>
    </div></div></section>;
}

function ChallengesView({ activeGame, questionPool, onSelect, onExit, onComplete, onAnswerSound }: { activeGame: GameId | null; questionPool: Question[]; onSelect: (id: GameId) => void; onExit: () => void; onComplete: (points: number, label: string) => void; onAnswerSound: (correct: boolean) => void }) {
  if (activeGame) return <GameArena gameId={activeGame} questionPool={questionPool} onExit={onExit} onComplete={onComplete} onAnswerSound={onAnswerSound} />;
  return <section className="challenges-view"><div className="content-heading"><div><span className="eyebrow">ARENA MISI · BELAJAR SAMBIL BERMAIN</span><h1>Pilih <em>Tantanganmu</em></h1><p>Setiap permainan melatih cara berpikir yang berbeda. Coba semuanya!</p></div><div className="challenge-count"><Gamepad2 size={20} /><b>08</b><small>permainan</small></div></div><div className="game-intro-banner"><div className="game-intro-robot"><Image src="/images/evo-guide.webp" alt="EVO siap mengajak bermain" width={116} height={138} /></div><div><span className="eyebrow">PESAN EVO</span><h2>Siap mengisi kristal energimu?</h2><p>Jawaban salah bukan masalah. Kamu akan mendapat petunjuk dan pembahasan setelah mencoba.</p></div><div className="game-intro-points"><span>⚡</span><b>+10—150</b><small>Energy Points</small></div></div><div className="game-card-grid">{gameCatalog.map((game, index) => <button key={game.id} className="game-card" onClick={() => onSelect(game.id as GameId)} style={{ "--game-color": game.color } as CSSProperties}><div className="game-card-top"><span className="game-card-icon">{game.icon}</span><span className="game-card-index">GAME 0{index + 1}</span></div><span className="game-card-badge">{game.badge}</span><h3>{game.title}</h3><p>{game.text}</p><span className="game-card-play">Mainkan <ArrowRight size={15} /></span><span className="game-card-orb" /></button>)}</div><div className="challenge-footnote"><ShieldCheck size={15} /> Tantangan dapat dimainkan kapan saja dan tidak mengunci progres zona.</div></section>;
}

function EncyclopediaView({ query, setQuery }: { query: string; setQuery: (query: string) => void }) {
  const filtered = glossary.filter((item) => `${item.term} ${item.definition}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="encyclopedia-view"><div className="content-heading"><div><span className="eyebrow">KAMUS PENJELAJAH</span><h1>Ensiklopedia <em>Energi</em></h1><p>Temukan istilah penting dan penjelasan yang mudah dipahami.</p></div><span className="encyclopedia-count">📚 {glossary.length} istilah</span></div><label className="encyclopedia-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari istilah, misalnya energi kinetik..." /><span>⌕</span></label><div className="glossary-grid">{filtered.map((item, index) => <article className="glossary-card" key={item.term}><span className="glossary-number">{String(index + 1).padStart(2, "0")}</span><span className="glossary-orb">{["⚡", "🔋", "💎", "🌿"][index % 4]}</span><h3>{item.term}</h3><p>{item.definition}</p><div className="glossary-card-line" /></article>)}</div>{filtered.length === 0 && <div className="empty-state"><span>🔎</span><b>Belum ditemukan</b><p>Coba kata kunci lain ya.</p></div>}<div className="case-study-panel glass-panel"><div className="panel-heading"><div><span className="eyebrow">CONTOH ANALISIS</span><h2>Energi di kehidupan sehari-hari</h2></div><span>🧠</span></div><div className="case-study-cards">{caseStudies.slice(0, 3).map((study, index) => <details key={study.scenario}><summary><span>0{index + 1}</span><b>{study.scenario}</b><ChevronDown size={15} /></summary><div><p>{study.question}</p><b>Jawaban: {study.answer}</b><small>{study.explanation}</small></div></details>)}</div></div></section>;
}

function AchievementsView({ player, onEvaluation, evaluationUnlocked }: { player: PlayerProgress; onEvaluation: () => void; evaluationUnlocked: boolean }) {
  const completed = progressCount(player);
  const badges = badgeNames.map((name, index) => ({ name, description: badgeDescriptions[index], unlocked: player.badges.includes(name), icon: ["⚡", "☀️", "🌬️", "💧", "🔌", "🔁", "🌱", "🛡️", "🌿", "🏆"][index] }));
  const extraBadges = ["Energy Challenger"].map((name) => ({ name, description: "Menuntaskan salah satu tantangan di arena.", unlocked: player.badges.includes(name), icon: "🎮" }));
  return <section className="achievements-view"><div className="content-heading"><div><span className="eyebrow">GALERI PENGHARGAAN</span><h1>Pencapaian <em>Penjelajah</em></h1><p>Setiap lencana menandai pengetahuan dan aksi baik yang sudah kamu lakukan.</p></div><div className="badge-total"><Trophy size={19} /><b>{player.badges.length}</b><span>/ {badges.length + 1} lencana</span></div></div><div className="achievement-hero"><div className="achievement-trophy">🏆<i>✦</i><b>✧</b></div><div><span className="eyebrow">KOLEKSI MILIKMU</span><h2>{player.badges.length ? "Kerja hebat, " + player.name + "!" : "Lencana pertamamu menunggu"}</h2><p>Terus selesaikan misi, kumpulkan bintang, dan coba berbagai tantangan untuk membuka koleksi lengkap.</p></div><div className="achievement-stats"><span><Star size={18} fill="currentColor" /><b>{player.stars}</b><small>Bintang</small></span><span><Zap size={18} /><b>{player.points}</b><small>Energy Points</small></span><span><Flag size={18} /><b>{completed}</b><small>Misi</small></span></div></div><div className="badge-grid">{[...badges, ...extraBadges].map((badge) => <article key={badge.name} className={`badge-card ${badge.unlocked ? "earned" : "locked"}`}><div className="badge-art"><span>{badge.icon}</span>{badge.unlocked && <i>✦</i>}</div><div><b>{badge.name}</b><small>{badge.description}</small></div>{badge.unlocked ? <span className="badge-check"><Check size={13} /></span> : <LockKeyhole className="badge-lock" size={15} />}</article>)}</div><div className="achievement-bottom"><div><span className="eyebrow">SELURUH MISI SELESAI?</span><b>Uji pengetahuanmu di evaluasi akhir.</b></div><button className="primary-button compact" onClick={onEvaluation} disabled={!evaluationUnlocked}><Trophy size={15} /> {evaluationUnlocked ? "Buka rapor / evaluasi" : "Evaluasi akhir terkunci"}<ArrowRight size={14} /></button></div></section>;
}

function TeacherLogin({ password, setPassword, error, onSubmit }: { password: string; setPassword: (password: string) => void; error: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <section className="teacher-login-view"><div className="teacher-login-art"><div className="teacher-shield">🔐</div><span>EDUCATOR ACCESS</span><i>✦</i></div><form className="teacher-login-card glass-panel" onSubmit={onSubmit}><span className="eyebrow">AREA KHUSUS PENDIDIK</span><h1>Mode <em>Guru</em></h1><p>Masuk untuk melihat perkembangan pemain, mengelola bank soal, dan menyesuaikan pengaturan kelas.</p><label htmlFor="teacher-password">Kata sandi guru</label><input id="teacher-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Masukkan kata sandi" autoComplete="current-password" />{error && <span className="form-error">{error}</span>}<button className="primary-button" type="submit"><ShieldCheck size={17} /> Masuk ke dashboard <ArrowRight size={15} /></button><small className="teacher-private-note"><ShieldCheck size={13} /> Panel pengajar tidak ditampilkan pada halaman siswa.</small></form></section>;
}

function AboutView({ onGuide }: { onGuide: () => void }) {
  return <section className="about-view"><div className="about-hero glass-panel"><div className="about-hero-copy"><span className="eyebrow">MEDIA BELAJAR INTERAKTIF · IPAS KELAS 6</span><h1>ENERGY ROBOT<br /><em>ADVENTURE</em></h1><p>Misi Penjelajah Energi — petualangan futuristik untuk memahami sumber, bentuk, perubahan, dan pemanfaatan energi secara bijak.</p><div className="welcome-tagline">“Jelajahi Energi, Taklukkan Tantangan, Jadilah Energy Master!”</div><b className="creator-credit">Created by Wiyanto Abu Hanif</b><button className="outline-button" onClick={onGuide}><HelpCircle size={16} /> Buka panduan penggunaan</button></div><div className="about-robot"><Image src="/images/evo-guide.webp" alt="EVO, robot pemandu pembelajaran energi" width={300} height={360} /><span>🤖 EVO · Energy Virtual Operator</span></div></div><div className="about-feature-grid"><article><span>🔎</span><b>Inquiry Based Learning</b><p>Mengamati, memprediksi, dan menyimpulkan melalui simulasi.</p></article><article><span>🎮</span><b>Joyful Game Based Learning</b><p>Misi, tantangan, dan penghargaan membuat belajar lebih seru.</p></article><article><span>🌎</span><b>Belajar bermakna</b><p>Menghubungkan konsep energi dengan kehidupan sehari-hari.</p></article><article><span>🧩</span><b>Fase C · Kelas 6</b><p>Guru dapat menyesuaikan materi dengan ATP dan tujuan pembelajaran sekolah.</p></article></div><div className="about-disclaimer"><ShieldCheck size={17} /><p>Aplikasi ini merupakan media pembelajaran interaktif dan tidak mengklaim telah divalidasi secara resmi oleh Kemendikdasmen. Materi dapat disesuaikan oleh guru dengan kurikulum dan konteks sekolah.</p></div></section>;
}

function GuideModal({ onClose, onTalk }: { onClose: () => void; onTalk: () => void }) {
  return <div className="modal-backdrop"><section className="guide-modal"><button className="modal-close" onClick={onClose} aria-label="Tutup"><X size={18} /></button><div className="guide-modal-robot"><Image src="/images/evo-guide.webp" alt="EVO" width={100} height={118} /></div><span className="eyebrow">PANDUAN PENJELAJAH</span><h2>Cara bermain bersama EVO</h2><div className="guide-steps">{[{ icon: "🧑‍🚀", title: "Buat profil", text: "Masukkan nama. Progres disimpan otomatis di browser ini." }, { icon: "🗺️", title: "Jelajahi zona", text: "Selesaikan misi dan kumpulkan bintang untuk membuka zona baru." }, { icon: "📚", title: "Belajar dan bereksperimen", text: "Buka materi, atur simulasi, dan lihat perubahan energinya." }, { icon: "🏆", title: "Kumpulkan penghargaan", text: "Mainkan tantangan, dapatkan Energy Points, dan buka lencana." }].map((step, index) => <div key={step.title}><span>{step.icon}</span><div><b>{index + 1}. {step.title}</b><p>{step.text}</p></div></div>)}</div><div className="guide-modal-actions"><button className="outline-button" onClick={onTalk}><Volume2 size={15} /> Dengarkan EVO</button><button className="primary-button compact" onClick={onClose}>Ayo mulai <ArrowRight size={14} /></button></div></section></div>;
}

function QuickSettings({ settings, onSave, onClose }: { settings: AppSettings; onSave: (settings: AppSettings) => void; onClose: () => void }) {
  return <div className="modal-backdrop"><section className="quick-settings-modal"><div className="modal-title-row"><div><span className="eyebrow">PENGATURAN PENJELAJAH</span><h2>Suara & tampilan</h2></div><button className="icon-button" onClick={onClose} aria-label="Tutup"><X size={18} /></button></div><label className="quick-setting-row"><span><Volume2 size={18} /><span><b>Efek suara</b><small>Bunyi singkat saat menjawab.</small></span></span><input type="checkbox" checked={settings.sound} onChange={(event) => onSave({ ...settings, sound: event.target.checked })} /></label><label className="quick-setting-row"><span><Activity size={18} /><span><b>Musik latar lembut</b><small>Musik sintetis ringan; dapat dimatikan kapan saja.</small></span></span><input type="checkbox" checked={settings.music} onChange={(event) => onSave({ ...settings, music: event.target.checked })} /></label><label className="quick-setting-row"><span><Sparkles size={18} /><span><b>Kualitas grafis</b><small>Pilih sesuai kemampuan perangkat.</small></span></span><select value={settings.graphics} onChange={(event) => onSave({ ...settings, graphics: event.target.value as AppSettings["graphics"] })}><option>Hemat</option><option>Normal</option><option>Tinggi</option></select></label><p className="teacher-note">Mode Hemat mengurangi efek partikel dan gerak latar untuk perangkat dengan spesifikasi ringan.</p><button className="primary-button compact quick-close" onClick={onClose}>Selesai <Check size={15} /></button></section></div>;
}
