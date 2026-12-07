'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  SlidersHorizontal,
  Bell,
  Building2,
  Users,
  FolderOpen,
  Zap,
  Shield,
  Lock,
  LogOut,
  ChevronRight,
  Pencil,
  Upload,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import Sidebar from '../../src/components/workspace/Sidebar';

const desktopSubMenus = {
  akun: [
    { id: 'profil', label: 'Profil', icon: User },
    { id: 'preferensi', label: 'Preferensi', icon: SlidersHorizontal },
    { id: 'notifikasi', label: 'Notifikasi', icon: Bell },
  ],
  workspace: [
    { id: 'umum', label: 'Umum', icon: Building2 },
    { id: 'anggota', label: 'Anggota', icon: Users },
    { id: 'grup', label: 'Grup Belajar', icon: FolderOpen },
    { id: 'google', label: 'Integrasi Google', icon: Zap },
  ],
};

export default function ProfilePage() {
  const router = useRouter();
  const [activeSubMenu, setActiveSubMenu] = useState('profil');
  const [isMobileEditing, setIsMobileEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // State data profil mahasiswa
  const [fullName, setFullName] = useState('Devycha Nurul Azizah');
  const [nimJurusan, setNimJurusan] = useState('20250801216 • Teknik Informatika');
  const [email, setEmail] = useState('devycha.nurul@student.esaunggul.ac.id');
  const [bio, setBio] = useState(
    'Mahasiswi Teknik Informatika semester 3. Aktif di kelompok Proyek RPL & Basis Data, biasanya tersedia untuk diskusi sore hari.'
  );

  const initials = fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    setIsMobileEditing(false);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] flex flex-col md:flex-row text-[#3E2723]">
      <Sidebar />

      <main className="flex-1 p-5 pb-28 md:p-0 max-w-7xl w-full mx-auto">
        {/* Notifikasi Berhasil Simpan */}
        {savedNotice && (
          <div className="md:mx-8 md:mt-6 mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Perubahan profil berhasil disimpan!</span>
          </div>
        )}

        {/* ==================== TAMPILAN KHUSUS MOBILE (Sesuai Tab 4: Profile) ==================== */}
        <div className="md:hidden space-y-5">
          {/* Header Logo Mobile */}
          <header className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#D96C4A] flex items-center justify-center">
                <Image
                  src="/images/logo-studysync.png"
                  alt="StudySync"
                  width={14}
                  height={14}
                  className="object-contain"
                />
              </div>
              <span className="text-sm font-bold">StudySync</span>
            </div>
            <h1 className="text-2xl font-bold pt-1">Profile</h1>
          </header>

          {/* Kartu Profil Utama */}
          <div className="bg-white rounded-3xl border border-[#E7E5E4] p-6 text-center space-y-3">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#F7B98D] border-4 border-[#FAF8F6] shadow-sm flex items-center justify-center text-xl font-bold text-[#3E2723]">
              {initials}
            </div>

            <div>
              <h2 className="text-lg font-bold">{fullName}</h2>
              <p className="text-xs text-[#A8A29F] mt-0.5">{email}</p>
              <p className="text-xs text-[#A8A29F] mt-1">{nimJurusan}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileEditing(!isMobileEditing)}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-semibold inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{isMobileEditing ? 'Tutup Form Edit' : 'Edit Profil'}</span>
            </button>

            {/* Form Edit Inline saat tombol Edit Profil ditekan di Mobile */}
            {isMobileEditing && (
              <form
                onSubmit={handleSave}
                className="pt-4 mt-4 border-t border-[#E7E5E4] text-left space-y-3"
              >
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E7E5E4] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    NIM & Jurusan
                  </label>
                  <input
                    type="text"
                    value={nimJurusan}
                    onChange={(e) => setNimJurusan(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E7E5E4] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Bio Singkat
                  </label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E7E5E4] text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#3E2723] text-white text-xs font-semibold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </form>
            )}
          </div>

          {/* Grup Menu 1 */}
          <div className="bg-white rounded-2xl border border-[#E7E5E4] divide-y divide-[#E7E5E4]">
            {[
              { label: 'Preferensi', icon: SlidersHorizontal },
              { label: 'Integrasi Google', icon: Calendar },
              { label: 'Notifikasi', icon: Bell },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-semibold hover:bg-[#FAF8F6] transition cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#3E2723]" />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#A8A29F]" />
                </button>
              );
            })}
          </div>

          {/* Grup Menu 2 */}
          <div className="bg-white rounded-2xl border border-[#E7E5E4] divide-y divide-[#E7E5E4]">
            {[
              { label: 'Keamanan Akun', icon: Shield },
              { label: 'Ubah Kata Sandi', icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-semibold hover:bg-[#FAF8F6] transition cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#3E2723]" />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#A8A29F]" />
                </button>
              );
            })}

            <Link
              href="/login"
              className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-semibold text-[#D96C4A] hover:bg-[#FAF8F6] transition"
            >
              <span className="flex items-center gap-3">
                <LogOut className="w-4 h-4" />
                <span>Keluar dari Akun</span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#A8A29F]" />
            </Link>
          </div>
        </div>

        {/* ==================== TAMPILAN KHUSUS DESKTOP (Sesuai Web — Profile) ==================== */}
        <div className="hidden md:grid md:grid-cols-12 min-h-screen">
          {/* Sub-Sidebar Kiri Pengaturan */}
          <div className="md:col-span-3 border-r border-[#E7E5E4] bg-[#FAF8F6] p-6 space-y-6">
            {/* Ringkasan User */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F7B98D] font-bold text-xs flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{fullName}</p>
                <p className="text-[11px] text-[#A8A29F]">20250801216</p>
              </div>
            </div>

            {/* Kelompok Menu: Akun Anda */}
            <div className="space-y-1">
              <p className="px-3 text-[11px] font-semibold text-[#A8A29F] mb-2">
                Akun Anda
              </p>
              {desktopSubMenus.akun.map((item) => {
                const Icon = item.icon;
                const active = activeSubMenu === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSubMenu(item.id)}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition cursor-pointer ${
                      active
                        ? 'bg-[#F7B98D]/30 text-[#D96C4A]'
                        : 'text-[#3E2723]/80 hover:bg-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Kelompok Menu: Workspace */}
            <div className="space-y-1">
              <p className="px-3 text-[11px] font-semibold text-[#A8A29F] mb-2">
                Workspace
              </p>
              {desktopSubMenus.workspace.map((item) => {
                const Icon = item.icon;
                const active = activeSubMenu === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSubMenu(item.id)}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition cursor-pointer ${
                      active
                        ? 'bg-[#F7B98D]/30 text-[#D96C4A]'
                        : 'text-[#3E2723]/80 hover:bg-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel Konten Kanan: Form Akun */}
          <form
            onSubmit={handleSave}
            className="md:col-span-9 bg-white p-8 flex flex-col justify-between"
          >
            <div className="max-w-3xl space-y-6">
              <h1 className="text-xl font-bold">Akun</h1>

              {/* Foto Profil */}
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-[#F7B98D] text-lg font-bold flex items-center justify-center shrink-0">
                  {initials}
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold">Foto Profil</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="px-3.5 py-1.5 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Unggah Foto</span>
                    </button>
                    <button
                      type="button"
                      className="px-3.5 py-1.5 rounded-full border border-[#E7E5E4] hover:bg-[#FAF8F6] text-xs font-semibold transition cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                  <p className="text-[11px] text-[#A8A29F]">
                    Mendukung PNG dan JPG maksimal 10MB
                  </p>
                </div>
              </div>

              {/* Nama Lengkap & NIM */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] text-xs font-medium focus:outline-none focus:border-[#D96C4A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    NIM & Jurusan
                  </label>
                  <input
                    type="text"
                    value={nimJurusan}
                    onChange={(e) => setNimJurusan(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] text-xs font-medium focus:outline-none focus:border-[#D96C4A]"
                  />
                </div>
              </div>

              {/* Email Mahasiswa */}
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Email Mahasiswa
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] text-xs font-medium focus:outline-none focus:border-[#D96C4A]"
                  />
                  <button
                    type="button"
                    className="px-4 py-2.5 rounded-full border border-[#E7E5E4] hover:bg-[#FAF8F6] text-xs font-semibold transition cursor-pointer"
                  >
                    Ubah Email
                  </button>
                </div>
                <p className="text-[11px] text-[#A8A29F] mt-1.5">
                  Digunakan untuk masuk ke akun StudySync Anda
                </p>
              </div>

              {/* Bio Singkat */}
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Bio Singkat
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] text-xs font-medium leading-relaxed focus:outline-none focus:border-[#D96C4A]"
                />
              </div>
            </div>

            {/* Footer Kata Sandi & Tombol Simpan */}
            <div className="max-w-3xl pt-6 mt-8 border-t border-[#E7E5E4] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold">Kata Sandi</p>
                  <p className="text-[11px] text-[#A8A29F] mt-0.5">
                    Masuk menggunakan kata sandi selain Google OAuth
                  </p>
                </div>
                <button
                  type="button"
                  className="px-4 py-2 rounded-full border border-[#E7E5E4] hover:bg-[#FAF8F6] text-xs font-semibold transition cursor-pointer"
                >
                  Ubah Sandi
                </button>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => router.push('/')}
                  className="px-5 py-2 rounded-full border border-[#E7E5E4] hover:bg-[#FAF8F6] text-xs font-semibold transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-semibold transition cursor-pointer"
                >
                  Simpan
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}