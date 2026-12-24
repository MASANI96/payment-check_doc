import { DISCUSSION_POINTS } from '../data/proposalData';

export function ClosingSection() {
  return (
    <>
      <section
        id="closing"
        className="py-20 sm:py-24 px-5 sm:px-8 bg-[#FFFFFF]"
      >
        <div className="max-w-[1120px] mx-auto">
          <div className="max-w-[740px] mb-10">
            <p className="text-[12px] font-semibold text-[#1D4E89] tracking-wide mb-2 tabular-nums">
              07 / 認識合わせのテーマ
            </p>
            <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E293B] tracking-tight text-balance">
              本日ご確認いただきたいこと
            </h2>
            <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
              ご回答を入力いただくものではなく、お打ち合わせの中で気軽にお話しできればと考えている3つの論点です。
            </p>
          </div>

          {/* 3 Calm Discussion Starter Cards (No inputs, no checkboxes, no links) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DISCUSSION_POINTS.map((item) => (
              <div
                key={item.num}
                className="flex flex-col p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg"
              >
                <span className="text-[12px] font-semibold text-[#1D4E89] tabular-nums mb-2">
                  論点 {item.num}
                </span>
                <h3 className="text-[16px] font-semibold text-[#1E293B] mb-3">
                  {item.title}
                </h3>
                <p className="text-[14px] font-medium text-[#1E293B] leading-[1.8]">
                  「{item.prompt}」
                </p>
                <p className="mt-3 pt-3 border-t border-[#E2E8F0] text-[12.5px] text-[#64748B] leading-[1.75]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Subtle Next Step Guidance (No links, no buttons) */}
          <div className="mt-10 bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg px-6 py-5 max-w-[820px]">
            <p className="text-[12px] font-semibold text-[#1D4E89] mb-1">
              次のステップについて
            </p>
            <p className="text-[14.5px] text-[#334155] leading-[1.85]">
              現状認識と改善の方向性に大きなズレがないようでしたら、次のステップとして、具体的な画面イメージや運用案をご覧いただくことも可能です。
            </p>
          </div>
        </div>
      </section>

      {/* Modest Footer */}
      <footer className="py-8 px-5 sm:px-8 border-t border-[#E2E8F0] bg-[#F5F7FA]">
        <div className="max-w-[1120px] mx-auto">
          <p className="text-[12px] text-[#64748B] leading-[1.8]">
            ※本資料は業務マニュアルをもとに作成した提案・認識合わせ用の整理資料です。実運用との相違や詳細要件はお打ち合わせにて確認のうえご提案いたします。
          </p>
        </div>
      </footer>
    </>
  );
}
