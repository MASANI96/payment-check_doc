import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SECTIONS } from '../data/proposalData';

interface HeaderNavProps {
  activeSectionId: string;
  onNavigate: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  progressRatio: number;
}

export function HeaderNav({
  activeSectionId,
  onNavigate,
  onPrev,
  onNext,
  canPrev,
  canNext,
  progressRatio,
}: HeaderNavProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-[2px] border-b border-[#E2E8F0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Title + subtle context label */}
        <button
          type="button"
          onClick={() => onNavigate(SECTIONS[0].id)}
          className="flex items-baseline gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 rounded-sm cursor-pointer"
        >
          <span className="text-[14px] sm:text-[15px] font-semibold text-[#1E293B] tracking-tight">
            支払業務の可視化と改善のご提案
          </span>
          <span className="hidden xl:inline text-[11px] font-normal text-[#64748B]">
            初回お打ち合わせ資料
          </span>
        </button>

        {/* Center: Thin section index nav */}
        <nav
          aria-label="資料の目次"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5 overflow-x-auto no-scrollbar"
        >
          {SECTIONS.map((sec) => {
            const isActive = sec.id === activeSectionId;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`relative px-2 py-1.5 text-[12px] whitespace-nowrap shrink-0 rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                  isActive
                    ? 'text-[#1D4E89] font-semibold bg-[#EEF3F9]'
                    : 'text-[#64748B] font-normal hover:text-[#1E293B] hover:bg-[#F5F7FA]'
                }`}
              >
                <span className="tabular-nums mr-0.5">{sec.num}.</span>
                {sec.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Presentation prev / next controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            title="前のセクションへ（PageUp / Alt+←）"
            className="inline-flex items-center gap-0.5 px-2.5 py-1.5 text-[12px] font-medium text-[#475569] bg-white border border-[#E2E8F0] rounded-md hover:bg-[#F5F7FA] hover:text-[#1E293B] disabled:opacity-35 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>前へ</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            title="次のセクションへ（PageDown / Alt+→）"
            className="inline-flex items-center gap-0.5 px-2.5 py-1.5 text-[12px] font-medium text-white bg-[#1D4E89] border border-[#1D4E89] rounded-md hover:bg-[#163C6B] disabled:opacity-35 disabled:hover:bg-[#1D4E89] disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <span>次へ</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Subtle reading progress indicator */}
      <div className="h-[2px] w-full bg-[#F1F5F9] overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#1D4E89] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progressRatio))})` }}
        />
      </div>
    </header>
  );
}
