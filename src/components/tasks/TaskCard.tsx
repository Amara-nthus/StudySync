import { CheckCircle2, ChevronRight } from 'lucide-react';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  priority: 'Prioritas Tinggi' | 'Sedang' | 'Selesai';
  dueDate: string;
  assignee: string;
  subtasksDone?: number;
  subtasksTotal?: number;
  status: 'To-Do' | 'In Progress' | 'Done';
}

interface TaskCardProps {
  task: TaskItem;
  onAdvanceStatus: (id: string) => void;
}

export default function TaskCard({ task, onAdvanceStatus }: TaskCardProps) {
  const isDone = task.status === 'Done';
  const initials = task.assignee
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const progressPercent =
    task.subtasksTotal && task.subtasksTotal > 0
      ? Math.round(((task.subtasksDone || 0) / task.subtasksTotal) * 100)
      : 0;

  return (
    <div className="bg-white rounded-2xl border border-[#E7E5E4] p-4 md:p-5 hover:border-[#D96C4A]/50 transition space-y-3.5">
      {/* Baris Atas: Badge Prioritas & Tanggal */}
      <div className="flex items-center justify-between gap-2">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
            isDone
              ? 'bg-emerald-100 text-emerald-700'
              : task.priority === 'Prioritas Tinggi'
              ? 'bg-[#D96C4A]/15 text-[#D96C4A]'
              : 'bg-[#F7B98D]/35 text-[#3E2723]'
          }`}
        >
          {isDone ? 'Selesai' : task.priority}
        </span>

        <span className="text-xs text-[#A8A29F]">{task.dueDate}</span>
      </div>

      {/* Judul & Deskripsi */}
      <div>
        <h3 className="text-sm md:text-base font-bold text-[#3E2723] leading-snug">
          {task.title}
        </h3>
        <p className="text-xs text-[#A8A29F] mt-1 leading-relaxed">
          {task.description}
        </p>
      </div>

      {/* Progress Subtask (jika ada dan belum Done) */}
      {!isDone && task.subtasksTotal && task.subtasksTotal > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#A8A29F]">Progress Subtask</span>
            <span className="font-bold text-[#3E2723]">
              {task.subtasksDone}/{task.subtasksTotal} Selesai
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#FAF8F6] overflow-hidden">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full bg-[#D96C4A] rounded-full transition-all"
            />
          </div>
        </div>
      )}

      {/* Footer Kartu: Assignee & Aksi Pindah Status */}
      <div className="pt-1 border-t border-[#E7E5E4]/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#F7B98D] text-[#3E2723] text-[10px] font-bold flex items-center justify-center">
            {initials}
          </div>
          <span className="text-xs font-medium text-[#3E2723]">
            {task.assignee}
          </span>
        </div>

        {isDone ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        ) : (
          <button
            type="button"
            onClick={() => onAdvanceStatus(task.id)}
            title="Pindahkan ke tahap berikutnya"
            className="text-xs font-semibold text-[#A8A29F] hover:text-[#D96C4A] flex items-center gap-0.5 transition cursor-pointer"
          >
            <span className="hidden sm:inline text-[11px]">Lanjut</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}