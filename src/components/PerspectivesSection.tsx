import { useState } from 'react';
import { ShieldCheck, Users, Eye } from 'lucide-react';
import { SCALE_MODELS, type ScaleModel } from '../data/proposalData';

const VIEWPOINTS = [
  {
    num: '01',
    icon: ShieldCheck,
    scope: '経営・管理視点',
    title: '誤払い・確認漏れリスクの抑制',
    body: '二重受領・重複登録、金額・口座相違、誤FAX送信、処分場相殺の反映漏れ、保険資料の添付漏れを、「人の記憶・注意力」から「仕組みによる事前チェック」へ移していく考え方です。',
  },
  {
    num: '02',
    icon: Users,
    scope: '経営・継続性視点',
    title: '属人化と繁忙集中リスクの緩和',
    body: '特に月末〜翌月10日の協力業者支払が集中した際や、経理ご担当者様が不在・交代された場合でも止まらない標準フロー化を図ります。紙原本の1年保管・電子保管の整理も効率化します。',
  },
  {
    num: '03',
    icon: Eye,
    scope: '現場視点',
    title: '「入力・照合」から「確認・判断」中心の運用へ',
    body: '毎日の転記・目視照合・手引きマーカー・差戻し連絡のやり直しを省き、人は例外・差異の判断だけに時間を使える状態を目指します。',
  },
];

export function PerspectivesSection() {
  const [selectedId, setSelectedId] = useState<ScaleModel['id']>('standard');
  const activeModel =
    SCALE_MODELS.find((m) => m.id === selectedId) ?? SCALE_MODELS[1];

  return (
    <section
      id="perspectives"
      className="py-20 sm:py-24 px-5 sm:px-8 border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="max-w-[740px] mb-10">
          <p className="text-[12px] font-semibold text-[#1D4E89] tracking-wide mb-2 tabular-nums">
            03 / 経営層・現場担当者 双方の視点
          </p>
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E293B] tracking-tight text-balance">
            見直しの3つの観点
          </h2>
          <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
            作業時間の短縮だけでなく、誤払い防止や業務継続性といった守りの観点も含め、3つの軸で整理しております。
          </p>
        </div>

        {/* 3 Viewpoint Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VIEWPOINTS.map((vp) => {
            const Icon = vp.icon;
            return (
              <div
                key={vp.num}
                className="flex flex-col p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[12px] font-medium text-[#64748B]">
                    {vp.scope}
                  </span>
                  <Icon
                    className="w-4 h-4 text-[#1D4E89]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-[16px] font-semibold text-[#1E293B] leading-snug mb-3">
                  {vp.title}
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-[1.85]">
                  {vp.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Reference Scale Models (one-click switch only, zero user input required) */}
        <div className="mt-14 pt-10 border-t border-[#E2E8F0]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <h3 className="text-[16px] font-semibold text-[#1E293B]">
                参考規模別イメージ（切替で比較）
              </h3>
              <p className="mt-1 text-[13px] text-[#64748B]">
                実際の件数はこれからお伺いする前提で、一般的な目安パターンを並べております。
              </p>
            </div>

            <div
              role="tablist"
              aria-label="参考規模の切替"
              className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-lg self-start sm:self-auto"
            >
              {SCALE_MODELS.map((model) => {
                const isActive = model.id === selectedId;
                return (
                  <button
                    key={model.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(model.id)}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                      isActive
                        ? 'bg-white text-[#1D4E89] shadow-sm'
                        : 'text-[#475569] hover:text-[#1E293B]'
                    }`}
                  >
                    {model.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeModel.id}
            className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg overflow-hidden animate-soft-fade-in"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="px-5 py-4">
                <p className="text-[11px] font-medium text-[#64748B] mb-1">
                  随時請求書 件数目安
                </p>
                <p className="text-[17px] font-semibold text-[#1E293B] tabular-nums">
                  {activeModel.invoiceVolume}
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="text-[11px] font-medium text-[#64748B] mb-1">
                  協力業者数 目安（10日締め）
                </p>
                <p className="text-[17px] font-semibold text-[#1E293B] tabular-nums">
                  {activeModel.vendorCount}
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="text-[11px] font-medium text-[#64748B] mb-1">
                  処分場明細 行数目安
                </p>
                <p className="text-[17px] font-semibold text-[#1E293B] tabular-nums">
                  {activeModel.disposalLines}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
              <div className="p-5">
                <p className="text-[11.5px] font-semibold text-[#64748B] mb-2">
                  従来の主な手作業箇所
                </p>
                <p className="text-[13.5px] text-[#334155] leading-[1.8]">
                  {activeModel.traditionalFocus}
                </p>
              </div>
              <div className="p-5">
                <p className="text-[11.5px] font-semibold text-[#047857] mb-2">
                  見直し後に人が担う確認範囲
                </p>
                <p className="text-[13.5px] text-[#334155] leading-[1.8]">
                  {activeModel.futureFocus}
                </p>
              </div>
            </div>

            <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#64748B]">
              <span>{activeModel.note}</span>
              <span className="shrink-0 text-[#475569]">
                ※一般的な参考目安（実件数確認後に精緻化）
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
