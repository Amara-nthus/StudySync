import { Share2, Check } from 'lucide-react';
import AvatarGroup from './AvatarGroup';

interface WorkspaceCardProps {
  title: string;
  memberCount: number;
  subtitle: string;
  role: 'Group Admin' | 'Member';
  inviteCode: string;
  members: { name: string; avatarUrl?: string }[];
  isCopied?: boolean;
  onShareCode?: (code: string) => void;
  onClick?: () => void;
}

export default function WorkspaceCard({
  title,
  memberCount,
  subtitle,
  role,
  inviteCode,
  members,
  isCopied = false,
  onShareCode,
  onClick,
}: WorkspaceCardProps) {
  const isAdmin = role === 'Group Admin';

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border border-[#E7E5E4] p-5 hover:border-[#D96C4A]/50 transition cursor-pointer flex flex-col justify-between gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base md:text-lg font-bold text-[#3E2723] leading-snug">
            {title}
          </h3>
          <p className="text-xs text-[#A8A29F] mt-1">
            {memberCount} anggota aktif • {subtitle}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${
            isAdmin
              ? 'bg-[#D96C4A] text-white'
              : 'bg-[#F7B98D]/40 text-[#3E2723]'
          }`}
        >
          {role}
        </span>
      </div>

      <div className="flex items-center justify-between pt-1">
        <AvatarGroup members={members} />
        <span className="px-3 py-1 rounded-lg bg-[#FAF8F6] border border-[#E7E5E4] text-xs font-mono font-semibold text-[#3E2723]">
          {inviteCode}
        </span>
      </div>

      {/* Tombol Bagikan Invite Code di dalam kartu (sesuai UI Mobile untuk Group Admin) */}
      {isAdmin && onShareCode && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onShareCode(inviteCode);
          }}
          className="w-full py-2.5 rounded-xl bg-[#FAF8F6] hover:bg-[#F7B98D]/25 border border-[#E7E5E4] text-xs font-semibold text-[#3E2723] flex items-center justify-center gap-2 transition cursor-pointer"
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700">Kode {inviteCode} Disalin!</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#3E2723]" />
              <span>Bagikan Invite Code</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}