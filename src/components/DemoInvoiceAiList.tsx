import { useState } from 'react';
import {
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Ban,
} from 'lucide-react';

type FilterTab = 'all' | 'warning' | 'active_or_approved';

type AiRowId = 'tohto' | 'shutoken' | 'taiyo' | 'daiwa';

interface InvoiceAiRow {
  id: AiRowId;
  vendor: string;
  siteNo: string;
  amount: number;
  initialAiStatus: string;
  initialWarning: boolean;
  initialFilebox: string;
  initialApproval: string;
  category: 'warning' | 'active_or_approved';
}

const INVOICE_AI_ROWS: InvoiceAiRow[] = [
  {
    id: 'tohto',
    vendor: '株式会社東都建材',
    siteNo: 'F-2602-03',
    amount: 245000,
    initialAiStatus: 'AI警告：メール3日超過（転送漏れ検知）',
    initialWarning: true,
    initialFilebox: '未格納',
    initialApproval: '未申請',
    category: 'warning',
  },
  {
    id: 'shutoken',
    vendor: '首都圏レンタル株式会社',
    siteNo: 'F-2602-05',
    amount: 182000,
    initialAiStatus: 'AI警告：重複登録の疑い（2/10登録分と一致）',
    initialWarning: true,
    initialFilebox: '未格納',
    initialApproval: '要確認',
    category: 'warning',
  },
  {
    id: 'taiyo',
    vendor: '太陽資材株式会社',
    siteNo: 'F-2601-12',
    amount: 410000,
    initialAiStatus: 'AIチェックOK',
    initialWarning: false,
    initialFilebox: 'API格納済',
    initialApproval: '確認中（施工管理部）',
    category: 'active_or_approved',
  },
  {
    id: 'daiwa',
    vendor: '大和警備保障株式会社',
    siteNo: 'F-2602-01',
    amount: 156000,
    initialAiStatus: 'AIチェックOK',
    initialWarning: false,
    initialFilebox: 'API格納済',
    initialApproval: '承認済（全銀出力待ち）',
    category: 'active_or_approved',
  },
];

function formatYen(value: number) {
  return `¥${value.toLocaleString('ja-JP')}`;
}

export function DemoInvoiceAiList() {
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [executed, setExecuted] = useState(false);
  const [duplicateExcluded, setDuplicateExcluded] = useState(false);

  const handleExecute = () => {
    setExecuted(true);
    setDuplicateExcluded(true);
  };

  const handleReset = () => {
    setExecuted(false);
    setDuplicateExcluded(false);
    setFilterTab('all');
  };

  const getRowState = (row: InvoiceAiRow) => {
    if (row.id === 'tohto' && executed) {
      return {
        aiStatus: 'AIチェックOK（自動取込済）',
        aiTone: 'ok' as const,
        filebox: 'API格納済',
        fileboxStored: true,
        approval: '申請準備OK',
        approvalTone: 'ready' as const,
        hasWarning: false,
      };
    }

    if (row.id === 'shutoken' && duplicateExcluded) {
      return {
        aiStatus: '確認済：重複登録を防止',
        aiTone: 'excluded' as const,
        filebox: '格納スキップ',
        fileboxStored: false,
        approval: '重複除外済',
        approvalTone: 'excluded' as const,
        hasWarning: false,
      };
    }

    if (row.initialWarning) {
      return {
        aiStatus: row.initialAiStatus,
        aiTone: 'warning' as const,
        filebox: row.initialFilebox,
        fileboxStored: false,
        approval: row.initialApproval,
        approvalTone: row.id === 'shutoken' ? ('warn' as const) : ('muted' as const),
        hasWarning: true,
      };
    }

    return {
      aiStatus: row.initialAiStatus,
      aiTone: 'ok' as const,
      filebox: row.initialFilebox,
      fileboxStored: true,
      approval: row.initialApproval,
      approvalTone: row.id === 'daiwa' ? ('approved' as const) : ('progress' as const),
      hasWarning: false,
    };
  };

  const warningCount = INVOICE_AI_ROWS.filter((r) => getRowState(r).hasWarning).length;
  const activeOrApprovedCount = INVOICE_AI_ROWS.filter(
    (r) => !getRowState(r).hasWarning
  ).length;

  const visibleRows = INVOICE_AI_ROWS.filter((row) => {
    const state = getRowState(row);
    if (filterTab === 'warning') return state.hasWarning;
    if (filterTab === 'active_or_approved') return !state.hasWarning;
    return true;
  });

  const isModified = executed || duplicateExcluded;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F8FAFC]">
        <div>
          <p className="text-[11px] font-semibold text-[#1D4E89] mb-0.5">
            改善イメージ ④ / 随時請求書チェック（AI検知・API連携・一覧管理）
          </p>
          <h3 className="text-[17px] font-semibold text-[#1E293B]">
            AIによる漏れ・重複検知＆承認申請の一覧管理
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExecute}
            disabled={executed && duplicateExcluded}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium text-white bg-[#1D4E89] rounded-md hover:bg-[#163C6B] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {executed && duplicateExcluded
                ? 'AI検知・API自動格納を実行済'
                : 'AI検知・API自動格納を実行'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={!isModified && filterTab === 'all'}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-[#475569] bg-white border border-[#E2E8F0] rounded-md hover:bg-[#F5F7FA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>リセット</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {/* Filter tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div
            role="tablist"
            aria-label="請求書ステータスの絞り込み"
            className="inline-flex flex-wrap items-center p-1 bg-[#F1F5F9] rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterTab === 'all'}
              onClick={() => setFilterTab('all')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 tabular-nums ${
                filterTab === 'all'
                  ? 'bg-white text-[#1D4E89] shadow-sm'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              すべて（{INVOICE_AI_ROWS.length}）
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterTab === 'warning'}
              onClick={() => setFilterTab('warning')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 tabular-nums ${
                filterTab === 'warning'
                  ? 'bg-white text-[#B45309] shadow-sm'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              AI警告あり（{warningCount}）
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterTab === 'active_or_approved'}
              onClick={() => setFilterTab('active_or_approved')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 tabular-nums ${
                filterTab === 'active_or_approved'
                  ? 'bg-white text-[#047857] shadow-sm'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              確認中・承認済（{activeOrApprovedCount}）
            </button>
          </div>

          {executed && (
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#047857] animate-soft-fade-in">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>転送漏れ分をAPI自動格納し、重複候補を除外しました</span>
            </span>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-[#E2E8F0] rounded-md">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
                <th className="py-2.5 px-4">取引先名（架空）</th>
                <th className="py-2.5 px-3">工事NO</th>
                <th className="py-2.5 px-3 text-right">金額</th>
                <th className="py-2.5 px-3">AI検知状態</th>
                <th className="py-2.5 px-3">ファイルボックス</th>
                <th className="py-2.5 px-4">承認ステータス</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[13px]">
              {visibleRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 px-4 text-center text-[13px] text-[#64748B] bg-white"
                  >
                    現在、該当する案件はありません（すべてAIチェック・確認済です）。
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => {
                  const state = getRowState(row);
                  const rowBg =
                    state.aiTone === 'warning'
                      ? 'bg-[#FFFBEB]/55'
                      : state.aiTone === 'excluded'
                        ? 'bg-[#F8FAFC]'
                        : row.id === 'tohto' && executed
                          ? 'bg-[#ECFDF5]/45'
                          : 'bg-white';

                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors duration-300 ${rowBg}`}
                    >
                      <td className="py-3 px-4 font-medium text-[#1E293B] whitespace-nowrap">
                        {row.vendor}
                      </td>
                      <td className="py-3 px-3 text-[#475569] tabular-nums text-[12px] whitespace-nowrap">
                        {row.siteNo}
                      </td>
                      <td className="py-3 px-3 text-right text-[#334155] tabular-nums font-medium whitespace-nowrap">
                        {formatYen(row.amount)}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {state.aiTone === 'warning' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{state.aiStatus}</span>
                            </span>
                          )}
                          {state.aiTone === 'ok' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] animate-soft-fade-in">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{state.aiStatus}</span>
                            </span>
                          )}
                          {state.aiTone === 'excluded' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] animate-soft-fade-in">
                              <Ban className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{state.aiStatus}</span>
                            </span>
                          )}
                          {row.id === 'shutoken' && (
                            <button
                              type="button"
                              onClick={() => setDuplicateExcluded((v) => !v)}
                              className="text-[11px] font-medium text-[#1D4E89] underline underline-offset-2 hover:text-[#163C6B] cursor-pointer whitespace-nowrap"
                            >
                              {duplicateExcluded ? '未確認に戻す' : '重複として除外'}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        {state.fileboxStored ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#EEF3F9] text-[#1D4E89] border border-[#BFDBFE]">
                            {state.filebox}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0]">
                            {state.filebox}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {state.approvalTone === 'approved' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{state.approval}</span>
                          </span>
                        )}
                        {state.approvalTone === 'ready' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#EEF3F9] text-[#1D4E89] border border-[#BFDBFE] animate-soft-fade-in">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{state.approval}</span>
                          </span>
                        )}
                        {state.approvalTone === 'progress' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#EEF3F9] text-[#1D4E89] border border-[#BFDBFE]">
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{state.approval}</span>
                          </span>
                        )}
                        {state.approvalTone === 'warn' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]">
                            {state.approval}
                          </span>
                        )}
                        {state.approvalTone === 'muted' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
                            {state.approval}
                          </span>
                        )}
                        {state.approvalTone === 'excluded' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#F1F5F9] text-[#64748B] border border-[#CBD5E1] animate-soft-fade-in">
                            {state.approval}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Short Conclusion Copy */}
        <p className="mt-4 text-[13.5px] font-medium text-[#1E293B]">
          メールの転送漏れや重複登録をAIが自動検知し、freeeファイルボックスへの格納から承認状況の把握まで1画面で完結するイメージです。
        </p>
      </div>
    </div>
  );
}
