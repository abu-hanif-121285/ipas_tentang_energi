"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Clock3, Gamepad2, Heart, RotateCcw, Sparkles, Star, X, Zap } from "lucide-react";
import { gameCatalog, matchingPairs, trueFalseQuestions, type Question } from "./energy-data";

export type GameId = "quiz" | "matching" | "puzzle" | "hunt" | "sorting" | "truefalse" | "detective" | "boss";

type GameArenaProps = {
  gameId: GameId;
  questionPool: Question[];
  onExit: () => void;
  onComplete: (points: number, label: string) => void;
  onAnswerSound: (correct: boolean) => void;
};

const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
const pickQuestions = (pool: Question[], count: number) => shuffle(pool).slice(0, count);

export default function GameArena({ gameId, questionPool, onExit, onComplete, onAnswerSound }: GameArenaProps) {
  const game = gameCatalog.find((item) => item.id === gameId);
  if (gameId === "quiz") return <QuizGame title={game?.title ?? "Energy Quiz"} questionPool={questionPool} onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
  if (gameId === "boss") return <QuizGame title={game?.title ?? "Boss Battle"} questionPool={questionPool} onAnswerSound={onAnswerSound} boss onExit={onExit} onComplete={onComplete} />;
  if (gameId === "truefalse") return <TrueFalseGame onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
  if (gameId === "sorting") return <SortingGame onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
  if (gameId === "matching") return <MatchingGame onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
  if (gameId === "puzzle") return <PuzzleGame onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
  if (gameId === "hunt") return <HuntGame questionPool={questionPool} onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
  return <DetectiveGame onAnswerSound={onAnswerSound} onExit={onExit} onComplete={onComplete} />;
}

function GameShell({ title, subtitle, icon, onExit, children }: { title: string; subtitle: string; icon: ReactNode; onExit: () => void; children: ReactNode }) {
  return (
    <section className="game-stage glass-panel">
      <div className="game-stage-head">
        <button className="icon-button back-icon" onClick={onExit} aria-label="Kembali ke tantangan"><ArrowLeft size={18} /></button>
        <div className="game-stage-icon">{icon}</div>
        <div className="game-stage-title"><span className="eyebrow">ARENA TANTANGAN</span><h2>{title}</h2><p>{subtitle}</p></div>
        <span className="live-pill"><i /> MISI AKTIF</span>
      </div>
      {children}
    </section>
  );
}

function GameComplete({ title, score, total, points, onComplete, note }: { title: string; score: number; total: number; points: number; onComplete: () => void; note: string }) {
  const percentage = total ? Math.round((score / total) * 100) : 0;
  return (
    <div className="game-result-card">
      <div className="result-orbit"><span>🏆</span><i>✦</i><b>✧</b></div>
      <span className="eyebrow">HASIL TANTANGAN</span>
      <h3>{title} selesai!</h3>
      <p>{note}</p>
      <div className="result-score-row"><div><strong>{score}<small>/{total}</small></strong><span>Jawaban tepat</span></div><div><strong>{percentage}%</strong><span>Akurasi</span></div><div><strong>+{points}</strong><span>Energy Points</span></div></div>
      <button className="primary-button" onClick={onComplete}><Sparkles size={17} /> Klaim Energy Points <ChevronRight size={16} /></button>
    </div>
  );
}

function QuizGame({ title, boss = false, questionPool, onAnswerSound, onExit, onComplete }: { title: string; boss?: boolean; questionPool: Question[]; onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const total = boss ? 5 : 10;
  const questions = useMemo(() => pickQuestions(questionPool, total), [questionPool, total]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [done, setDone] = useState(false);
  const question = questions[index];
  const options = useMemo(() => shuffle(question.options), [question.id]);

  useEffect(() => {
    if (revealed || done) return;
    if (timeLeft <= 0) {
      onAnswerSound(false);
      setRevealed(true);
      setWasCorrect(false);
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((time) => time - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [timeLeft, revealed, done]);

  const answer = (choice: string) => {
    if (revealed) return;
    const correct = choice === question.answer;
    onAnswerSound(correct);
    setSelected(choice);
    setWasCorrect(correct);
    setRevealed(true);
    if (correct) setScore((value) => value + 1);
  };
  const advance = () => {
    if (index >= total - 1 || (boss && wasCorrect && score >= total - 1)) setDone(true);
    else {
      setIndex((value) => value + 1);
      setSelected(null);
      setRevealed(false);
      setWasCorrect(false);
      setTimeLeft(15);
    }
  };
  const reset = () => { setIndex(0); setScore(0); setSelected(null); setRevealed(false); setWasCorrect(false); setTimeLeft(15); setDone(false); };

  return (
    <GameShell title={title} subtitle={boss ? "Jawab tepat untuk mengurangi energi penjaga!" : "Pilih jawaban terbaik sebelum 15 detik berlalu."} icon={boss ? <span>🛡️</span> : <Zap size={25} />} onExit={onExit}>
      {done ? <GameComplete title={title} score={score} total={total} points={score * 18 + (boss && score === total ? 40 : 0)} note={boss && score === total ? "Penjaga energi berhasil kamu taklukkan!" : "Setiap percobaan adalah langkah menjadi Energy Master."} onComplete={() => onComplete(score * 18 + (boss && score === total ? 40 : 0), title)} /> : (
        <div className="question-play-area">
          <div className="question-topline"><span className="question-count">PERTANYAAN <b>{String(index + 1).padStart(2, "0")}</b> / {total}</span><div className="question-timer"><Clock3 size={15} /><span>{String(timeLeft).padStart(2, "0")} dtk</span></div></div>
          {boss && <div className="boss-health"><span>ENERGI PENJAGA</span><div className="boss-health-track">{Array.from({ length: total }, (_, slot) => <i key={slot} className={slot < total - score ? "" : "depleted"} />)}</div><strong>{Math.max(0, total - score)} HP</strong></div>}
          <div className="question-progress"><span style={{ width: `${((index + 1) / total) * 100}%` }} /></div>
          <div className="question-prompt"><span className="topic-chip">{question.topic}</span><h3>{question.prompt}</h3></div>
          <div className="answer-grid">{options.map((option, optionIndex) => {
            const correctOption = revealed && option === question.answer;
            const wrongSelected = revealed && selected === option && !wasCorrect;
            return <button key={`${question.id}-${option}`} className={`answer-option ${correctOption ? "is-correct" : ""} ${wrongSelected ? "is-wrong" : ""}`} onClick={() => answer(option)} disabled={revealed}>
              <span className="answer-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>{correctOption && <Check size={17} />}{wrongSelected && <X size={17} />}
            </button>;
          })}</div>
          {revealed && <div className={`answer-feedback ${wasCorrect ? "good" : "try-again"}`}><span className="feedback-icon">{wasCorrect ? "✦" : "💡"}</span><div><strong>{wasCorrect ? "Tepat sekali!" : timeLeft === 0 && !selected ? "Waktu habis!" : "Belum tepat, yuk belajar lagi."}</strong><p>{question.explanation} {!wasCorrect && <b>Jawaban: {question.answer}.</b>}</p></div></div>}
          <div className="question-footer"><span className="score-live"><Zap size={15} /> {score} jawaban benar</span>{revealed && <button className="primary-button compact" onClick={advance}>{index >= total - 1 || (boss && wasCorrect && score >= total - 1) ? "Lihat hasil" : "Lanjut"}<ArrowRight size={15} /></button>}</div>
        </div>
      )}
    </GameShell>
  );
}

function shuffleOptions(question: Question) {
  return shuffle(question.options);
}

function TrueFalseGame({ onAnswerSound, onExit, onComplete }: { onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const statements = useMemo(() => shuffle(trueFalseQuestions).slice(0, 10), []);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const current = statements[index];
  const check = (value: boolean) => { if (choice !== null) return; const isCorrect = value === current.answer; setChoice(value); onAnswerSound(isCorrect); if (isCorrect) setScore((valueNow) => valueNow + 1); };
  const next = () => { if (index === statements.length - 1) setDone(true); else { setIndex((value) => value + 1); setChoice(null); } };
  return <GameShell title="True or False" subtitle="Tentukan apakah pernyataan EVO benar atau salah." icon={<span>✓?</span>} onExit={onExit}>
    {done ? <GameComplete title="True or False" score={score} total={statements.length} points={score * 15} note="Kamu sudah menguji fakta energi dengan cermat." onComplete={() => onComplete(score * 15, "True or False")} /> : <div className="question-play-area compact-question">
      <div className="question-topline"><span className="question-count">PERNYATAAN <b>{index + 1}</b> / {statements.length}</span><span className="score-live"><Zap size={15} /> {score} benar</span></div>
      <div className="question-progress"><span style={{ width: `${((index + 1) / statements.length) * 100}%` }} /></div>
      <div className="truefalse-card"><span className="eyebrow">FAKTA ENERGI</span><h3>“{current.statement}”</h3><span className="truefalse-robot">🤖</span></div>
      <div className="truefalse-actions"><button onClick={() => check(true)} className={`answer-option ${choice !== null && current.answer ? "is-correct" : choice === true ? "is-wrong" : ""}`} disabled={choice !== null}><span>✓</span> BENAR</button><button onClick={() => check(false)} className={`answer-option ${choice !== null && !current.answer ? "is-correct" : choice === false ? "is-wrong" : ""}`} disabled={choice !== null}><span>✕</span> SALAH</button></div>
      {choice !== null && <div className={`answer-feedback ${choice === current.answer ? "good" : "try-again"}`}><span className="feedback-icon">{choice === current.answer ? "✦" : "💡"}</span><div><strong>{choice === current.answer ? "Jawabanmu tepat!" : "Yuk pahami faktanya."}</strong><p>{current.explanation}</p></div></div>}
      {choice !== null && <div className="question-footer"><span className="score-live">Energi pengetahuan bertambah!</span><button className="primary-button compact" onClick={next}>{index === statements.length - 1 ? "Lihat hasil" : "Berikutnya"}<ArrowRight size={15} /></button></div>}
    </div>}
  </GameShell>;
}

const sortingItems = [
  { name: "Matahari", icon: "☀️", renewable: true }, { name: "Angin", icon: "🌬️", renewable: true }, { name: "Air mengalir", icon: "💧", renewable: true }, { name: "Panas bumi", icon: "🌋", renewable: true }, { name: "Biomassa", icon: "🌿", renewable: true }, { name: "Batu bara", icon: "🪨", renewable: false }, { name: "Minyak bumi", icon: "🛢️", renewable: false }, { name: "Gas alam", icon: "🔥", renewable: false },
];

function SortingGame({ onAnswerSound, onExit, onComplete }: { onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const items = useMemo(() => shuffle(sortingItems), []);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [done, setDone] = useState(false);
  const item = items[index];
  const classify = (renewable: boolean) => {
    if (feedback !== null) return;
    const isCorrect = renewable === item.renewable;
    onAnswerSound(isCorrect);
    setCorrect(isCorrect);
    setFeedback(isCorrect ? "Tepat! Kamu sudah mengelompokkan sumber energi dengan baik." : `Belum tepat. ${item.name} termasuk energi ${item.renewable ? "terbarukan" : "tidak terbarukan"}.`);
    if (isCorrect) setScore((value) => value + 1);
  };
  const next = () => { if (index === items.length - 1) setDone(true); else { setIndex((value) => value + 1); setFeedback(null); setCorrect(false); } };
  return <GameShell title="Energy Sorting" subtitle="Pilih kelompok yang sesuai untuk setiap sumber energi." icon={<span>🌱</span>} onExit={onExit}>
    {done ? <GameComplete title="Energy Sorting" score={score} total={items.length} points={score * 12} note="Kelompokkan energi berdasarkan kemampuannya untuk pulih kembali." onComplete={() => onComplete(score * 12, "Energy Sorting")} /> : <div className="question-play-area sorting-area">
      <div className="question-topline"><span className="question-count">SUMBER <b>{index + 1}</b> / {items.length}</span><span className="score-live"><Zap size={15} /> {score} benar</span></div><div className="question-progress"><span style={{ width: `${((index + 1) / items.length) * 100}%` }} /></div>
      <div className="sorting-source"><span className="source-spark">{item.icon}</span><div><span className="eyebrow">SUMBER ENERGI</span><h3>{item.name}</h3></div></div>
      <div className="sort-columns"><button onClick={() => classify(true)} disabled={feedback !== null} className={`sort-target renewable ${feedback && item.renewable ? "target-correct" : ""}`}><span>🌿</span><b>TERBARUKAN</b><small>Dapat pulih secara alami</small></button><button onClick={() => classify(false)} disabled={feedback !== null} className={`sort-target fossil ${feedback && !item.renewable ? "target-correct" : ""}`}><span>⛏️</span><b>TIDAK TERBARUKAN</b><small>Persediaannya terbatas</small></button></div>
      {feedback && <div className={`answer-feedback ${correct ? "good" : "try-again"}`}><span className="feedback-icon">{correct ? "✦" : "💡"}</span><div><strong>{correct ? "Kelompok yang tepat!" : "Pelajari petunjuk EVO."}</strong><p>{feedback}</p></div></div>}
      {feedback && <div className="question-footer"><span className="score-live">{items.length - index - 1} sumber lagi</span><button className="primary-button compact" onClick={next}>{index === items.length - 1 ? "Lihat hasil" : "Berikutnya"}<ArrowRight size={15} /></button></div>}
    </div>}
  </GameShell>;
}

function MatchingGame({ onAnswerSound, onExit, onComplete }: { onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const pairs = useMemo(() => shuffle(matchingPairs).slice(0, 6), []);
  const rightItems = useMemo(() => shuffle(pairs.map((pair) => pair.right)), [pairs]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistake, setMistake] = useState(false);
  const complete = matched.length === pairs.length;
  const handleRight = (right: string) => {
    if (!selectedLeft) return;
    const pair = pairs.find((item) => item.left === selectedLeft);
    if (pair?.right === right) {
      onAnswerSound(true);
      setMatched((current) => [...current, selectedLeft]);
      setSelectedLeft(null);
      setMistake(false);
    } else {
      onAnswerSound(false);
      setMistake(true);
      window.setTimeout(() => setMistake(false), 850);
    }
  };
  return <GameShell title="Energy Matching" subtitle="Pilih satu kartu kiri, lalu pasangkan dengan manfaat yang tepat." icon={<span>🔗</span>} onExit={onExit}>
    {complete ? <GameComplete title="Energy Matching" score={pairs.length} total={pairs.length} points={pairs.length * 20} note="Pasangan yang tepat membantu menghubungkan konsep energi." onComplete={() => onComplete(pairs.length * 20, "Energy Matching")} /> : <div className="question-play-area matching-area">
      <div className="question-topline"><span className="question-count">PASANGAN TEPAT <b>{matched.length}</b> / {pairs.length}</span><span className="topic-chip">{mistake ? "Belum cocok, coba lagi" : "Pilih dua kartu"}</span></div><div className="question-progress"><span style={{ width: `${(matched.length / pairs.length) * 100}%` }} /></div>
      <div className="matching-board"><div><span className="match-column-label">KONSEP ENERGI</span>{pairs.map((pair) => <button key={pair.left} disabled={matched.includes(pair.left)} onClick={() => setSelectedLeft(pair.left)} className={`match-card ${selectedLeft === pair.left ? "selected" : ""} ${matched.includes(pair.left) ? "matched" : ""}`}><span>{matched.includes(pair.left) ? "✓" : "✧"}</span>{pair.left}</button>)}</div><div className="match-connector">{pairs.map((pair) => <span key={pair.left} className={matched.includes(pair.left) ? "lit" : ""}>⌁</span>)}</div><div><span className="match-column-label">BENTUK / MANFAAT</span>{rightItems.map((right) => <button key={right} onClick={() => handleRight(right)} disabled={pairs.some((pair) => pair.right === right && matched.includes(pair.left))} className={`match-card right-match ${pairs.some((pair) => pair.right === right && matched.some((left) => pairs.find((entry) => entry.left === left)?.right === right)) ? "matched" : ""}`}><span>◇</span>{right}</button>)}</div></div>
      <div className="match-hint">Petunjuk EVO: perhatikan hubungan antara sumber, bentuk, dan perubahan energi.</div>
    </div>}
  </GameShell>;
}

const puzzleChoices = [
  { device: "Panel surya menyalakan lampu", steps: ["Cahaya Matahari", "Energi listrik", "Cahaya lampu"], icon: "🔆" },
  { device: "Kipas angin", steps: ["Energi listrik", "Gerak baling-baling", "Energi bunyi kecil"], icon: "🌀" },
  { device: "Setrika listrik", steps: ["Energi listrik", "Energi panas", "Pakaian menjadi lebih rapi"], icon: "♨️" },
  { device: "Tubuh saat berlari", steps: ["Energi kimia makanan", "Kerja otot", "Energi gerak dan panas"], icon: "🏃" },
];

function PuzzleGame({ onAnswerSound, onExit, onComplete }: { onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const puzzle = useMemo(() => puzzleChoices[Math.floor(Math.random() * puzzleChoices.length)], []);
  const shuffled = useMemo(() => shuffle(puzzle.steps), [puzzle]);
  const [order, setOrder] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const tryOrder = (next: string[]) => {
    setOrder(next);
    if (next.length === puzzle.steps.length) {
      if (next.every((step, index) => step === puzzle.steps[index])) { onAnswerSound(true); setFeedback("Urutannya tepat! Energi berubah dari satu bentuk ke bentuk lainnya."); setDone(true); }
      else { onAnswerSound(false); setFeedback("Belum tepat. Tekan ulangi urutan lalu susun kembali."); }
    } else setFeedback(null);
  };
  const reset = () => { setOrder([]); setFeedback(null); setDone(false); };
  return <GameShell title="Energy Puzzle" subtitle="Susun tahapan perubahan energi secara berurutan." icon={<span>🧩</span>} onExit={onExit}>
    {done ? <GameComplete title="Energy Puzzle" score={1} total={1} points={50} note="Kamu berhasil menyusun perubahan energi dengan benar." onComplete={() => onComplete(50, "Energy Puzzle")} /> : <div className="question-play-area puzzle-area">
      <div className="puzzle-device"><span>{puzzle.icon}</span><div><span className="eyebrow">SUSUN URUTAN ENERGI</span><h3>{puzzle.device}</h3></div></div>
      <div className="puzzle-order"><span className="match-column-label">URUTAN PILIHANMU</span><div className="puzzle-slots">{puzzle.steps.map((_, index) => <div key={index} className={`puzzle-slot ${order[index] ? "filled" : ""}`}><small>{index + 1}</small>{order[index] ?? "Pilih tahap di bawah"}</div>)}</div></div>
      <div className="puzzle-options"><span className="match-column-label">PILIH TAHAP BERIKUTNYA</span><div className="chip-row">{shuffled.map((step) => <button key={step} className="energy-chip" disabled={order.includes(step)} onClick={() => tryOrder([...order, step])}>{step}<ChevronRight size={14} /></button>)}</div></div>
      {feedback && <div className={`answer-feedback ${done ? "good" : "try-again"}`}><span className="feedback-icon">{done ? "✦" : "💡"}</span><div><strong>{done ? "Urutan benar!" : "Ayo coba lagi."}</strong><p>{feedback}</p></div>{!done && order.length === puzzle.steps.length && <button className="text-button" onClick={reset}><RotateCcw size={14} /> Ulangi</button>}</div>}
    </div>}
  </GameShell>;
}

const clues = [
  { icon: "💡", scene: "Lampu ruang belajar menyala padahal semua orang sedang di luar.", action: "Matikan lampu saat ruangan kosong." },
  { icon: "🚰", scene: "Keran air dibiarkan mengalir ketika tidak dipakai.", action: "Tutup keran dan laporkan jika ada kebocoran." },
  { icon: "🔌", scene: "Pengisi daya tetap menempel di stopkontak setelah selesai dipakai.", action: "Lepas pengisi daya dengan aman setelah digunakan." },
  { icon: "🧊", scene: "Pintu lemari es terbuka lama saat memilih makanan.", action: "Ambil barang yang dibutuhkan, lalu tutup pintu segera." },
  { icon: "📽️", scene: "Proyektor dan kipas kelas masih menyala setelah pelajaran berakhir.", action: "Matikan alat yang tidak digunakan sebelum meninggalkan kelas." },
];

function DetectiveGame({ onAnswerSound, onExit, onComplete }: { onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const [solved, setSolved] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const complete = solved.length === clues.length;
  const fix = (index: number) => { if (!solved.includes(index)) { onAnswerSound(true); setSolved((current) => [...current, index]); } };
  return <GameShell title="Energy Detective" subtitle="Selidiki kebiasaan di rumah. Temukan dan perbaiki pemborosan energi." icon={<span>🔎</span>} onExit={onExit}>
    {complete ? <GameComplete title="Energy Detective" score={solved.length} total={clues.length} points={solved.length * 18} note="Kota menjadi lebih bijak karena pengamatanmu." onComplete={() => onComplete(solved.length * 18, "Energy Detective")} /> : <div className="question-play-area detective-area">
      <div className="detective-room"><div className="room-window">☀️<span>Cahaya alami masuk!</span></div><div className="room-illustration"><span>🏠</span><i>💡</i><i>🚰</i><i>🔌</i><i>🧊</i><i>📽️</i></div><span className="room-caption">RUMAH PENJELAJAH ENERGI • TEMUKAN KEBIASAAN BOROS</span></div>
      <div className="detective-clues">{clues.map((clue, index) => <div key={clue.icon} className={`clue-row ${solved.includes(index) ? "fixed" : ""}`}><span className="clue-icon">{clue.icon}</span><div><b>{clue.scene}</b>{selected === index && <p className="clue-action">Solusi: {clue.action}</p>}</div>{solved.includes(index) ? <span className="fixed-label"><Check size={14} /> DIBENAHI</span> : <button className="outline-button tiny" onClick={() => { setSelected(index); fix(index); }}>Perbaiki</button>}</div>)}</div>
      <div className="question-footer"><span className="score-live"><Check size={15} /> {solved.length} dari {clues.length} kebiasaan diperbaiki</span></div>
    </div>}
  </GameShell>;
}

const crystals = [2, 9, 14];

function HuntGame({ questionPool, onAnswerSound, onExit, onComplete }: { questionPool: Question[]; onAnswerSound: (correct: boolean) => void; onExit: () => void; onComplete: (points: number, label: string) => void }) {
  const questions = useMemo(() => pickQuestions(questionPool, 3), [questionPool]);
  const [position, setPosition] = useState(0);
  const [found, setFound] = useState<number[]>([]);
  const [pending, setPending] = useState<{ cell: number; question: Question } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const move = useCallback((dx: number, dy: number) => {
    if (pending || done) return;
    const row = Math.floor(position / 4);
    const column = position % 4;
    const nextRow = Math.max(0, Math.min(3, row + dy));
    const nextColumn = Math.max(0, Math.min(3, column + dx));
    const next = nextRow * 4 + nextColumn;
    setPosition(next);
    if (crystals.includes(next) && !found.includes(next)) {
      const promptIndex = crystals.indexOf(next);
      setPending({ cell: next, question: questions[promptIndex] });
      setSelected(null);
    }
  }, [position, pending, done, found, questions]);
  const moveRef = useRef(move);
  useEffect(() => { moveRef.current = move; }, [move]);
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      const moves: Record<string, [number, number]> = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] };
      const delta = moves[event.key];
      if (delta) { event.preventDefault(); moveRef.current(delta[0], delta[1]); }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, []);
  const answer = (value: string) => {
    if (!pending || selected) return;
    const isCorrect = value === pending.question.answer;
    onAnswerSound(isCorrect);
    setSelected(value);
    if (isCorrect) setScore((current) => current + 1);
  };
  const continueHunt = () => {
    if (!pending) return;
    const nextFound = [...found, pending.cell];
    setFound(nextFound);
    setPending(null);
    setSelected(null);
    if (nextFound.length === crystals.length) setDone(true);
  };
  return <GameShell title="Robot Energy Hunt" subtitle="Gunakan tombol arah atau WASD untuk menggerakkan EVO ke kristal." icon={<span>💎</span>} onExit={onExit}>
    {done ? <GameComplete title="Robot Energy Hunt" score={score} total={crystals.length} points={score * 25 + 20} note="Semua kristal berhasil ditemukan di jalur energi!" onComplete={() => onComplete(score * 25 + 20, "Robot Energy Hunt")} /> : <div className="question-play-area hunt-area">
      <div className="hunt-stats"><span>💎 <b>{found.length}/{crystals.length}</b> kristal</span><span>⚡ <b>{score}</b> jawaban tepat</span><span className="keyboard-hint">WASD / tombol arah</span></div>
      <div className="hunt-play-layout"><div className="hunt-grid" aria-label="Peta pencarian kristal">{Array.from({ length: 16 }, (_, cell) => <button key={cell} className={`hunt-cell ${cell === position ? "robot-cell" : ""} ${found.includes(cell) ? "crystal-found" : crystals.includes(cell) ? "crystal-hidden" : ""}`} onClick={() => { const row = Math.floor(position / 4), col = position % 4, nextRow = Math.floor(cell / 4), nextCol = cell % 4; if (Math.abs(row - nextRow) + Math.abs(col - nextCol) === 1) move(nextCol - col, nextRow - row); }} aria-label={`Petak ${cell + 1}`}>{cell === position ? "🤖" : found.includes(cell) ? "✦" : crystals.includes(cell) ? "💎" : "·"}</button>)}</div><div className="hunt-controls"><p>Gerakkan EVO</p><button onClick={() => move(0, -1)} aria-label="Ke atas">↑</button><div><button onClick={() => move(-1, 0)} aria-label="Ke kiri">←</button><button onClick={() => move(0, 1)} aria-label="Ke bawah">↓</button><button onClick={() => move(1, 0)} aria-label="Ke kanan">→</button></div><small>Petak kristal akan membuka pertanyaan.</small></div></div>
      {pending && <div className="hunt-question"><span className="eyebrow">KRISTAL DITEMUKAN! JAWAB UNTUK MENGAKTIFKANNYA</span><h3>{pending.question.prompt}</h3><div className="hunt-options">{pending.question.options.map((option) => <button key={option} className={`answer-option ${selected === option ? (option === pending.question.answer ? "is-correct" : "is-wrong") : ""}`} onClick={() => answer(option)} disabled={selected !== null}>{option}</button>)}</div>{selected && <div className={`answer-feedback ${selected === pending.question.answer ? "good" : "try-again"}`}><span className="feedback-icon">{selected === pending.question.answer ? "✦" : "💡"}</span><div><strong>{selected === pending.question.answer ? "Kristal aktif!" : `Jawaban: ${pending.question.answer}`}</strong><p>{pending.question.explanation}</p></div><button className="primary-button compact" onClick={continueHunt}>Lanjut <ArrowRight size={15} /></button></div>}</div>}
    </div>}
  </GameShell>;
}
