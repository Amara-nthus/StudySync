'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Copy,
  Check,
  Plus,
  Clock,
  Scale,
  Video,
  ArrowRight,
  FileText,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import Sidebar from '../src/components/workspace/Sidebar';
import WorkspaceCard from '../src/components/workspace/WorkspaceCard';

interface Workspace {
  id: string;
  title: string;
  memberCount: number;
  subtitle: string;
  role: 'Group Admin' | 'Member';
  inviteCode: string;
  members: { name: string }[];
}

const initialWorkspaces: Workspace[] = [
  {
    id: '1',
    title: 'Informatika 2024 - Proyek RPL',
    memberCount: 5,
    subtitle: 'Sprint 3',
    role: 'Group Admin',
    inviteCode: 'RPL-24A',
    members: [
      { name: 'Devycha Nurul' },
      { name: 'Rega Farel' },
      { name: 'Deni Rahman' },
      { name: 'Farhan Deryandra' },
      { name: 'Fajar Yusuf' },
    ],
  },
  {
    id: '2',
    title: 'Basis Data Lanjut - Tim B',
    memberCount: 4,
    subtitle: 'Modul Query',
    role: 'Member',
    inviteCode: 'BDL-89X',
    members: [
      { name: 'Devycha Nurul' },
      { name: 'Nadia Putri' },
      { name: 'Dimas Pratama' },
      { name: 'Siti Rahma' },
    ],
  },
];

export default function WorkspaceDashboardPage() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>(initialWorkspaces);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');

  const [urgentTasks, setUrgentTasks] = useState([
    {
      id: 1,
      title: 'Finalisasi Use Case & ERD',
      group: 'Proyek RPL',
      priority: 'Prioritas Tinggi',
      deadline: 'Besok, 23:59',
      done: false,
    },
    {
      id: 2,
      title: 'Implementasi API Smart Schedule Matcher',
      group: 'Proyek RPL',
      priority: 'Sedang',
      deadline: 'Kamis, 10 Des',
      done: false,
    },
    {
      id: 3,
      title: 'Indexing & Analisis Query SQL',
      group: 'Basis Data Lanjut',
      priority: 'Sedang',
      deadline: 'Sabtu, 12 Des',
      done: false,
    },
  ]);

  const handleCopyInvite = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const randomCode =
      newTitle.slice(0, 3).toUpperCase() +
      '-' +
      Math.floor(10 + Math.random() * 89) +
      'Z';

    const created: Workspace = {
      id: Date.now().toString(),
      title: newTitle,
      memberCount: 1,
      subtitle: newSubtitle || 'Sprint 1',
      role: 'Group Admin',
      inviteCode: randomCode,
      members: [{ name: 'Devycha Nurul' }],
    };

    setWorkspaces([created, ...workspaces]);
    setNewTitle('');
    setNewSubtitle('');
    setIsModalOpen(false);
  };

  const toggleTask = (id: number) => {
    setUrgentTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] flex flex-col md:flex-row text-[#3E2723]">
      <Sidebar />

      {/* pb-24 di mobile supaya tidak tertutup Bottom Navigation */}
      <main className="flex-1 p-5 pb-24 md:p-8 md:pb-10 max-w-7xl w-full mx-auto space-y-6">
        {/* HEADER KHUSUS MOBILE (Sesuai gambar UI Mobile) */}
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
              <h1 className="text-2xl font-bold">Halo, Devycha!</h1>
              <p className="text-xs text-[#A8A29F]">
                Teknik Informatika • Semester 3
              </p>
            </div>
            <Link
              href="/profile"
              className="w-11 h-11 rounded-full bg-[#F7B98D] border-2 border-white shadow-sm flex items-center justify-center font-bold text-sm text-[#3E2723]"
            >
              DN
            </Link>
          </div>
        </header>

        {/* HEADER KHUSUS DESKTOP */}
        <header className="hidden md:flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              Halo, Devycha! Siap produktif bareng tim hari ini?
            </h1>
            <p className="text-sm text-[#A8A29F] mt-1">
              Kelola kelompok belajar, pantau beban tugas, dan bagikan kode undangan.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleCopyInvite('RPL-24A')}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E4] hover:border-[#D96C4A] text-sm font-medium flex items-center gap-2 transition cursor-pointer"
            >
              {copiedCode === 'RPL-24A' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Kode Disalin (RPL-24A)</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#A8A29F]" />
                  <span>Salin Invite Code</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Workspace</span>
            </button>
          </div>
        </header>

        {/* KARTU RINGKASAN KHUSUS MOBILE (2 Kolom Sejajar: Deadline & Beban Kerja) */}
        <section className="grid grid-cols-2 gap-3 md:hidden">
          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#A8A29F]">Deadline</span>
              <Clock className="w-4 h-4 text-[#D96C4A]" />
            </div>
            <p className="text-lg font-bold mt-2">3 Tugas</p>
            <p className="text-[11px] text-[#A8A29F] mt-0.5">
              Terdekat: Besok 23:59
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#A8A29F]">Beban Kerja</span>
              <Scale className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="mt-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                Seimbang
              </span>
            </div>
            <div className="mt-2.5 w-full h-1.5 rounded-full bg-[#FAF8F6] overflow-hidden">
              <div className="w-3/4 h-full bg-[#D96C4A] rounded-full" />
            </div>
          </div>
        </section>

        {/* SECTION KELOMPOK BELAJAR AKTIF */}
        <section className="space-y-3">
          {/* Sub-header khusus Mobile */}
          <div className="flex md:hidden items-center justify-between">
            <h2 className="text-base font-bold">Kelompok Belajar Aktif</h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-1.5 rounded-full bg-[#F7B98D]/35 text-[#D96C4A] text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Buat Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workspaces.map((ws) => (
              <WorkspaceCard
                key={ws.id}
                title={ws.title}
                memberCount={ws.memberCount}
                subtitle={ws.subtitle}
                role={ws.role}
                inviteCode={ws.inviteCode}
                members={ws.members}
                isCopied={copiedCode === ws.inviteCode}
                onShareCode={handleCopyInvite}
              />
            ))}
          </div>
        </section>

        {/* GRID RINGKASAN 3 KOLOM KHUSUS DESKTOP */}
        <section className="hidden md:grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#A8A29F]">
                  Mendekati Deadline
                </span>
                <Clock className="w-4 h-4 text-[#D96C4A]" />
              </div>
              <h3 className="mt-2 font-bold text-base">
                Pengumpulan Sprint 2 & SRS
              </h3>
              <p className="text-xs text-[#A8A29F] mt-0.5">
                Tenggat: Kamis, 10 Des 2026
              </p>
            </div>

            <div className="mt-5">
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#A8A29F]">Progres Tim</span>
                <span>75%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#FAF8F6] overflow-hidden">
                <div className="w-3/4 h-full bg-[#D96C4A] rounded-full" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#A8A29F]">
                Distribusi Beban Kerja
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                Seimbang
              </span>
            </div>

            <div className="mt-6 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="font-medium">Devycha, Rega, Deni</span>
                <span className="text-[#A8A29F]">3 task / org</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Farhan, Fajar</span>
                <span className="text-[#A8A29F]">2 task / org</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#A8A29F]">
                  Sesi Belajar Terdekat
                </span>
                <Video className="w-4 h-4 text-[#D96C4A]" />
              </div>
              <h3 className="mt-2 font-bold text-base">
                Kamis, 16:00 – 18:00 WIB
              </h3>
              <p className="text-xs text-[#A8A29F] mt-0.5">
                Review ERD & API Smart Matcher
              </p>
            </div>

            <Link
              href="/schedule"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#D96C4A] hover:underline"
            >
              <span>Buka Schedule Matcher</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION BAWAH: TUGAS PRIORITAS SAYA & RESOURCE KELOMPOK */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tugas Prioritas Saya */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Tugas Prioritas Saya</h2>
              <Link
                href="/tasks"
                className="text-xs font-semibold text-[#D96C4A] hover:underline flex items-center gap-1"
              >
                <span>Lihat Kanban</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 md:p-6 divide-y divide-[#E7E5E4]">
              {urgentTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => {}}
                    className="mt-1 w-4 h-4 accent-[#D96C4A] rounded cursor-pointer shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-semibold transition ${
                        task.done
                          ? 'line-through text-[#A8A29F]'
                          : 'group-hover:text-[#D96C4A]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF8F6] border border-[#E7E5E4] text-[11px] font-medium text-[#3E2723]">
                          {task.group}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                            task.priority === 'Prioritas Tinggi'
                              ? 'bg-[#D96C4A]/15 text-[#D96C4A]'
                              : 'bg-[#F7B98D]/30 text-[#3E2723]'
                          }`}
                        >
                          {task.priority}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#A8A29F]">
                        {task.deadline}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Resource Kelompok & Study Room */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-base">Resource Kelompok</h2>
                <button className="px-3 py-1 rounded-full bg-[#FAF8F6] border border-[#E7E5E4] text-xs font-semibold text-[#3E2723] hover:border-[#D96C4A] cursor-pointer">
                  + Tambah
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 space-y-2.5">
                {[
                  'Dokumen SRS Kelompok 6 (Google Docs)',
                  'Desain Wireframe UI (Figma)',
                  'Repository GitHub StudySync',
                ].map((doc, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F6] hover:bg-[#F7B98D]/25 text-xs font-medium transition"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileText className="w-4 h-4 text-[#D96C4A] shrink-0" />
                      <span className="truncate">{doc}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#A8A29F] shrink-0 ml-2" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 space-y-3">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#F7B98D]/30 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#D96C4A]" />
                </div>
                <p className="text-xs text-[#A8A29F] leading-relaxed">
                  <span className="font-semibold text-[#3E2723]">Study Room:</span>{' '}
                  2 anggota sedang sesi fokus (18:20 tersisa)
                </p>
              </div>

              <button className="w-full py-2.5 rounded-xl bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-semibold transition cursor-pointer">
                Gabung Study Room
              </button>

              <a
                href="https://chat.whatsapp.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] hover:border-[#3E2723]/30 text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#3E2723]" />
                <span>Buka Grup Diskusi Eksternal (WhatsApp)</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Modal Buat Workspace Baru */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-6 w-full max-w-md">
            <h2 className="text-lg font-bold">Buat Workspace Baru</h2>
            <p className="text-xs text-[#A8A29F] mt-1">
              Kamu otomatis menjadi Group Admin untuk kelompok ini.
            </p>

            <form onSubmit={handleCreateWorkspace} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Nama Kelompok / Mata Kuliah
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pemrograman Web - Kelompok 2"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E5E4] text-sm focus:outline-none focus:border-[#D96C4A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Fokus Sprint / Topik (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Perancangan UI & Database"
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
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
                  Simpan Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}