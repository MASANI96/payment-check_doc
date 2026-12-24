import { ArrowDown, Building2, FileSpreadsheet, Landmark, RefreshCw, FolderArchive, Check } from 'lucide-react';

const SHARED_FOUNDATIONS = [
  {
    icon: Building2,
    label: '取引先・協力業者マスタ',
    sub: '口座・FAX番号・締日を一元管理',
  },
  {
    icon: FileSpreadsheet,
    label: '工事・現場マスタ',
    sub: '工事NO（F-26XX-XX）・現場住所',
  },
  {
    icon: Landmark,
    label: '振込準備（全銀データ出力）',
    sub: '承認済データからIB用データを自動出力',
  },
  {
    icon: RefreshCw,
    label: 'freee会計 API連携',
    sub: 'ファイルボックス格納・取引登録をボタン1つで連携',
  },
  {
    icon: FolderArchive,
    label: 'クラウド電子保管',
    sub: '証憑・明細の検索しやすい保管',
  },
];

export function IntegrationSection() {
  return (
    <section
      id="integration"
      className="py-20 sm:py-24 px-5 sm:px-8 border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="max-w-[740px] mb-10">
          <p className="text-[12px] font-semibold text-[#1D4E89] tracking-wide mb-2 tabular-nums">
            05 / 全体構成のイメージ
          </p>
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E293B] tracking-tight text-balance">
            2つの業務を1つの仕組みでまとめるメリット
          </h2>
          <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
            日々の操作画面は業務ごとに分けて混乱を防ぎつつ、裏側で使う情報や承認後の流れを共通化する構成です。
          </p>
        </div>

        {/* Calm Layered Architecture Diagram */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5 sm:p-8">
          {/* Upper Layer: Two Separate Operational Views */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-semibold text-[#64748B]">
              上段：日々の作業画面（業務ごとに分けてシンプルに）
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-[#1D4E89]/35 rounded-md p-5">
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <span className="text-[12px] font-semibold text-[#1D4E89]">
                  業務 ①
                </span>
                <span className="text-[11px] text-[#64748B]">随時発生</span>
              </div>
              <p className="text-[16px] font-semibold text-[#1E293B]">
                随時請求書チェック
              </p>
              <p className="mt-1.5 text-[12.5px] text-[#475569] leading-relaxed">
                メール転送漏れのAI検知・重複AIチェック・ファイルボックスAPI自動格納・承認ステータス一覧・複数現場コメント整形・投入前確認
              </p>
            </div>

            <div className="bg-white border border-[#1D4E89]/35 rounded-md p-5">
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <span className="text-[12px] font-semibold text-[#1D4E89]">
                  業務 ②
                </span>
                <span className="text-[11px] text-[#64748B]">月末締め・翌月10日払い</span>
              </div>
              <p className="text-[16px] font-semibold text-[#1E293B]">
                10日締め支払処理
              </p>
              <p className="mt-1.5 text-[12.5px] text-[#475569] leading-relaxed">
                サラ紙×請求書の自動照合・Excel不要の明細アプリ化・処分場相殺の自動集計・一括PDF出力・クラウドFAX送信・締切超過管理
              </p>
            </div>
          </div>

          {/* Vertical connector */}
          <div className="grid grid-cols-2 py-3 text-[#94A3B8]" aria-hidden="true">
            <div className="flex flex-col items-center">
              <div className="w-[1px] h-3 bg-[#CBD5E1]" />
              <ArrowDown className="w-4 h-4 -mt-1 text-[#1D4E89]/60" />
            </div>
            <div className="flex flex-col items-center">
              <div className="w-[1px] h-3 bg-[#CBD5E1]" />
              <ArrowDown className="w-4 h-4 -mt-1 text-[#1D4E89]/60" />
            </div>
          </div>

          {/* Lower Layer: Shared Foundation */}
          <div className="bg-white border border-[#CBD5E1] rounded-md p-5">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-[#1D4E89]">
                下段：共通基盤（二重管理を防ぎ、承認後を一元化）
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {SHARED_FOUNDATIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-3.5 rounded bg-[#F5F7FA] border border-[#E2E8F0] flex flex-col"
                  >
                    <Icon
                      className="w-4 h-4 text-[#1D4E89] mb-2"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="text-[12.5px] font-semibold text-[#1E293B] leading-snug">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[11px] text-[#64748B] leading-relaxed tabular-nums">
                      {item.sub}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 Key Points */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#047857] shrink-0 mt-1" aria-hidden="true" />
            <p className="text-[13.5px] text-[#334155] leading-[1.75]">
              <strong className="font-semibold text-[#1E293B]">
                マスタの二重管理を防止
              </strong>
              <br />
              口座情報・FAX番号・工事NOを一元管理し、更新漏れや表記ゆれを減らします。
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#047857] shrink-0 mt-1" aria-hidden="true" />
            <p className="text-[13.5px] text-[#334155] leading-[1.75]">
              <strong className="font-semibold text-[#1E293B]">
                承認後の流れを共通化
              </strong>
              <br />
              振込準備・freee会計連携・クラウド電子保管のルールを揃え、月次確認を分かりやすくします。
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#1D4E89] shrink-0 mt-1" aria-hidden="true" />
            <p className="text-[13.5px] text-[#334155] leading-[1.75]">
              <strong className="font-semibold text-[#1E293B]">
                スモールスタートも可能
              </strong>
              <br />
              ※もちろん、どちらか一方の業務だけから小さく始めることも可能です。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
