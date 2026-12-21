"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, FileText, Printer, ShieldCheck, Sparkles, Star, Zap } from "lucide-react";
import type { EvaluationAnswer, EvaluationReport, PlayerProgress } from "./app-types";
import type { Question } from "./energy-data";

type EvaluationProps = { player: PlayerProgress; minutes: number; questionPool: Question[]; unlocked: boolean; onSave: (report: EvaluationReport) => void };
const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);

export default function Evaluation({ player, minutes, questionPool, unlocked, onSave }: EvaluationProps) {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>(() => shuffle(questionPool).slice(0, 25));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const [report, setReport] = useState<EvaluationReport | null>(player.evaluation ?? null);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const current = questions[index];

  const finishExam = useCallback(() => {
    if (report) return;
    const detailedAnswers: EvaluationAnswer[] = questions.map((question) => ({ question, selected: answers[question.id] ?? null, correct: answers[question.id] === question.answer }));
    const correct = detailedAnswers.filter((answer) => answer.correct).length;
    const score = Math.round((correct / questions.length) * 100);
    const category = score >= 90 ? "Energy Master" : score >= 80 ? "Energy Expert" : score >= 70 ? "Energy Explorer" : "Keep Learning";
    const topicStats = new Map<string, { total: number; correct: number }>();
    detailedAnswers.forEach((answer) => {
      const stats = topicStats.get(answer.question.topic) ?? { total: 0, correct: 0 };
      stats.total += 1;
      if (answer.correct) stats.correct += 1;
      topicStats.set(answer.question.topic, stats);
    });
    const strengths = [...topicStats.entries()].filter(([, stats]) => stats.correct / stats.total >= 0.65).map(([topic]) => topic);
    const reviewTopics = [...topicStats.entries()].filter(([, stats]) => stats.correct / stats.total < 0.65).map(([topic]) => topic);
    const saved: EvaluationReport = { date: new Date().toISOString(), score, correct, wrong: questions.length - correct, total: questions.length, category, strengths, reviewTopics, answers: detailedAnswers };
    setReport(saved);
    setStarted(false);
    setConfirmFinish(false);
    onSave(saved);
  }, [answers, onSave, questions, report]);

  useEffect(() => {
    if (!started || report) return;
    if (timeLeft <= 0) { finishExam(); return; }
    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [timeLeft, started, report, finishExam]);

  const start = () => {
    setQuestions(shuffle(questionPool).slice(0, 25));
    setAnswers({});
    setIndex(0);
    setTimeLeft(minutes * 60);
    setReport(null);
    setStarted(true);
  };
  const timeLabel = `${String(Math.floor(timeLeft / 60)).padStart(2, "0")}:${String(timeLeft % 60).padStart(2, "0")}`;
  const formatDate = (date: string) => new Date(date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  if (!unlocked) return <div className="evaluation-lock glass-panel"><div className="lock-emblem">🔐</div><span className="eyebrow">MISI AKHIR</span><h1>Evaluasi <em>Energy Master</em></h1><p>Selesaikan misi zona dan kumpulkan minimal empat bintang di setiap zona untuk membuka evaluasi akhir.</p><div className="lock-requirements"><div><Star size={17} /> 10 zona petualangan</div><div><ShieldCheck size={17} /> Minimal bintang per zona sesuai syarat guru</div></div><span className="muted">Terus berlatih, {player.name}! EVO menunggumu.</span></div>;

  if (!started && !report) return <div className="evaluation-start glass-panel"><div className="evaluation-art"><span className="exam-orbit">✦</span><div className="exam-robot">🤖</div><span className="exam-crystal">💎</span></div><div className="evaluation-start-copy"><span className="eyebrow">TANTANGAN TERAKHIR • {player.name.toUpperCase()}</span><h1>Siap jadi <em>Energy Master?</em></h1><p>Uji pengetahuanmu dari semua zona. Soal pilihan ganda diacak dan setiap topik akan dianalisis setelah selesai.</p><div className="exam-meta"><span><FileText size={16} /> 25 soal pilihan ganda</span><span><Clock3 size={16} /> {minutes} menit</span><span><Zap size={16} /> Nilai otomatis</span></div><button className="primary-button" onClick={start}><Sparkles size={17} /> Mulai evaluasi akhir <ArrowRight size={16} /></button>{player.evaluation && <button className="text-button retry-evaluation" onClick={start}>Kerjakan evaluasi ulang</button>}</div></div>;

  if (started && current) return <section className="exam-panel glass-panel"><div className="exam-top"><button className="icon-button" onClick={() => setConfirmFinish(true)} aria-label="Kembali"><ArrowLeft size={17} /></button><div><span className="eyebrow">EVALUASI AKHIR</span><h2>Energy Master Assessment</h2></div><div className={`exam-clock ${timeLeft < 60 ? "urgent" : ""}`}><Clock3 size={16} /><b>{timeLabel}</b><small>tersisa</small></div></div><div className="exam-progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div><div className="exam-layout"><div className="exam-question-content"><div className="question-topline"><span className="question-count">PERTANYAAN <b>{String(index + 1).padStart(2, "0")}</b> / 25</span><span className="topic-chip">{current.topic}</span></div><h3>{current.prompt}</h3><div className="exam-options">{shuffleForQuestion(current.id, current.options).map((option, optionIndex) => <button key={option} className={`answer-option ${answers[current.id] === option ? "selected" : ""}`} onClick={() => setAnswers((values) => ({ ...values, [current.id]: option }))}><span className="answer-letter">{String.fromCharCode(65 + optionIndex)}</span>{option}{answers[current.id] === option && <Check size={16} />}</button>)}</div><div className="exam-nav-buttons"><button className="outline-button" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))}><ArrowLeft size={15} /> Sebelumnya</button>{index < questions.length - 1 ? <button className="primary-button compact" onClick={() => setIndex((value) => value + 1)}>Selanjutnya <ArrowRight size={15} /></button> : <button className="primary-button compact" onClick={() => setConfirmFinish(true)}><Check size={15} /> Selesaikan evaluasi</button>}</div></div><aside className="exam-navigator"><span className="eyebrow">NOMOR SOAL</span><div className="exam-number-grid">{questions.map((question, questionIndex) => <button key={question.id} className={`${index === questionIndex ? "current" : ""} ${answers[question.id] ? "answered" : ""}`} onClick={() => setIndex(questionIndex)}>{questionIndex + 1}</button>)}</div><div className="exam-legend"><span><i className="current" /> Aktif</span><span><i className="answered" /> Terjawab</span><span><i /> Belum</span></div><div className="exam-unanswered">{Object.keys(answers).length} dari 25 soal terjawab</div></aside></div>{confirmFinish && <div className="modal-backdrop"><div className="confirm-modal"><div className="modal-title-row"><div><span className="eyebrow">PERIKSA JAWABAN</span><h3>Yakin ingin mengakhiri?</h3></div><button className="icon-button" onClick={() => setConfirmFinish(false)}><span>×</span></button></div><p>{25 - Object.keys(answers).length} soal masih belum dijawab. Jawaban yang kosong dihitung salah.</p><div className="editor-actions"><button className="outline-button" onClick={() => setConfirmFinish(false)}>Lanjutkan</button><button className="primary-button compact" onClick={finishExam}>Akhiri evaluasi</button></div></div></div>}</section>;

  const finalReport = report ?? player.evaluation;
  if (!finalReport) return null;
  const levelClass = finalReport.score >= 90 ? "master" : finalReport.score >= 80 ? "expert" : finalReport.score >= 70 ? "explorer" : "learning";
  return <section className="report-view glass-panel"><div className="report-actions no-print"><span className="secure-tag"><ShieldCheck size={15} /> RAPOR DIGITAL</span><button className="outline-button tiny" onClick={() => window.print()}><Printer size={14} /> Cetak / simpan PDF</button><button className="outline-button tiny" onClick={start}>Evaluasi ulang</button></div><div className="report-document"><div className="report-brand"><span className="brand-bolt">ϟ</span><div><b>ENERGY ROBOT ADVENTURE</b><small>Misi Penjelajah Energi • IPAS Kelas 6</small></div><span className="report-stamp">RAPOR DIGITAL</span></div><div className="report-hero"><div><span className="eyebrow">HASIL EVALUASI AKHIR</span><h1>Rapor <em>Penjelajah Energi</em></h1><p>{player.name} · {formatDate(finalReport.date)}</p></div><div className={`report-grade ${levelClass}`}><span>{finalReport.score >= 90 ? "🏆" : finalReport.score >= 80 ? "🌟" : finalReport.score >= 70 ? "🚀" : "📘"}</span><b>{finalReport.score}</b><small>{finalReport.category}</small></div></div><div className="report-metrics"><div><b>{finalReport.correct}</b><span>Jawaban benar</span></div><div><b>{finalReport.wrong}</b><span>Jawaban salah / kosong</span></div><div><b>{finalReport.score}%</b><span>Ketuntasan</span></div><div><b>⭐ {player.stars}</b><span>Total bintang</span></div><div><b>⚡ {player.points}</b><span>Energy Points</span></div></div><div className="report-topic-grid"><div className="report-topic-card success"><span>✔</span><div><b>Materi dikuasai</b>{finalReport.strengths.length ? <p>{finalReport.strengths.join(" • ")}</p> : <p>Terus berlatih untuk memperkuat pemahamanmu.</p>}</div></div><div className="report-topic-card review"><span>↻</span><div><b>Materi yang perlu dipelajari lagi</b>{finalReport.reviewTopics.length ? <p>{finalReport.reviewTopics.join(" • ")}</p> : <p>Hebat! Tidak ada topik yang tertinggal pada percobaan ini.</p>}</div></div></div><div className="report-review"><div className="panel-heading"><div><span className="eyebrow">UMPAN BALIK</span><h2>Pembahasan jawaban</h2></div><span className="topic-chip">{finalReport.total} soal</span></div>{finalReport.answers.map((answer, reviewIndex) => <details key={answer.question.id} className={`review-item ${answer.correct ? "correct" : "incorrect"}`}><summary><span>{answer.correct ? "✓" : "✕"}</span><b>{reviewIndex + 1}. {answer.question.prompt}</b><small>{answer.correct ? "Benar" : "Pelajari"}</small></summary><div><p>Jawabanmu: <b>{answer.selected ?? "Belum dijawab"}</b></p><p>Kunci: <b>{answer.question.answer}</b></p><p>{answer.question.explanation}</p></div></details>)}</div><div className="report-signoff"><span>“Jelajahi Energi, Taklukkan Tantangan, Jadilah Energy Master!”</span><small>Guru dapat menyesuaikan materi dengan ATP dan tujuan pembelajaran sekolah.</small></div></div></section>;
}

const optionCache = new Map<string, string[]>();
function shuffleForQuestion(id: string, options: string[]) {
  const cacheKey = `${id}:${options.join("|")}`;
  if (!optionCache.has(cacheKey)) optionCache.set(cacheKey, shuffle(options));
  return optionCache.get(cacheKey) ?? options;
}
