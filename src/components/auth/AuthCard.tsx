import Image from 'next/image';
import { Mail, GraduationCap } from 'lucide-react';

interface AuthCardProps {
  onGoogleLogin: () => void;
  onEmailMode: () => void;
}

export default function AuthCard({ onGoogleLogin, onEmailMode }: AuthCardProps) {
  return (
    <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#E7E5E4] px-8 pt-12 pb-8 shadow-sm text-center">
      {/* Logo lingkaran menonjol di atas card */}
      <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#D96C4A] flex items-center justify-center shadow-md">
          <Image
            src="/images/app_logo.png"
            alt="StudySync"
            width={60}
            height={60}
            className="object-contain"
          />
      </div>

      <h1 className="text-2xl font-bold text-[#3E2723]">
        Selamat Datang di Study<span className="text-[#D96C4A]">Sync</span>
      </h1>
      <p className="mt-2 text-sm text-[#A8A29F]">
        Sinkronisasi jadwal & tugas kelompok tanpa drama.
      </p>

      <button
        onClick={onGoogleLogin}
        className="mt-6 w-full py-3.5 px-6 rounded-full bg-[#D96C4A] hover:bg-[#c55d3d] text-white font-semibold text-sm transition cursor-pointer"
      >
        Masuk dengan Google
      </button>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#E7E5E4]" />
        <span className="text-xs text-[#A8A29F]">atau lanjutkan dengan</span>
        <div className="h-px flex-1 bg-[#E7E5E4]" />
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={onEmailMode}
          aria-label="Login dengan Email"
          className="w-11 h-11 rounded-full bg-[#FAF8F6] hover:bg-[#F7B98D]/30 flex items-center justify-center text-[#3E2723] transition cursor-pointer"
        >
          <Mail className="w-4 h-4" />
        </button>
        <button
          onClick={onGoogleLogin}
          aria-label="Login dengan Google"
          className="w-11 h-11 rounded-full bg-[#FAF8F6] hover:bg-[#F7B98D]/30 flex items-center justify-center font-bold text-sm text-[#3E2723] transition cursor-pointer"
        >
          G
        </button>
        <button
          onClick={onEmailMode}
          aria-label="Login dengan Akun Kampus"
          className="w-11 h-11 rounded-full bg-[#FAF8F6] hover:bg-[#F7B98D]/30 flex items-center justify-center text-[#3E2723] transition cursor-pointer"
        >
          <GraduationCap className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-6 text-xs text-[#A8A29F]">
        Belum punya akun?{' '}
        <button onClick={onEmailMode} className="font-semibold text-[#3E2723] hover:underline">
          Daftar
        </button>
      </p>
    </div>
  );
}