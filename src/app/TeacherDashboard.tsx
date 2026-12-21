"use client";

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { BarChart3, Check, Download, FileText, Pencil, Plus, Printer, Search, Settings2, ShieldCheck, Trash2, Upload, Users, X, Zap } from "lucide-react";
import type { AppSettings, PlayerProgress } from "./app-types";
import { zones, type Question } from "./energy-data";

export type TeacherDashboardProps = {
  profiles: Record<string, PlayerProgress>;
  questions: Question[];
  settings: AppSettings;
  onSaveQuestion: (question: Question) => void;
  onDeleteQuestion: (question: Question) => void;
  onImportQuestions: (questions: Question[]) => void;
  onSettingsChange: (settings: AppSettings) => void;
  onResetPlayer: (key: string) => void;
  onLogout: () => void;
};

type Draft = { id: string; topic: string; difficulty: Question["difficulty"]; prompt: string; optionsText: string; answer: string; explanation: string };
const emptyDraft: Draft = { id: "", topic: "Konsep energi", difficulty: "Mudah", prompt: "", optionsText: "", answer: "", explanation: "" };

export default function TeacherDashboard({ profiles, questions, settings, onSaveQuestion, onDeleteQuestion, onImportQuestions, onSettingsChange, onResetPlayer, onLogout }: TeacherDashboardProps) {
  const [tab, setTab] = useState<"overview" | "players" | "questions" | "settings">("overview");
  const [search, setSearch] = useState("");
  const [questionPage, setQuestionPage] = useState(0);
  const [editor, setEditor] = useState<Draft | null>(null);
  const [zoneIndex, setZoneIndex] = useState(0);
  const importRef = useRef<HTMLInputElement>(null);
  const students = Object.entries(profiles).sort(([, a], [, b]) => a.name.localeCompare(b.name, "id"));
  const totalMissions = students.reduce((sum, [, student]) => sum + Object.keys(student.missions).length, 0);
  const totalPoints = students.reduce((sum, [, student]) => sum + student.points, 0);
  const evaluated = students.map(([, student]) => student.evaluation).filter((report) => Boolean(report));
  const average = evaluated.length ? Math.round(evaluated.reduce((sum, report) => sum + (report?.score ?? 0), 0) / evaluated.length) : 0;
  const filteredQuestions = useMemo(() => questions.filter((question) => `${question.prompt} ${question.topic}`.toLowerCase().includes(search.toLowerCase())), [questions, search]);
  const questionPageSize = 8;
  const pagedQuestions = filteredQuestions.slice(questionPage * questionPageSize, (questionPage + 1) * questionPageSize);

  const beginEdit = (question?: Question) => {
    setEditor(question ? { id: question.id, topic: question.topic, difficulty: question.difficulty, prompt: question.prompt, optionsText: question.options.join("\n"), answer: question.answer, explanation: question.explanation } : { ...emptyDraft });
  };
  const saveDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor) return;
    const options = editor.optionsText.split("\n").map((option) => option.trim()).filter(Boolean).slice(0, 4);
    if (!editor.prompt.trim() || options.length !== 4 || !options.includes(editor.answer.trim())) return;
    const id = editor.id || `CUSTOM-${Date.now()}`;
    onSaveQuestion({ id, topic: editor.topic.trim() || "Energi", difficulty: editor.difficulty, prompt: editor.prompt.trim(), options, answer: editor.answer.trim(), explanation: editor.explanation.trim() || "Pikirkan kembali perubahan energi yang terjadi." });
    setEditor(null);
  };
  const exportQuestions = (format: "json" | "csv") => {
    if (format === "json") downloadFile("bank-soal-energy-robot.json", JSON.stringify(questions, null, 2), "application/json");
    else {
      const rows = ["id,topic,difficulty,prompt,optionA,optionB,optionC,optionD,answer,explanation", ...questions.map((question) => [question.id, question.topic, question.difficulty, question.prompt, ...question.options, question.answer, question.explanation].map(csvCell).join(","))];
      downloadFile("bank-soal-energy-robot.csv", rows.join("\n"), "text/csv;charset=utf-8");
    }
  };
  const exportClass = () => {
    const rows = ["Nama,Energy Points,Bintang,Misi selesai,Nilai evaluasi,Kategori,Terakhir aktif", ...students.map(([, student]) => [student.name, student.points, student.stars, Object.keys(student.missions).length, student.evaluation?.score ?? "Belum evaluasi", student.evaluation?.category ?? "-", new Date(student.lastActive).toLocaleDateString("id-ID")].map(csvCell).join(","))];
    downloadFile("laporan-kelas-energy-robot.csv", rows.join("\n"), "text/csv;charset=utf-8");
  };
  const importFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const content = String(reader.result ?? "");
        let imported: Question[];
        if (file.name.toLowerCase().endsWith(".json")) {
          const parsed: unknown = JSON.parse(content);
          if (!Array.isArray(parsed)) throw new Error("Format JSON harus berupa daftar soal.");
          imported = parsed.map((item, index) => normalizeQuestion(item, index));
        } else {
          const lines = content.split(/\r?\n/).filter((line) => line.trim());
          const dataLines = lines[0]?.toLowerCase().includes("prompt") ? lines.slice(1) : lines;
          imported = dataLines.map((line, index) => {
            const cells = parseCSV(line);
            return normalizeQuestion({ id: cells[0], topic: cells[1], difficulty: cells[2], prompt: cells[3], options: cells.slice(4, 8), answer: cells[8], explanation: cells[9] }, index);
          });
        }
        if (!imported.length) throw new Error("Tidak ada soal yang dapat dibaca.");
        onImportQuestions(imported);
        window.alert(`${imported.length} soal berhasil diimpor.`);
      } catch (error) {
        window.alert(error instanceof Error ? error.message : "File belum dapat dibaca. Periksa format JSON atau CSV.");
      } finally {
        event.target.value = "";
      }
    };
    reader.readAsText(file);
  };
  const changeSettings = (patch: Partial<AppSettings>) => onSettingsChange({ ...settings, ...patch });

  return <div className="teacher-view">
    <div className="content-heading teacher-heading"><div><span className="eyebrow">PUSAT KENDALI PENDIDIK</span><h1>Dashboard <em>Guru</em></h1><p>Pantau petualangan belajar dan sesuaikan pengalaman kelasmu.</p></div><div className="teacher-heading-actions"><span className="secure-tag"><ShieldCheck size={15} /> Akses terlindungi</span><button className="outline-button tiny" onClick={onLogout}><X size={14} /> Keluar</button></div></div>
    <div className="teacher-tabs">{(["overview", "players", "questions", "settings"] as const).map((value) => <button key={value} className={tab === value ? "active" : ""} onClick={() => setTab(value)}>{value === "overview" ? <><BarChart3 size={16} /> Ringkasan</> : value === "players" ? <><Users size={16} /> Pemain <b>{students.length}</b></> : value === "questions" ? <><FileText size={16} /> Bank Soal <b>{questions.length}</b></> : <><Settings2 size={16} /> Pengaturan</>}</button>)}</div>

    {tab === "overview" && <>
      <div className="teacher-stat-grid"><TeacherStat label="Pemain terdaftar" value={String(students.length)} icon={<Users size={19} />} color="cyan" detail="tersimpan di perangkat ini" /><TeacherStat label="Misi diselesaikan" value={String(totalMissions)} icon={<Check size={19} />} color="green" detail="semua pemain" /><TeacherStat label="Rata-rata evaluasi" value={evaluated.length ? `${average}%` : "—"} icon={<BarChart3 size={19} />} color="gold" detail={`${evaluated.length} rapor tersimpan`} /><TeacherStat label="Energy Points kelas" value={totalPoints.toLocaleString("id-ID")} icon={<Zap size={19} />} color="purple" detail="akumulasi seluruh pemain" /></div>
      <div className="teacher-overview-grid"><div className="teacher-panel"><div className="panel-heading"><div><span className="eyebrow">AKTIVITAS TERBARU</span><h2>Perjalanan pemain</h2></div><button className="text-button" onClick={() => setTab("players")}>Lihat semua →</button></div>{students.length ? <div className="recent-player-list">{students.slice(0, 6).map(([key, student]) => <PlayerRow key={key} player={student} compact />)}</div> : <EmptyTeacher icon="🛰️" title="Belum ada penjelajah" text="Progres siswa akan muncul setelah mereka mulai bermain di perangkat ini." />}</div><div className="teacher-panel zone-insights"><div className="panel-heading"><div><span className="eyebrow">TUJUAN PEMBELAJARAN</span><h2>Peta materi</h2></div><span className="mini-icon">🗺️</span></div><div className="teacher-zone-list">{zones.slice(0, 6).map((zone, index) => { const percent = Math.min(100, Math.round((totalMissions / Math.max(1, students.length * 10)) * 100) + index * 3); return <div className="teacher-zone-row" key={zone.id}><span>{zone.icon}</span><div><b>{zone.title}</b><small>{zone.name}</small></div><div className="tiny-progress"><i style={{ width: `${Math.min(percent, 92)}%` }} /></div></div>; })}</div><p className="teacher-note">Data disimpan di browser ini. Gunakan ekspor CSV untuk mengarsipkan hasil kelas.</p></div></div>
      <div className="teacher-bottom-actions"><button className="outline-button" onClick={exportClass}><Download size={16} /> Ekspor hasil kelas CSV</button><button className="outline-button" onClick={() => window.print()}><Printer size={16} /> Cetak laporan kelas</button></div>
    </>}

    {tab === "players" && <div className="teacher-panel players-panel"><div className="panel-heading"><div><span className="eyebrow">DATA PERANGKAT INI</span><h2>Daftar penjelajah</h2></div><button className="outline-button tiny" onClick={exportClass}><Download size={14} /> Ekspor CSV</button></div>{students.length ? <div className="player-table-wrap"><table className="player-table"><thead><tr><th>Nama pemain</th><th>Misi</th><th>Bintang</th><th>Energy Points</th><th>Evaluasi akhir</th><th>Aktivitas</th><th>Aksi</th></tr></thead><tbody>{students.map(([key, player]) => <tr key={key}><td><div className="table-player"><span>{player.name.slice(0, 1).toUpperCase()}</span><div><b>{player.name}</b><small>Level {Math.floor(player.points / 250) + 1}</small></div></div></td><td>{Object.keys(player.missions).length}</td><td>⭐ {player.stars}</td><td>{player.points.toLocaleString("id-ID")}</td><td>{player.evaluation ? <div className="teacher-score-cell"><span className="score-pill">{player.evaluation.score} · {player.evaluation.category}</span>{player.evaluation.reviewTopics.length > 0 && <small>Ulang: {player.evaluation.reviewTopics.join(", ")}</small>}</div> : <span className="muted">Belum</span>}</td><td><small>{player.activities.slice(0, 2).join(" · ") || "Baru bergabung"}</small></td><td><button className="danger-icon" title="Reset progres siswa" onClick={() => { if (window.confirm(`Reset seluruh progres ${player.name}?`)) onResetPlayer(key); }}><Trash2 size={15} /></button></td></tr>)}</tbody></table></div> : <EmptyTeacher icon="🤖" title="Daftar pemain masih kosong" text="Siswa yang menyimpan progres di browser ini akan terdaftar di sini." />}</div>}

    {tab === "questions" && <div className="teacher-panel question-manager"><div className="question-manager-head"><div><span className="eyebrow">BANK IPAS FASE C</span><h2>Kelola bank soal <span>{questions.length} soal</span></h2><p>Edit soal, tambah soal baru, atau pindahkan bank soal antarperangkat.</p></div><button className="primary-button compact" onClick={() => beginEdit()}><Plus size={16} /> Tambah soal</button></div><div className="question-toolbar"><label className="search-field"><Search size={16} /><input value={search} onChange={(event) => { setSearch(event.target.value); setQuestionPage(0); }} placeholder="Cari soal atau topik..." /></label><div className="import-export-actions"><button className="outline-button tiny" onClick={() => exportQuestions("json")}><Download size={14} /> JSON</button><button className="outline-button tiny" onClick={() => exportQuestions("csv")}><Download size={14} /> CSV</button><button className="outline-button tiny" onClick={() => importRef.current?.click()}><Upload size={14} /> Impor</button><input ref={importRef} type="file" accept=".json,.csv,application/json,text/csv" className="hidden-input" onChange={importFile} /></div></div><div className="question-admin-list">{pagedQuestions.map((question) => <article key={question.id} className="question-admin-row"><span className="question-admin-mark">⚡</span><div className="question-admin-copy"><div><span className="topic-chip">{question.topic}</span><span className="difficulty-text">{question.difficulty}</span></div><b>{question.prompt}</b><small>Kunci: {question.answer}</small></div><div className="question-admin-actions"><button className="icon-button" title="Edit soal" onClick={() => beginEdit(question)}><Pencil size={15} /></button><button className="danger-icon" title="Hapus soal / batalkan edit" onClick={() => { if (window.confirm("Hapus soal ini atau pulihkan soal bawaan?")) onDeleteQuestion(question); }}><Trash2 size={15} /></button></div></article>)}{!pagedQuestions.length && <EmptyTeacher icon="🔎" title="Tidak ditemukan" text="Coba kata kunci lain." />}</div><div className="question-pagination"><span>Menampilkan {filteredQuestions.length ? questionPage * questionPageSize + 1 : 0}–{Math.min((questionPage + 1) * questionPageSize, filteredQuestions.length)} dari {filteredQuestions.length} soal</span><div><button className="outline-button tiny" disabled={questionPage === 0} onClick={() => setQuestionPage((value) => Math.max(0, value - 1))}>Sebelumnya</button><button className="outline-button tiny" disabled={(questionPage + 1) * questionPageSize >= filteredQuestions.length} onClick={() => setQuestionPage((value) => value + 1)}>Berikutnya</button></div></div></div>}

    {tab === "settings" && <div className="teacher-settings-grid"><div className="teacher-panel settings-card"><span className="eyebrow">KONFIGURASI KELAS</span><h2>Atur pengalaman belajar</h2><label className="setting-row"><span><b>Durasi evaluasi akhir</b><small>Waktu pengerjaan untuk 25 soal.</small></span><select value={settings.evaluationMinutes} onChange={(event) => changeSettings({ evaluationMinutes: Number(event.target.value) })}><option value={15}>15 menit</option><option value={20}>20 menit</option><option value={25}>25 menit</option><option value={30}>30 menit</option><option value={35}>35 menit</option><option value={40}>40 menit</option></select></label><label className="setting-row"><span><b>Syarat membuka zona berikutnya</b><small>Jumlah bintang minimum di zona sebelumnya.</small></span><select value={settings.unlockStars} onChange={(event) => changeSettings({ unlockStars: Number(event.target.value) })}>{[1, 2, 3, 4, 5].map((number) => <option key={number} value={number}>{number} bintang</option>)}</select></label><label className="setting-row"><span><b>Tingkat soal latihan</b><small>Bank soal akan tetap mencampurkan topik.</small></span><select value={settings.difficulty} onChange={(event) => changeSettings({ difficulty: event.target.value as AppSettings["difficulty"] })}><option>Campuran</option><option>Mudah</option><option>Sedang</option><option>Menantang</option></select></label><div className="zone-name-editor"><label htmlFor="teacher-zone">Nama zona (bisa disesuaikan dengan ATP)</label><div><select id="teacher-zone" value={zoneIndex} onChange={(event) => setZoneIndex(Number(event.target.value))}>{zones.map((zone, index) => <option key={zone.id} value={index}>{zone.id}. {settings.zoneNames[zone.id] ?? zone.name}</option>)}</select><input value={settings.zoneNames[zones[zoneIndex].id] ?? zones[zoneIndex].name} onChange={(event) => changeSettings({ zoneNames: { ...settings.zoneNames, [zones[zoneIndex].id]: event.target.value } })} /></div></div><p className="teacher-note">Pengaturan tersimpan otomatis pada browser ini. Guru dapat menyesuaikan materi dengan ATP dan tujuan pembelajaran sekolah.</p></div><div className="teacher-panel settings-card"><span className="eyebrow">PRIVASI & DATA</span><h2>Ekspor dan cetak</h2><div className="export-feature"><span>📊</span><div><b>Ekspor hasil belajar</b><small>Nama, poin, bintang, misi, dan nilai evaluasi.</small></div><button className="outline-button tiny" onClick={exportClass}><Download size={14} /> CSV</button></div><div className="export-feature"><span>🧠</span><div><b>Bank soal dapat dipindahkan</b><small>Ekspor atau impor JSON dan CSV.</small></div><button className="outline-button tiny" onClick={() => exportQuestions("json")}><Download size={14} /> JSON</button></div><div className="export-feature"><span>🖨️</span><div><b>Laporan siap dicetak</b><small>Gunakan dialog cetak browser untuk menyimpan PDF.</small></div><button className="outline-button tiny" onClick={() => window.print()}><Printer size={14} /> Cetak</button></div><div className="privacy-note"><ShieldCheck size={18} /><p>Progres siswa disimpan lokal di browser perangkat ini. Ekspor CSV secara berkala jika laporan perlu dibagikan atau diarsipkan.</p></div></div></div>}

    {editor && <div className="modal-backdrop" role="presentation"><form className="question-editor-modal" onSubmit={saveDraft}><div className="modal-title-row"><div><span className="eyebrow">EDITOR BANK SOAL</span><h2>{editor.id ? "Edit pertanyaan" : "Tambah pertanyaan"}</h2></div><button type="button" className="icon-button" onClick={() => setEditor(null)} aria-label="Tutup"><X size={18} /></button></div><label>Topik<input value={editor.topic} onChange={(event) => setEditor({ ...editor, topic: event.target.value })} required /></label><label>Tingkat kesulitan<select value={editor.difficulty} onChange={(event) => setEditor({ ...editor, difficulty: event.target.value as Question["difficulty"] })}><option>Mudah</option><option>Sedang</option><option>Menantang</option></select></label><label>Pertanyaan<textarea rows={3} value={editor.prompt} onChange={(event) => setEditor({ ...editor, prompt: event.target.value })} required /></label><label>Empat pilihan jawaban <small>(satu pilihan per baris)</small><textarea rows={4} value={editor.optionsText} onChange={(event) => setEditor({ ...editor, optionsText: event.target.value })} placeholder="Pilihan A&#10;Pilihan B&#10;Pilihan C&#10;Pilihan D" required /></label><label>Kunci jawaban<select value={editor.answer} onChange={(event) => setEditor({ ...editor, answer: event.target.value })} required><option value="">Pilih kunci jawaban</option>{editor.optionsText.split("\n").map((option) => option.trim()).filter(Boolean).map((option) => <option key={option}>{option}</option>)}</select></label><label>Pembahasan<textarea rows={3} value={editor.explanation} onChange={(event) => setEditor({ ...editor, explanation: event.target.value })} /></label><div className="editor-actions"><button type="button" className="outline-button" onClick={() => setEditor(null)}>Batal</button><button className="primary-button compact" type="submit"><Check size={15} /> Simpan soal</button></div></form></div>}
  </div>;
}

function TeacherStat({ label, value, icon, color, detail }: { label: string; value: string; icon: React.ReactNode; color: string; detail: string }) {
  return <div className={`teacher-stat-card ${color}`}><span className="teacher-stat-icon">{icon}</span><span className="teacher-stat-label">{label}</span><strong>{value}</strong><small>{detail}</small></div>;
}

function PlayerRow({ player, compact = false }: { player: PlayerProgress; compact?: boolean }) {
  const missions = Object.keys(player.missions).length;
  return <div className="recent-player-row"><span className="player-avatar-small">{player.name.slice(0, 1).toUpperCase()}</span><div className="recent-player-name"><b>{player.name}</b><small>Level {Math.floor(player.points / 250) + 1} · {missions} misi</small></div><div className="recent-player-score"><b>⭐ {player.stars}</b><small>⚡ {player.points}</small></div>{!compact && player.evaluation && <span className="score-pill">{player.evaluation.score}</span>}</div>;
}

function EmptyTeacher({ icon, title, text }: { icon: string; title: string; text: string }) {
  return <div className="empty-teacher"><span>{icon}</span><b>{title}</b><p>{text}</p></div>;
}

function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function csvCell(value: unknown) {
  const stringValue = String(value ?? "");
  return `"${stringValue.replaceAll('"', '""')}"`;
}

function parseCSV(line: string) {
  const output: string[] = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"' && line[index + 1] === '"' && quoted) { value += '"'; index += 1; }
    else if (character === '"') quoted = !quoted;
    else if (character === "," && !quoted) { output.push(value); value = ""; }
    else value += character;
  }
  output.push(value);
  return output;
}

function normalizeQuestion(value: unknown, index: number): Question {
  const source = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const options = Array.isArray(source.options) ? source.options.map(String) : [];
  const answer = String(source.answer ?? "");
  if (!String(source.prompt ?? "").trim() || options.length !== 4 || !options.includes(answer)) throw new Error(`Format soal nomor ${index + 1} belum benar: setiap soal perlu 4 opsi dan kunci yang sesuai.`);
  const difficulty = ["Mudah", "Sedang", "Menantang"].includes(String(source.difficulty)) ? String(source.difficulty) as Question["difficulty"] : "Sedang";
  return { id: `IMPORT-${Date.now()}-${index + 1}`, topic: String(source.topic ?? "Energi"), difficulty, prompt: String(source.prompt), options, answer, explanation: String(source.explanation ?? "Pikirkan kembali hubungan sumber dan perubahan energi.") };
}
