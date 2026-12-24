import { ArrowRight } from 'lucide-react';

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="py-20 sm:py-24 px-5 sm:px-8 border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="max-w-[760px] mb-10">
          <p className="text-[12px] font-semibold text-[#1D4E89] tracking-wide mb-2 tabular-nums">
            06 / 無理のない導入ステップ
          </p>
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E293B] tracking-tight text-balance">
            段階導入ロードマップと進め方
          </h2>
          <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
            いきなりすべての業務を切り替えるのではなく、現場の負担を確認しながら段階的に整えていく進め方を想定しております。
          </p>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
          {/* Step 0 */}
          <div className="relative flex flex-col">
            <div className="flex-1 bg-white border-2 border-[#1D4E89] rounded-lg p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-semibold text-[#1D4E89] tabular-nums">
                  Step 0
                </span>
                <span className="text-[11px] font-medium text-[#1D4E89] bg-[#EEF3F9] px-2 py-0.5 rounded">
                  本日のお打ち合わせ
                </span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#1E293B] leading-snug">
                現状整理・すり合わせ
              </h3>
              <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.8]">
                業務フローの認識合わせを行い、特に負担・リスクが大きい工程や、残したい運用ルールを確認いたします。
              </p>
            </div>
            <div
              className="hidden lg:flex absolute -right-[13px] top-1/2 -translate-y-1/2 z-10 w-5 h-5 items-center justify-center rounded-full bg-[#F5F7FA] text-[#94A3B8]"
              aria-hidden="true"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Phase 1 */}
          <div className="relative flex flex-col">
            <div className="flex-1 bg-white border border-[#E2E8F0] rounded-lg p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                  Phase 1
                </span>
                <span className="text-[11px] text-[#64748B]">先行導入</span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#1E293B] leading-snug">
                優先度の高い業務から開始
              </h3>
              <div className="mt-3 space-y-2.5">
                <div className="p-3 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-[11.5px] font-semibold text-[#1D4E89]">
                    パターンA（毎月集中型）
                  </p>
                  <p className="mt-1 text-[12px] text-[#475569] leading-relaxed">
                    「② 10日締め支払処理」から開始し、月末〜10日の負担を優先軽減
                  </p>
                </div>
                <div className="p-3 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-[11.5px] font-semibold text-[#1D4E89]">
                    パターンB（全社横断型）
                  </p>
                  <p className="mt-1 text-[12px] text-[#475569] leading-relaxed">
                    「① 随時請求書チェック」から開始し、全社確認・差戻し手戻りを優先軽減
                  </p>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex absolute -right-[13px] top-1/2 -translate-y-1/2 z-10 w-5 h-5 items-center justify-center rounded-full bg-[#F5F7FA] text-[#94A3B8]"
              aria-hidden="true"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Phase 2 */}
          <div className="relative flex flex-col">
            <div className="flex-1 bg-white border border-[#E2E8F0] rounded-lg p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                  Phase 2
                </span>
                <span className="text-[11px] text-[#64748B]">全体接続</span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#1E293B] leading-snug">
                2業務の統合・共通化
              </h3>
              <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.8]">
                先行運用の感触を踏まえてもう一方の業務も取り込み、振込準備・freee会計連携・電子保管を一元化します。
              </p>
            </div>
            <div
              className="hidden lg:flex absolute -right-[13px] top-1/2 -translate-y-1/2 z-10 w-5 h-5 items-center justify-center rounded-full bg-[#F5F7FA] text-[#94A3B8]"
              aria-hidden="true"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Phase 3 */}
          <div className="flex flex-col">
            <div className="flex-1 bg-white border border-[#E2E8F0] rounded-lg p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                  Phase 3
                </span>
                <span className="text-[11px] text-[#64748B]">定着・最適化</span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#1E293B] leading-snug">
                運用定着・追加改善
              </h3>
              <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.8]">
                実運用で見えた細かな使いやすさの調整や、対象帳票・例外確認ルールの最適化を継続的に行います。
              </p>
            </div>
          </div>
        </div>

        {/* Calm Disclaimer Box (No prices or fixed timelines) */}
        <div className="mt-6 bg-[#FFFFFF] border border-[#E2E8F0] rounded-md px-5 py-4 text-[13px] text-[#475569] leading-[1.8]">
          ※具体的な費用・スケジュール・連携範囲につきましては、現状フローと優先事項を確認させていただいたうえで、改めてお見積り・ご提案いたします。
        </div>
      </div>
    </section>
  );
}
