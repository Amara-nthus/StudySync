'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import Sidebar from '../../src/components/workspace/Sidebar';
import TaskCard, { TaskItem } from '../../src/components/tasks/TaskCard';

const initialTasks: TaskItem[] = [
  {
    id: '1',
    title: 'Membuat ERD & Skema Database',
    description: 'Normalisasi tabel relasional 3NF untuk modul jadwal dan tugas.',
    priority: 'Prioritas Tinggi',
    dueDate: '10 Des 2026',
    assignee: 'Rega Farel',
    subtasksDone: 3,
    subtasksTotal: 4,
    status: 'To-Do',
  },
  {
    id: '2',
    title: 'Integrasi Google OAuth Web',
    description: 'Setup autentikasi akun Google dan callback domain kampus.',
    priority: 'Sedang',
    dueDate: '12 Des 2026',
    assignee: 'Devycha Nurul',
    subtasksDone: 1,
    subtasksTotal: 3,
    status: 'To-Do',
  },
  {
    id: '3',
    title: 'Algoritma Smart Matcher',
    description: 'Hitung irisan slot waktu luang seluruh anggota tim.',
    priority: 'Prioritas Tinggi',
    dueDate: '11 Des 2026',
    assignee: 'Deni Rahman',
    subtasksDone: 2,
    subtasksTotal: 3,
    status: 'In Progress',
  },
  {
    id: '4',
    title: 'Setup Next.js & Tailwind Theme',
    description: 'Konfigurasi App Router, Plus Jakarta Sans, dan token warna.',
    priority: 'Selesai',
    dueDate: '05 Des 2026',
    assignee: 'Farhan Deryandra',
    status: 'Done',
  },
];

const memberFilters = [
  { label: 'Semua', value: 'ALL' },
  { label: 'Saya', value: 'Devycha Nurul' },
  { label: 'Rega', value: 'Rega Farel' },
  { label: 'Deni', value: 'Deni Rahman' },
  { label: 'Farhan', value: 'Farhan Deryandra' },
  { label: 'Fajar', value: 'Fajar Yusuf' },
];

const statuses: ('To-Do' | 'In Progress' | 'Done')[] = [
  'To-Do',
  'In Progress',
  'Done',
];

export default function KanbanTasksPage() {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [selectedMember, setSelectedMember] = useState('ALL');
  const [activeMobileTab, setActiveMobileTab] = useState<'To-Do' | 'In Progress' | 'Done'>('To-Do');

  // State Modal Tambah Tugas
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAssignee, setNewAssignee] = useState('Devycha Nurul');
  const [newPriority, setNewPriority] = useState<'Prioritas Tinggi' | 'Sedang'>('Prioritas Tinggi');
  const [newDueDate, setNewDueDate] = useState('14 Des 2026');

  const filteredTasks =
    selectedMember === 'ALL'
      ? tasks
      : tasks.filter((t) => t.assignee === selectedMember);

  const handleAdvanceStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        if (task.status === 'To-Do') return { ...task, status: 'In Progress' };
        if (task.status === 'In Progress')
          return { ...task, status: 'Done', priority: 'Selesai' };
        return task;
      })
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: TaskItem = {
      id: Date.now().toString(),
      title: newTitle,
      description: newDesc || 'Rincian pengerjaan tugas kelompok.',
      priority: newPriority,
      dueDate: newDueDate,
      assignee: newAssignee,
      subtasksDone: 0,
      subtasksTotal: 3,
      status: 'To-Do',
    };

    setTasks([created, ...tasks]);
    setNewTitle('');
    setNewDesc('');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] flex flex-col md:flex-row text-[#3E2723]">
      <Sidebar />

      <main className="flex-1 p-5 pb-28 md:p-8 md:pb-10 max-w-7xl w-full mx-auto space-y-5">
        {/* ==================== HEADER MOBILE ==================== */}
        <header className="md:hidden space-y-1">
          <div className="flex items-center gap-2">
          <Image
            src="/images/primary_logo.png"
            alt="StudySync"
            width={100}
            height={100}
            className="object-contain"
          />
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <h1 className="text-2xl font-bold">Kanban Board</h1>
              <p className="text-xs text-[#A8A29F]">
                Informatika 2024 – Proyek RPL
              </p>
            </div>
            <Link
              href="/profile"
              className="w-11 h-11 rounded-full bg-[#F7B98D] border-2 border-white shadow-sm flex items-center justify-center font-bold text-sm"
            >
              DN
            </Link>
          </div>
        </header>

        {/* ==================== HEADER DESKTOP ==================== */}
        <header className="hidden md:flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Kanban Board</h1>
            <p className="text-sm text-[#A8A29F] mt-0.5">
              Informatika 2024 - Proyek RPL • Kelola pembagian tugas tim
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Tugas</span>
          </button>
        </header>

        {/* ==================== FILTER ANGGOTA (Mobile & Desktop) ==================== */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {memberFilters.map((filter) => {
            const isActive = selectedMember === filter.value;
            const initial = filter.label.slice(0, 2).toUpperCase();

            return (
              <button
                key={filter.value}
                onClick={() => setSelectedMember(filter.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 shrink-0 transition cursor-pointer ${
                  isActive
                    ? 'bg-[#D96C4A] text-white'
                    : 'bg-white border border-[#E7E5E4] text-[#3E2723] hover:border-[#D96C4A]/50'
                }`}
              >
                {filter.value !== 'ALL' && filter.label !== 'Saya' && (
                  <span
                    className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${
                      isActive
                        ? 'bg-white/25 text-white'
                        : 'bg-[#F7B98D] text-[#3E2723]'
                    }`}
                  >
                    {initial}
                  </span>
                )}
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* ==================== SEGMENTED TAB STATUS KHUSUS MOBILE ==================== */}
        <div className="md:hidden bg-white border border-[#E7E5E4] rounded-2xl p-1 grid grid-cols-3 gap-1">
          {statuses.map((status) => {
            const active = activeMobileTab === status;
            return (
              <button
                key={status}
                onClick={() => setActiveMobileTab(status)}
                className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#D96C4A] text-white'
                    : 'text-[#A8A29F] hover:text-[#3E2723]'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        {/* ==================== DAFTAR KARTU KHUSUS MOBILE ==================== */}
        <section className="md:hidden space-y-3">
          {filteredTasks
            .filter((t) => t.status === activeMobileTab)
            .map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onAdvanceStatus={handleAdvanceStatus}
              />
            ))}

          {filteredTasks.filter((t) => t.status === activeMobileTab).length === 0 && (
            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-8 text-center text-xs text-[#A8A29F]">
              Belum ada tugas pada status {activeMobileTab}.
            </div>
          )}
        </section>

        {/* ==================== PAPAN KANBAN 3 KOLOM KHUSUS DESKTOP ==================== */}
        <section className="hidden md:grid md:grid-cols-3 gap-5 items-start">
          {statuses.map((status) => {
            const columnTasks = filteredTasks.filter((t) => t.status === status);

            return (
              <div key={status} className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="font-bold text-sm">{status}</h2>
                  <span className="text-xs text-[#A8A29F]">
                    {columnTasks.length} Tugas
                  </span>
                </div>

                <div className="space-y-3">
                  {columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onAdvanceStatus={handleAdvanceStatus}
                    />
                  ))}

                  {columnTasks.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#E7E5E4] p-6 text-center text-xs text-[#A8A29F]">
                      Kosong
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* ==================== FLOATING ACTION BUTTON KHUSUS MOBILE ==================== */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="md:hidden fixed bottom-20 right-5 px-5 py-3 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-bold shadow-lg flex items-center gap-1.5 z-30 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Tugas</span>
        </button>
      </main>

      {/* ==================== MODAL TAMBAH TUGAS BARU ==================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-6 w-full max-w-md">
            <h2 className="text-lg font-bold">Tambah Tugas Baru</h2>
            <p className="text-xs text-[#A8A29F] mt-1">
              Bagikan tugas ke anggota kelompok secara transparan.
            </p>

            <form onSubmit={handleAddTask} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Judul Tugas
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Membuat Sequence Diagram"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#D96C4A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Deskripsi Singkat
                </label>
                <input
                  type="text"
                  placeholder="Rincian deliverable tugas..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#D96C4A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Penanggung Jawab
                  </label>
                  <select
                    value={newAssignee}
                    onChange={(e) => setNewAssignee(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E7E5E4] text-xs bg-white focus:outline-none focus:border-[#D96C4A]"
                  >
                    <option value="Devycha Nurul">Devycha Nurul</option>
                    <option value="Rega Farel">Rega Farel</option>
                    <option value="Deni Rahman">Deni Rahman</option>
                    <option value="Farhan Deryandra">Farhan Deryandra</option>
                    <option value="Fajar Yusuf">Fajar Yusuf</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Prioritas
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) =>
                      setNewPriority(e.target.value as 'Prioritas Tinggi' | 'Sedang')
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E7E5E4] text-xs bg-white focus:outline-none focus:border-[#D96C4A]"
                  >
                    <option value="Prioritas Tinggi">Prioritas Tinggi</option>
                    <option value="Sedang">Sedang</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Tenggat Waktu (Deadline)
                </label>
                <input
                  type="text"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#D96C4A]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#A8A29F] hover:text-[#3E2723] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#D96C4A] text-white text-xs font-semibold hover:bg-[#c55d3d] cursor-pointer"
                >
                  Simpan Tugas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}