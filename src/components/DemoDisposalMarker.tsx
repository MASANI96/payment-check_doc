import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import {
  DISPOSAL_VENDORS,
  DISPOSAL_LINES,
  type DisposalVendorId,
} from '../data/proposalData';

type ViewMode = 'organized' | 'original';

function formatYen(value: number) {
  return `¥${value.toLocaleString('ja-JP')}`;
}

export function DemoDisposalMarker() {
  const [viewMode, setViewMode] = useState<ViewMode>('organized');
  const [selectedVendorId, setSelectedVendorId] =
    useState<DisposalVendorId>('yamashiro');
  const [replayKey, setReplayKey] = useState<number>(1);

  const selectedVendor =
    DISPOSAL_VENDORS.find((v) => v.id === selectedVendorId) ??
    DISPOSAL_VENDORS[0];

  const matchingLines = DISPOSAL_LINES.filter(
    (l) => l.vendorId === selectedVendorId
  );
  const offsetTotal = matchingLines.reduce((acc, row) => acc + row.amount, 0);
  const netPayment = selectedVendor.confirmedBilling - offsetTotal;

  const handleSelectVendor = (vendorId: DisposalVendorId) => {
    setSelectedVendorId(vendorId);
    setViewMode('organized');
    setReplayKey((k) => k + 1);
  };

  const handleReplay = () => {
    setViewMode('organized');
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F8FAFC]">
        <div>
          <p className="text-[11px] font-semibold text-[#1D4E89] mb-0.5">
            改善イメージ ③ / 10日締め支払処理（郵送同封・相殺反映）
          </p>
          <h3 className="text-[17px] font-semibold text-[#1E293B]">
            処分場利用明細の集計・自動マーカー
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            role="tablist"
            aria-label="明細表示の切替"
            className="inline-flex items-center p-1 bg-[#E2E8F0]/70 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'organized'}
              onClick={() => {
                setViewMode('organized');
                setReplayKey((k) => k + 1);
              }}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                viewMode === 'organized'
                  ? 'bg-white text-[#1D4E89] shadow-sm'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              システム整理版（自動ハイライト）
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'original'}
              onClick={() => setViewMode('original')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                viewMode === 'original'
                  ? 'bg-white text-[#1E293B] shadow-sm'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              原本イメージ
            </button>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-[#1D4E89] bg-white border border-[#CBD5E1] rounded-md hover:bg-[#EEF3F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>演出を再生</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {/* Vendor Selection Row */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="text-[12px] font-medium text-[#64748B] mr-1">
            抽出する協力業者を選択：
          </span>
          {DISPOSAL_VENDORS.map((vendor) => {
            const isSelected = vendor.id === selectedVendorId;
            return (
              <button
                key={vendor.id}
                type="button"
                onClick={() => handleSelectVendor(vendor.id)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                  isSelected
                    ? 'bg-[#FEF9C3] border-[#EAB308] text-[#713F12]'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8] hover:text-[#1E293B]'
                }`}
              >
                {vendor.shortName}
              </button>
            );
          })}
        </div>

        {/* Two-column layout: A4-style disposal detail + calculation card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: A4-style mini detail sheet */}
          <div className="lg:col-span-8 bg-[#FCFCFD] border border-[#CBD5E1] rounded-md overflow-hidden">
            {/* Sheet Title Header */}
            <div className="px-4 py-3 border-b border-[#E2E8F0] bg-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[12.5px] font-semibold text-[#1E293B]">
                  {viewMode === 'organized'
                    ? `中間処分場 利用明細書（${selectedVendor.shortName}様 送付用・整理版）`
                    : '中間処分場 利用明細書（受領原本イメージ）'}
                </p>
                <p className="text-[11px] text-[#64748B] tabular-nums">
                  対象月：2026年2月分 ／ 出力例（架空データ）
                </p>
              </div>
              {viewMode === 'organized' && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#FEF9C3] text-[#854D0E] border border-[#FDE047]">
                  該当 {matchingLines.length} 行を自動強調
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[11px] font-medium text-[#64748B] bg-[#F8FAFC]">
                    <th className="py-2 px-3">日付</th>
                    <th className="py-2 px-3">搬入業者</th>
                    <th className="py-2 px-2.5">工事NO</th>
                    <th className="py-2 px-3">品目</th>
                    <th className="py-2 px-2.5 text-right">数量</th>
                    <th className="py-2 px-3 text-right">利用金額</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[12px]">
                  {DISPOSAL_LINES.map((line, index) => {
                    const isMatch =
                      viewMode === 'organized' &&
                      line.vendorId === selectedVendorId;
                    const delayMs =
                      matchingLines.findIndex((m) => m.id === line.id) * 180;

                    return (
                      <tr
                        key={`${line.id}-${viewMode}`}
                        className={`transition-colors ${
                          isMatch
                            ? 'text-[#1E293B] font-medium'
                            : viewMode === 'organized'
                              ? 'text-[#94A3B8]'
                              : 'text-[#334155]'
                        }`}
                      >
                        <td className="py-2.5 px-3 tabular-nums whitespace-nowrap relative">
                          <span className="relative inline-block z-10">
                            {line.date}
                          </span>
                          {isMatch && (
                            <span
                              key={`bg-0-${replayKey}-${selectedVendorId}-${index}`}
                              aria-hidden="true"
                              className="marker-highlight-bar is-active"
                              style={{ animationDelay: `${delayMs}ms` }}
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap relative">
                          <span className="relative z-10">
                            {line.vendorLabel}
                          </span>
                          {isMatch && (
                            <span
                              key={`bg-1-${replayKey}-${selectedVendorId}-${index}`}
                              aria-hidden="true"
                              className="marker-highlight-bar is-active"
                              style={{ animationDelay: `${delayMs}ms` }}
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-2.5 tabular-nums whitespace-nowrap relative">
                          <span className="relative z-10">{line.siteNo}</span>
                          {isMatch && (
                            <span
                              key={`bg-2-${replayKey}-${selectedVendorId}-${index}`}
                              aria-hidden="true"
                              className="marker-highlight-bar is-active"
                              style={{ animationDelay: `${delayMs}ms` }}
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap relative">
                          <span className="relative z-10">{line.item}</span>
                          {isMatch && (
                            <span
                              key={`bg-3-${replayKey}-${selectedVendorId}-${index}`}
                              aria-hidden="true"
                              className="marker-highlight-bar is-active"
                              style={{ animationDelay: `${delayMs}ms` }}
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-2.5 text-right tabular-nums whitespace-nowrap relative">
                          <span className="relative z-10">{line.quantity}</span>
                          {isMatch && (
                            <span
                              key={`bg-4-${replayKey}-${selectedVendorId}-${index}`}
                              aria-hidden="true"
                              className="marker-highlight-bar is-active"
                              style={{ animationDelay: `${delayMs}ms` }}
                            />
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right tabular-nums whitespace-nowrap relative">
                          <span className="relative z-10">
                            {formatYen(line.amount)}
                          </span>
                          {isMatch && (
                            <span
                              key={`bg-5-${replayKey}-${selectedVendorId}-${index}`}
                              aria-hidden="true"
                              className="marker-highlight-bar is-active"
                              style={{ animationDelay: `${delayMs}ms` }}
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Automatic Net Payment Calculation Card */}
          <div className="lg:col-span-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md p-4 sm:p-5">
            <p className="text-[11px] font-semibold text-[#1D4E89] mb-1">
              差引支払額の自動計算イメージ
            </p>
            <p className="text-[14px] font-semibold text-[#1E293B]">
              {selectedVendor.fullName}
            </p>
            <p className="text-[11.5px] text-[#64748B] mt-0.5 tabular-nums">
              {selectedVendor.siteSummary}
            </p>

            <dl className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">確定請求額</dt>
                <dd className="font-medium text-[#1E293B] tabular-nums">
                  {formatYen(selectedVendor.confirmedBilling)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">
                  該当相殺額
                  <span className="text-[11px] text-[#64748B] ml-1 tabular-nums">
                    ({matchingLines.length}件)
                  </span>
                </dt>
                <dd className="font-medium text-[#B45309] tabular-nums">
                  − {formatYen(offsetTotal)}
                </dd>
              </div>
              <div className="pt-3 mt-1 border-t border-[#CBD5E1] flex items-baseline justify-between gap-2">
                <dt className="text-[13px] font-semibold text-[#1E293B]">
                  差引支払予定額
                </dt>
                <dd className="text-[20px] font-bold text-[#1D4E89] tabular-nums">
                  {formatYen(netPayment)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[11.5px] text-[#64748B] leading-relaxed">
              ※業者を切り替えると、対象行の蛍光マーカー演出と差引計算が連動して切り替わります。
            </p>
          </div>
        </div>

        {/* Short Conclusion Copy */}
        <p className="mt-4 text-[13.5px] font-medium text-[#1E293B]">
          手作業の名寄せ集計・蛍光ペンでの線引き・Excelへの相殺転記を減らすイメージです。
        </p>
      </div>
    </div>
  );
}
