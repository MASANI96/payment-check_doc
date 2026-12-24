import { useMemo, useState } from 'react';
import {
  FileDown,
  Send,
  RefreshCw,
  Landmark,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import {
  DISPOSAL_VENDORS,
  DISPOSAL_LINES,
  type DisposalVendorId,
} from '../data/proposalData';

type ExportActionKey = 'pdf' | 'fax' | 'freee' | 'zengin';

interface ClosingVendorRow {
  id: DisposalVendorId;
  shortName: string;
  fullName: string;
  confirmedBilling: number;
  offsetAmount: number;
  netPayment: number;
  cutoffType: 'normal' | 'late';
  cutoffLabel: string;
}

const CLOSING_ROWS: ClosingVendorRow[] = DISPOSAL_VENDORS.map((vendor) => {
  const offsetAmount = DISPOSAL_LINES.filter(
    (line) => line.vendorId === vendor.id
  ).reduce((sum, line) => sum + line.amount, 0);
  const isLate = vendor.id === 'towa';

  return {
    id: vendor.id,
    shortName: vendor.shortName,
    fullName: vendor.fullName,
    confirmedBilling: vendor.confirmedBilling,
    offsetAmount,
    netPayment: vendor.confirmedBilling - offsetAmount,
    cutoffType: isLate ? 'late' : 'normal',
    cutoffLabel: isLate ? '締切超過（当月追加）' : '通常締め',
  };
});

function formatYen(value: number) {
  return `¥${value.toLocaleString('ja-JP')}`;
}

export function DemoClosingExport() {
  const [selectedIds, setSelectedIds] = useState<DisposalVendorId[]>(
    CLOSING_ROWS.map((r) => r.id)
  );
  const [completedActions, setCompletedActions] = useState<
    Record<ExportActionKey, boolean>
  >({
    pdf: false,
    fax: false,
    freee: false,
    zengin: false,
  });
  const [actionCounts, setActionCounts] = useState<
    Record<ExportActionKey, number>
  >({
    pdf: 0,
    fax: 0,
    freee: 0,
    zengin: 0,
  });
  const [zenginIncludesLate, setZenginIncludesLate] = useState(true);

  const selectedRows = useMemo(
    () => CLOSING_ROWS.filter((r) => selectedIds.includes(r.id)),
    [selectedIds]
  );

  const totals = useMemo(() => {
    return selectedRows.reduce(
      (acc, r) => ({
        billing: acc.billing + r.confirmedBilling,
        offset: acc.offset + r.offsetAmount,
        net: acc.net + r.netPayment,
      }),
      { billing: 0, offset: 0, net: 0 }
    );
  }, [selectedRows]);

  const allSelected = selectedIds.length === CLOSING_ROWS.length;
  const anyCompleted = Object.values(completedActions).some(Boolean);

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(CLOSING_ROWS.map((r) => r.id));
    }
  };

  const toggleVendor = (id: DisposalVendorId) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRunAction = (key: ExportActionKey) => {
    if (selectedIds.length === 0) return;
    setCompletedActions((prev) => ({ ...prev, [key]: true }));
    setActionCounts((prev) => ({ ...prev, [key]: selectedIds.length }));
    if (key === 'zengin') {
      setZenginIncludesLate(selectedIds.includes('towa'));
    }
  };

  const handleReset = () => {
    setSelectedIds(CLOSING_ROWS.map((r) => r.id));
    setCompletedActions({
      pdf: false,
      fax: false,
      freee: false,
      zengin: false,
    });
    setActionCounts({
      pdf: 0,
      fax: 0,
      freee: 0,
      zengin: 0,
    });
    setZenginIncludesLate(true);
  };

  const actionDefinitions: {
    key: ExportActionKey;
    label: string;
    icon: typeof FileDown;
    resultText: string;
  }[] = [
    {
      key: 'pdf',
      label: '業者別一括PDFを出力',
      icon: FileDown,
      resultText: `${actionCounts.pdf}社分の「支払明細書＋自動マーカー済処分場明細」を1ファイルに結合出力しました。印刷してそのまま封入できます。`,
    },
    {
      key: 'fax',
      label: 'クラウドFAXを一括送信',
      icon: Send,
      resultText: `業者マスタの番号へインターネット経由で${actionCounts.fax}社分を送信予約しました。`,
    },
    {
      key: 'freee',
      label: 'freee会計へAPI連携',
      icon: RefreshCw,
      resultText: `確定した${actionCounts.freee}社分の支払データをfreee会計へ自動登録しました。`,
    },
    {
      key: 'zengin',
      label: 'IB用 全銀データを出力',
      icon: Landmark,
      resultText: zenginIncludesLate
        ? '差引支払額（締切超過の当月追加分含む）の総合振込データを出力しました。'
        : `選択した${actionCounts.zengin}社分の差引支払額の総合振込データを出力しました。`,
    },
  ];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8FAFC]">
        <div>
          <p className="text-[11px] font-semibold text-[#1D4E89] mb-0.5">
            改善イメージ ⑤ / 10日締め支払処理（Excel不要・一括出力・API連携）
          </p>
          <h3 className="text-[17px] font-semibold text-[#1E293B]">
            支払明細書のアプリ化・一括PDF出力＆FAX／freee／全銀連携
          </h3>
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={!anyCompleted && allSelected}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-[#475569] bg-white border border-[#E2E8F0] rounded-md hover:bg-[#F5F7FA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>リセット</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {/* Table */}
        <div className="overflow-x-auto border border-[#E2E8F0] rounded-md">
          <table className="w-full min-w-[660px] text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
                <th className="py-2.5 px-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="全業者を選択"
                    className="w-4 h-4 rounded border-[#CBD5E1] accent-[#1D4E89] cursor-pointer"
                  />
                </th>
                <th className="py-2.5 px-3">協力業者名（架空）</th>
                <th className="py-2.5 px-3 text-right">確定請求額</th>
                <th className="py-2.5 px-3 text-right">処分場相殺額</th>
                <th className="py-2.5 px-3 text-right">差引支払額</th>
                <th className="py-2.5 px-4">締切区分</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[13px]">
              {CLOSING_ROWS.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    className={`transition-colors ${
                      isSelected ? 'bg-white' : 'bg-[#F8FAFC] text-[#94A3B8]'
                    }`}
                  >
                    <td className="py-3 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleVendor(row.id)}
                        aria-label={`${row.fullName}を対象に含める`}
                        className="w-4 h-4 rounded border-[#CBD5E1] accent-[#1D4E89] cursor-pointer"
                      />
                    </td>
                    <td
                      className={`py-3 px-3 font-medium whitespace-nowrap ${
                        isSelected ? 'text-[#1E293B]' : 'text-[#64748B]'
                      }`}
                    >
                      {row.fullName}
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums whitespace-nowrap">
                      {formatYen(row.confirmedBilling)}
                    </td>
                    <td
                      className={`py-3 px-3 text-right tabular-nums whitespace-nowrap ${
                        isSelected ? 'text-[#B45309]' : 'text-[#94A3B8]'
                      }`}
                    >
                      − {formatYen(row.offsetAmount)}
                    </td>
                    <td
                      className={`py-3 px-3 text-right tabular-nums font-semibold whitespace-nowrap ${
                        isSelected ? 'text-[#1D4E89]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {formatYen(row.netPayment)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {row.cutoffType === 'late' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                          {row.cutoffLabel}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
                          {row.cutoffLabel}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-[#F8FAFC] border-t border-[#E2E8F0] text-[13px]">
                <td colSpan={2} className="py-2.5 px-4 font-semibold text-[#1E293B] tabular-nums">
                  選択合計（{selectedRows.length}社）
                </td>
                <td className="py-2.5 px-3 text-right font-medium text-[#334155] tabular-nums whitespace-nowrap">
                  {formatYen(totals.billing)}
                </td>
                <td className="py-2.5 px-3 text-right font-medium text-[#B45309] tabular-nums whitespace-nowrap">
                  − {formatYen(totals.offset)}
                </td>
                <td className="py-2.5 px-3 text-right font-bold text-[#1D4E89] tabular-nums whitespace-nowrap">
                  {formatYen(totals.net)}
                </td>
                <td className="py-2.5 px-4 text-[11.5px] text-[#64748B]">
                  {selectedIds.includes('towa')
                    ? '※締切超過の当月追加分を合算済'
                    : '※通常締め分のみ'}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* One-click Action Cards */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-[12px] font-semibold text-[#1E293B]">
              アプリからワンクリック実行（シミュレーション）
            </p>
            {selectedIds.length === 0 && (
              <span className="text-[11.5px] text-[#B91C1C]">
                実行する協力業者を1社以上選択してください
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {actionDefinitions.map((action) => {
              const Icon = action.icon;
              const isDone = completedActions[action.key];
              const isDisabled = selectedIds.length === 0 && !isDone;

              return (
                <div
                  key={action.key}
                  className={`p-4 rounded-md border transition-colors ${
                    isDone
                      ? 'bg-[#ECFDF5]/60 border-[#A7F3D0]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleRunAction(action.key)}
                      disabled={isDisabled}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 disabled:opacity-45 disabled:cursor-not-allowed ${
                        isDone
                          ? 'bg-white text-[#047857] border border-[#A7F3D0] hover:bg-[#ECFDF5]'
                          : 'bg-[#1D4E89] text-white hover:bg-[#163C6B]'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{action.label}</span>
                    </button>

                    {isDone && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] animate-soft-fade-in">
                        <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>実行済</span>
                      </span>
                    )}
                  </div>

                  {isDone ? (
                    <p className="mt-2.5 text-[12.5px] text-[#065F46] leading-relaxed animate-soft-fade-in">
                      {action.resultText}
                    </p>
                  ) : (
                    <p className="mt-2 text-[11.5px] text-[#64748B]">
                      選択中の {selectedIds.length} 社を対象に実行します。
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Short Conclusion Copy */}
        <p className="mt-5 text-[13.5px] font-medium text-[#1E293B]">
          Excelへの手入力・手作業でのFAX送信・封入前の仕分け・会計ソフトやIBへの再入力をまとめて省力化するイメージです。
        </p>
      </div>
    </div>
  );
}
