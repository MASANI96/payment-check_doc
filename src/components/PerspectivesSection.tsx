import { ShieldCheck, Users, Eye } from 'lucide-react';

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
      </div>
    </section>
  );
}
