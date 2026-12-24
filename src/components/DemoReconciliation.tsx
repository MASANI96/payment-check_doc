import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { MATCH_DEMO_ROWS } from '../data/proposalData';

function formatYen(value: number) {
  return `¥${value.toLocaleString('ja-JP')}`;
}

export function DemoReconciliation() {
  // -1 = unstarted/reset, 0..3 = checking index in progress, 4 = finished
  const [stepIndex, setStepIndex] = useState<number>(-1);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handlePlay = () => {
    clearTimers();
    setStepIndex(0);
    MATCH_DEMO_ROWS.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setStepIndex(idx + 1);
      }, (idx + 1) * 650);
      timersRef.current.push(t);
    });
  };

  const handleReset = () => {
    clearTimers();
    setStepIndex(-1);
  };

  const isFinished = stepIndex === MATCH_DEMO_ROWS.length;
  const isRunning = stepIndex >= 0 && !isFinished;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8FAFC]">
        <div>
          <p className="text-[11px] font-semibold text-[#1D4E89] mb-0.5">
            改善イメージ ② / 10日締め支払処理
          </p>
          <h3 className="text-[17px] font-semibold text-[#1E293B]">
            サラ紙 × 押印済請求書の自動突合
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePlay}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12px] font-medium text-white bg-[#1D4E89] rounded-md hover:bg-[#163C6B] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{isFinished ? 'もう一度再生' : '自動照合イメージを再生'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={stepIndex === -1}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-[#475569] bg-white border border-[#E2E8F0] rounded-md hover:bg-[#F5F7FA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>リセット</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-5 sm:p-6">
        <div className="overflow-x-auto border border-[#E2E8F0] rounded-md">
          <table className="w-full min-w-[660px] text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] font-medium text-[#64748B]">
                <th className="py-2.5 px-4">協力業者名（架空）</th>
                <th className="py-2.5 px-3">工事NO</th>
                <th className="py-2.5 px-3 text-right">サラ紙金額</th>
                <th className="py-2.5 px-3 text-right">請求書金額</th>
                <th className="py-2.5 px-3 text-center">社判</th>
                <th className="py-2.5 px-4">自動照合結果</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[13px]">
              {MATCH_DEMO_ROWS.map((row, idx) => {
                const isEvaluated = stepIndex > idx;
                const isChecking = stepIndex === idx;
                const isOk = row.result === 'ok';

                const rowBg = isEvaluated
                  ? isOk
                    ? 'bg-[#ECFDF5]/45'
                    : 'bg-[#FEF2F2]/60'
                  : isChecking
                    ? 'bg-[#EEF3F9]/70'
                    : 'bg-white';

                return (
                  <tr
                    key={row.id}
                    className={`transition-colors duration-300 ${rowBg}`}
                  >
                    <td className="py-3 px-4 font-medium text-[#1E293B]">
                      {row.vendor}
                    </td>
                    <td className="py-3 px-3 text-[#475569] tabular-nums text-[12px]">
                      {row.siteNo}
                    </td>
                    <td className="py-3 px-3 text-right text-[#334155] tabular-nums">
                      {formatYen(row.slipAmount)}
                    </td>
                    <td
                      className={`py-3 px-3 text-right tabular-nums font-medium ${
                        isEvaluated && row.result === 'amount_diff'
                          ? 'text-[#B91C1C]'
                          : 'text-[#334155]'
                      }`}
                    >
                      {formatYen(row.invoiceAmount)}
                    </td>
                    <td
                      className={`py-3 px-3 text-center text-[12px] ${
                        isEvaluated && row.result === 'no_seal'
                          ? 'text-[#B91C1C] font-semibold'
                          : 'text-[#475569]'
                      }`}
                    >
                      {row.hasSeal ? '押印あり' : '社判なし'}
                    </td>
                    <td className="py-3 px-4">
                      {!isEvaluated && !isChecking && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0]">
                          未照合
                        </span>
                      )}
                      {isChecking && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11.5px] font-medium bg-[#EEF3F9] text-[#1D4E89] border border-[#BFDBFE]">
                          照合中...
                        </span>
                      )}
                      {isEvaluated && isOk && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] animate-soft-fade-in">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{row.resultLabel}</span>
                        </span>
                      )}
                      {isEvaluated && !isOk && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-semibold bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] animate-soft-fade-in">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{row.resultLabel}</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary footer line */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-[13.5px] font-medium text-[#1E293B]">
            全件を目視で比べる必要はなく、差異・押印漏れがある業者だけを確認する運用イメージです。
          </p>
          {isFinished && (
            <div className="flex items-center gap-3 text-[12px] tabular-nums shrink-0 animate-soft-fade-in">
              <span className="text-[#047857] font-semibold">自動OK：2社</span>
              <span className="text-[#CBD5E1]" aria-hidden="true">|</span>
              <span className="text-[#B91C1C] font-semibold">要確認：2社</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
