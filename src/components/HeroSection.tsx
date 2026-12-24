import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onStart: () => void;
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section
      id="intro"
      className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-5 sm:px-8 border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="max-w-[820px]">
          <p className="text-[13px] font-medium text-[#64748B] tracking-wide mb-5">
            建設・施工管理会社様向け 初回お打ち合わせ資料
            <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">/</span>
            御社 代表取締役・経理ご担当者様
          </p>

          <h1 className="text-[30px] sm:text-[42px] font-bold text-[#1E293B] leading-[1.28] tracking-tight text-balance">
            支払業務の可視化と
            <br className="hidden sm:inline" />
            改善アプローチのご提案
          </h1>

          <p className="mt-6 text-[16px] sm:text-[17px] text-[#475569] leading-[1.85] max-w-[68ch]">
            共有いただいた業務マニュアルをもとに、現状の流れと「確認中心の運用」へ見直すためのたたき台を整理いたしました。
          </p>

          {/* 2 Target Workflows (clean unboxed typographic strip with subtle borders) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[740px]">
            <div className="flex items-start gap-3 px-4 py-3 bg-[#F5F7FA] border border-[#E2E8F0] rounded-md">
              <span className="text-[12px] font-semibold text-[#1D4E89] tabular-nums shrink-0 mt-0.5">
                対象 ①
              </span>
              <div className="text-[14px] text-[#1E293B] font-medium leading-snug">
                請求書チェックフロー
                <div className="text-[12px] font-normal text-[#64748B] mt-0.5">
                  随時発生・freee会計連携
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 px-4 py-3 bg-[#F5F7FA] border border-[#E2E8F0] rounded-md">
              <span className="text-[12px] font-semibold text-[#1D4E89] tabular-nums shrink-0 mt-0.5">
                対象 ②
              </span>
              <div className="text-[14px] text-[#1E293B] font-medium leading-snug">
                10日締め支払処理
                <div className="text-[12px] font-normal text-[#64748B] mt-0.5">
                  月末締め・翌月10日払い／協力業者向け
                </div>
              </div>
            </div>
          </div>

          {/* Calm Premise Message Box (explicitly requested navy left rule) */}
          <div className="mt-10 bg-[#F8FAFC] border border-[#E2E8F0] border-l-[3px] border-l-[#1D4E89] rounded-md px-5 py-4 sm:px-6 sm:py-5 max-w-[760px]">
            <p className="text-[12px] font-semibold text-[#1D4E89] mb-1.5">
              本資料の前提とご覧いただき方
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#334155] leading-[1.8]">
              本資料は、事前にいただいたマニュアル内容からの整理・仮説です。実際の現場運用と異なる箇所や、逆に問題になっていない箇所がございましたら、お打ち合わせ中に遠慮なくご指摘ください。
            </p>
          </div>

          {/* Quiet Scroll Action */}
          <div className="mt-10 flex items-center gap-6">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#1D4E89] rounded-md hover:bg-[#163C6B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
            >
              <span>現状フローから確認する</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="hidden sm:inline text-[12px] text-[#64748B]">
              縦スクロール、または上部「前へ／次へ」でご覧いただけます
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
