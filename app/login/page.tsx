'use client';

import { useRouter } from 'next/navigation';
import AuthCard from '../../src/components/auth/AuthCard';
import AvatarGroup from '../../src/components/workspace/AvatarGroup';

const previewMembers = [
  { name: 'Devycha Nurul' },
  { name: 'Rega Farel' },
  { name: 'Deni Rahman' },
  { name: 'Farhan Deryandra' },
];

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/');
  };

  return (
    <main className="min-h-screen bg-[#FAF8F6] p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-6xl bg-white rounded-3xl border border-[#E7E5E4] p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Kolom Kiri: Form Login */}
        <div className="flex items-center justify-center py-10 px-4">
          <AuthCard onGoogleLogin={handleLogin} onEmailMode={handleLogin} />
        </div>

        {/* Kolom Kanan: Panel Banner & Preview UI */}
        <div className="hidden lg:flex flex-col justify-between h-full min-h-[560px] rounded-2xl bg-gradient-to-br from-[#FAF8F6] via-[#F7B98D]/30 to-[#F7B98D]/60 p-8 border border-[#E7E5E4]/60">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold text-[#3E2723] leading-tight">
              Atur Jadwal & Tugas Tim Lebih Mudah
            </h2>
            <p className="mt-3 text-sm text-[#3E2723]/70 leading-relaxed">
              Temukan waktu kosong seluruh anggota secara otomatis dan pantau
              progres tugas kuliah dalam satu workspace hangat.
            </p>
          </div>

          {/* Mini Preview Window */}
          <div className="bg-white/95 backdrop-blur rounded-2xl border border-[#E7E5E4] p-4 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E7E5E4]">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D96C4A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F7B98D]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
              </div>
              <span className="text-xs font-medium text-[#A8A29F]">
                StudySync Workspace
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4]">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-semibold">
                    100% Cocok
                  </span>
                  <span className="text-[11px] text-[#A8A29F]">Smart Matcher</span>
                </div>
                <p className="mt-2 text-xs font-bold text-[#3E2723]">
                  Kamis, 16:00 - 18:00 WIB
                </p>
                <div className="mt-2.5">
                  <AvatarGroup members={previewMembers} />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8F6] border border-[#E7E5E4] flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-[#D96C4A]/15 text-[#D96C4A] text-[11px] font-semibold">
                    Prioritas Tinggi
                  </span>
                  <span className="text-[11px] font-semibold text-[#3E2723]">3/4</span>
                </div>
                <p className="mt-2 text-xs font-bold text-[#3E2723]">
                  Membuat ERD & Skema DB
                </p>
                <div className="mt-3 w-full h-1.5 rounded-full bg-[#E7E5E4] overflow-hidden">
                  <div className="w-3/4 h-full bg-[#D96C4A] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}