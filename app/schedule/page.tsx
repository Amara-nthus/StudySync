'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Bell,
  Plus,
  Check,
} from 'lucide-react';
import Sidebar from '../../src/components/workspace/Sidebar';
import AvatarGroup from '../../src/components/workspace/AvatarGroup';

const teamMembers = [
  { name: 'Devycha Nurul' },
  { name: 'Rega Farel' },
  { name: 'Deni Rahman' },
  { name: 'Farhan Deryandra' },
  { name: 'Fajar Yusuf' },
];

const daysHeader = [
  { date: '07', day: 'Sen' },
  { date: '08', day: 'Sel' },
  { date: '09', day: 'Rab' },
  { date: '10', day: 'Kam', highlight: true },
  { date: '11', day: 'Jum' },
  { date: '12', day: 'Sab' },
];

export default function ScheduleMatcherPage() {
  const [viewMode, setViewMode] = useState<'Harian' | 'Mingguan' | 'Bulanan'>('Mingguan');
  const [selectedDay, setSelectedDay] = useState('Kam');
  const [confirmedSlot, setConfirmedSlot] = useState<string | null>(null);

  // State slot ketersediaan user (interaktif saat diklik di mobile maupun desktop)
  const [mySlots, setMySlots] = useState<Record<string, boolean>>({
    'Kam-16:00': true,
    'Jum-13:30': false,
  });

  const [agendas, setAgendas] = useState([
    { id: 1, text: 'Review ERD & Skema Database', done: false },
    { id: 2, text: 'Sinkronisasi Jadwal Kuliah', done: true },
  ]);

  const toggleSlot = (key: string) => {
    setMySlots((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAgenda = (id: number) => {
    setAgendas((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleConfirmSchedule = (slotLabel: string) => {
    setConfirmedSlot(slotLabel);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F6] flex flex-col md:flex-row text-[#3E2723]">
      <Sidebar />

      <main className="flex-1 p-5 pb-24 md:p-8 md:pb-10 max-w-7xl w-full mx-auto space-y-6">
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
              <h1 className="text-2xl font-bold">Jadwal Pintar</h1>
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
        <div className="hidden md:block space-y-5">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-bold">StudySync</span>
              <span className="text-[#A8A29F]">•</span>
              <span className="text-[#A8A29F]">Informatika 2024 - Proyek RPL</span>
            </div>

            {/* Segmented Tab Harian / Mingguan / Bulanan */}
            <div className="bg-white border border-[#E7E5E4] rounded-full p-1 flex items-center gap-1">
              {(['Harian', 'Mingguan', 'Bulanan'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    viewMode === mode
                      ? 'bg-[#3E2723] text-white'
                      : 'text-[#A8A29F] hover:text-[#3E2723]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button className="w-9 h-9 rounded-full bg-white border border-[#E7E5E4] flex items-center justify-center text-[#3E2723] hover:border-[#D96C4A] cursor-pointer">
                <Bell className="w-4 h-4" />
              </button>
              <Link
                href="/profile"
                className="w-9 h-9 rounded-full bg-[#F7B98D] font-bold text-xs flex items-center justify-center"
              >
                DN
              </Link>
            </div>
          </div>

          {/* Page Title & Metrics */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Jadwal Pintar</h1>
              <p className="text-sm text-[#A8A29F] mt-0.5">
                Klik slot waktu kosong untuk mencocokkan jadwal belajar seluruh anggota.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div>
                <p className="text-[11px] text-[#A8A29F]">Kecocokan Terbaik</p>
                <p className="text-xl font-bold">
                  100% <span className="text-xs font-normal text-[#A8A29F]">cocok</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#A8A29F]">Anggota Siap</p>
                <p className="text-xl font-bold">
                  5 <span className="text-xs font-normal text-[#A8A29F]">orang</span>
                </p>
              </div>
              <button
                onClick={() => handleConfirmSchedule('Kamis, 16:00 – 18:00 WIB')}
                className="px-5 py-2.5 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tetapkan Jadwal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Banner Konfirmasi jika Jadwal Ditetapkan */}
        {confirmedSlot && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Jadwal belajar kelompok berhasil ditetapkan: {confirmedSlot}
            </span>
            <button
              onClick={() => setConfirmedSlot(null)}
              className="text-emerald-700 underline ml-4 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* ==================== KONTEN KHUSUS MOBILE (Sesuai Tab 2: Schedule) ==================== */}
        <div className="md:hidden space-y-5">
          {/* Kartu Input Ketersediaan Waktu */}
          <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-bold">Input Ketersediaan Waktu</h2>
                <p className="text-xs text-[#A8A29F]">
                  Pilih slot jam kosongmu minggu ini
                </p>
              </div>
              <CalendarIcon className="w-5 h-5 text-[#D96C4A]" />
            </div>

            {/* Pilihan Hari Sen - Jum */}
            <div className="grid grid-cols-5 gap-2">
              {['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].map((day) => {
                const active = selectedDay === day;
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-[#D96C4A] text-white'
                        : day === 'Jum'
                        ? 'bg-[#F7B98D]/35 text-[#D96C4A]'
                        : 'bg-[#FAF8F6] text-[#3E2723]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Grid 2x2 Slot Jam */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4]/60">
                <p className="text-xs font-bold text-[#A8A29F]">09:00 – 11:00</p>
                <p className="text-[11px] text-[#A8A29F] mt-0.5">Kelas Pagi</p>
              </div>

              <button
                type="button"
                onClick={() => toggleSlot('Jum-13:30')}
                className="p-3 rounded-xl bg-[#F7B98D]/30 border border-[#F7B98D] text-left cursor-pointer"
              >
                <p className="text-xs font-bold text-[#D96C4A]">13:30 – 15:00</p>
                <p className="text-[11px] text-[#D96C4A] mt-0.5">
                  {mySlots['Jum-13:30'] ? 'Kosong (Dipilih)' : 'Tersedia'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => toggleSlot('Kam-16:00')}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  mySlots['Kam-16:00']
                    ? 'bg-[#F7B98D]/30 border-[#D96C4A]'
                    : 'bg-[#FAF8F6] border-[#E7E5E4]'
                }`}
              >
                <p className="text-xs font-bold text-[#D96C4A]">16:00 – 18:00</p>
                <p className="text-[11px] text-[#D96C4A] mt-0.5">
                  {mySlots['Kam-16:00'] ? 'Kosong (Dipilih)' : 'Klik untuk pilih'}
                </p>
              </button>

              <div className="p-3 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4]/60">
                <p className="text-xs font-bold">19:30 – 21:00</p>
                <p className="text-[11px] text-[#A8A29F] mt-0.5">Opsional</p>
              </div>
            </div>
          </div>

          {/* Section Smart Schedule Matcher */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Smart Schedule Matcher</h2>
              <span className="text-xs text-[#A8A29F]">5 anggota</span>
            </div>

            {/* Rekomendasi Terbaik 100% */}
            <div className="bg-white rounded-2xl border-2 border-[#F7B98D] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  100% Cocok
                </span>
                <span className="text-xs font-semibold text-[#D96C4A]">
                  Rekomendasi Terbaik
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold">Kamis, 16:00 – 18:00 WIB</h3>
                <p className="text-xs text-[#A8A29F] mt-0.5">
                  Semua 5 anggota tersedia untuk sesi belajar.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <AvatarGroup members={teamMembers} />
                <span className="text-[11px] text-[#A8A29F] truncate">
                  Devycha, Rega, Deni, Farhan, Fajar
                </span>
              </div>

              <button
                onClick={() => handleConfirmSchedule('Kamis, 16:00 – 18:00 WIB')}
                className="w-full py-3 rounded-xl bg-[#D96C4A] hover:bg-[#c55d3d] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Tetapkan Jadwal Belajar</span>
              </button>
            </div>

            {/* Opsi Alternatif 80% */}
            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F7B98D]/35 text-[#D96C4A] text-xs font-bold">
                  80% Cocok
                </span>
                <span className="text-xs text-[#A8A29F]">Opsi Alternatif</span>
              </div>

              <div>
                <h3 className="text-sm font-bold">Jumat, 13:30 – 15:00 WIB</h3>
                <p className="text-xs text-[#A8A29F] mt-0.5">
                  4 dari 5 anggota luang (Fajar praktikum).
                </p>
              </div>

              <AvatarGroup members={teamMembers.slice(0, 4)} />
            </div>
          </div>
        </div>

        {/* ==================== KONTEN KHUSUS DESKTOP (Sesuai Web — Schedule Matcher) ==================== */}
        <div className="hidden md:grid md:grid-cols-12 gap-5 items-start">
          {/* Kolom Kiri (4 kolom): Mini Kalender, Rekomendasi Slot, Agenda Belajar */}
          <div className="md:col-span-4 space-y-4">
            {/* Mini Kalender Desember 2026 */}
            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-sm">Desember 2026</h2>
                <div className="flex gap-1">
                  <button className="w-6 h-6 rounded-full border border-[#E7E5E4] flex items-center justify-center text-[#A8A29F] hover:text-[#3E2723] cursor-pointer">
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button className="w-6 h-6 rounded-full border border-[#E7E5E4] flex items-center justify-center text-[#A8A29F] hover:text-[#3E2723] cursor-pointer">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 text-center text-[11px] text-[#A8A29F] mb-2">
                {['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg'].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>

              <div className="grid grid-cols-7 text-center text-xs gap-y-2">
                {['30', '1', '2', '3', '4', '5', '6'].map((n, i) => (
                  <span key={i} className="py-1 text-[#A8A29F]">
                    {n}
                  </span>
                ))}
                {['7', '8', '9', '10', '11', '12', '13'].map((n) => (
                  <span
                    key={n}
                    className={`py-1 rounded-lg font-semibold ${
                      n === '10'
                        ? 'bg-[#D96C4A] text-white'
                        : ['7', '8', '9', '11'].includes(n)
                        ? 'bg-[#F7B98D]/25 text-[#3E2723]'
                        : 'text-[#3E2723]'
                    }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            {/* Rekomendasi Slot */}
            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-sm">Rekomendasi Slot</h2>
                <span className="text-[11px] text-[#A8A29F]">Smart Matcher</span>
              </div>

              <div
                onClick={() => handleConfirmSchedule('Kamis, 16:00 – 18:00 WIB')}
                className="p-3.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex items-center justify-between cursor-pointer hover:border-[#D96C4A] transition"
              >
                <div>
                  <p className="text-xs font-bold">Kamis, 16:00 – 18:00</p>
                  <p className="text-[11px] text-[#A8A29F] mt-0.5">
                    Semua 5 anggota tersedia
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                  100%
                </span>
              </div>

              <div
                onClick={() => handleConfirmSchedule('Jumat, 13:30 – 15:00 WIB')}
                className="p-3.5 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] flex items-center justify-between cursor-pointer hover:border-[#D96C4A] transition"
              >
                <div>
                  <p className="text-xs font-bold">Jumat, 13:30 – 15:00</p>
                  <p className="text-[11px] text-[#A8A29F] mt-0.5">
                    4 dari 5 anggota luang
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F7B98D]/40 text-[#D96C4A] text-[11px] font-bold">
                  80%
                </span>
              </div>
            </div>

            {/* Agenda Belajar */}
            <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-sm">Agenda Belajar</h2>
                <span className="text-[11px] text-[#A8A29F]">Checklist</span>
              </div>

              <div className="space-y-2.5">
                {agendas.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggleAgenda(item.id)}
                    className="flex items-center gap-2.5 text-xs cursor-pointer"
                  >
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                        item.done
                          ? 'bg-[#D96C4A] border-[#D96C4A] text-white'
                          : 'border-[#E7E5E4]'
                      }`}
                    >
                      {item.done && <Check className="w-2.5 h-2.5" />}
                    </div>
                    <span
                      className={
                        item.done ? 'line-through text-[#A8A29F]' : 'font-medium'
                      }
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan (8 kolom): Grid Jadwal Mingguan */}
          <div className="md:col-span-8 bg-white rounded-2xl border border-[#E7E5E4] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">07 – 12 Desember 2026</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold underline mr-2 cursor-pointer">
                  Hari Ini
                </span>
                <button className="w-7 h-7 rounded-full border border-[#E7E5E4] flex items-center justify-center text-[#A8A29F] hover:text-[#3E2723] cursor-pointer">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-7 h-7 rounded-full border border-[#E7E5E4] flex items-center justify-center text-[#A8A29F] hover:text-[#3E2723] cursor-pointer">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Header Kolom Hari */}
            <div className="grid grid-cols-7 gap-2.5 text-center items-center">
              <span className="text-[11px] font-semibold text-[#A8A29F] text-left">
                WIB
              </span>
              {daysHeader.map((d) => (
                <div
                  key={d.date}
                  className={`py-2 rounded-xl ${
                    d.highlight ? 'bg-[#F7B98D]/30 text-[#D96C4A]' : ''
                  }`}
                >
                  <p className="text-sm font-bold">{d.date}</p>
                  <p className="text-[11px] text-[#A8A29F]">{d.day}</p>
                </div>
              ))}
            </div>

            {/* Baris Jam 09:00 */}
            <div className="grid grid-cols-7 gap-2.5 items-stretch">
              <span className="text-xs text-[#A8A29F] pt-2">09:00</span>
              <div className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex flex-col justify-between">
                <span className="text-xs font-bold">Kelas RPL</span>
                <span className="text-[10px] text-[#A8A29F]">09 - 11</span>
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex flex-col justify-between">
                <span className="text-xs font-bold">Riset OAuth</span>
                <span className="text-[10px] text-[#A8A29F]">09 - 10</span>
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex flex-col justify-between">
                <span className="text-xs font-bold">Basis Data</span>
                <span className="text-[10px] text-[#A8A29F]">09 - 11</span>
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
            </div>

            {/* Baris Jam 13:30 */}
            <div className="grid grid-cols-7 gap-2.5 items-stretch">
              <span className="text-xs text-[#A8A29F] pt-2">13:30</span>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex flex-col justify-between">
                <span className="text-xs font-bold">Sync UI</span>
                <span className="text-[10px] text-[#A8A29F]">13:30 - 15</span>
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div
                onClick={() => handleConfirmSchedule('Jumat, 13:30 – 15:00 WIB')}
                className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/65 border border-[#D96C4A]/40 flex flex-col justify-between cursor-pointer hover:opacity-95 transition"
              >
                <span className="text-xs font-bold">80% Cocok</span>
                <div className="scale-75 origin-bottom-left">
                  <AvatarGroup members={teamMembers.slice(0, 3)} />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
            </div>

            {/* Baris Jam 16:00 */}
            <div className="grid grid-cols-7 gap-2.5 items-stretch">
              <span className="text-xs text-[#A8A29F] pt-2">16:00</span>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex flex-col justify-between">
                <span className="text-xs font-bold">API Matcher</span>
                <span className="text-[10px] text-[#A8A29F]">16 - 17</span>
              </div>
              <div
                onClick={() => handleConfirmSchedule('Kamis, 16:00 – 18:00 WIB')}
                className="h-24 p-2.5 rounded-xl bg-[#D96C4A] text-white flex flex-col justify-between cursor-pointer hover:bg-[#c55d3d] transition shadow-sm"
              >
                <div>
                  <p className="text-[11px] font-bold leading-tight">100% Cocok</p>
                  <p className="text-[10px] opacity-90">16 - 18 WIB</p>
                </div>
                <div className="scale-75 origin-bottom-left">
                  <AvatarGroup members={teamMembers} />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F6]" />
              <div className="h-24 p-2.5 rounded-xl bg-[#F7B98D]/25 border border-[#F7B98D] flex flex-col justify-between">
                <span className="text-xs font-bold">Sprint Demo</span>
                <span className="text-[10px] text-[#A8A29F]">16 - 17</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}