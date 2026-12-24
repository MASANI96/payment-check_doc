import { useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import {
  WORKFLOW_INVOICE,
  WORKFLOW_CLOSING10,
  type WorkflowStep,
} from '../data/proposalData';

type TabMode = 'invoice' | 'closing10' | 'compare';

function StepRow({
  steps,
  selectedStepNo,
  onSelect,
  accentLabel,
}: {
  steps: WorkflowStep[];
  selectedStepNo: number;
  onSelect: (stepNo: number) => void;
  accentLabel?: string;
}) {
  return (
    <div>
      {accentLabel && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold text-[#1E293B]">{accentLabel}</h3>
          <span className="text-[12px] text-[#64748B]">全 7 工程</span>
        </div>
      )}

      {/* 7-step horizontal responsive grid (no nested heavy shadows) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
        {steps.map((step, idx) => {
          const isSelected = step.stepNo === selectedStepNo;
          return (
            <div key={step.stepNo} className="relative flex flex-col">
              <button
                type="button"
                onClick={() => onSelect(step.stepNo)}
                className={`group flex-1 text-left flex flex-col justify-between p-3.5 rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                  isSelected
                    ? 'bg-[#EEF3F9] border-[#1D4E89]'
                    : 'bg-white border-[#E2E8F0] hover:border-[#94A3B8] hover:bg-[#F8FAFC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isSelected ? 'text-[#1D4E89]' : 'text-[#64748B]'
                      }`}
                    >
                      STEP {step.stepNo}
                    </span>
                    {step.isCandidate && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] whitespace-nowrap shrink-0">
                        確認候補
                      </span>
                    )}
                  </div>

                  <p className="text-[13px] font-semibold text-[#1E293B] leading-snug">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#475569] leading-relaxed">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#E2E8F0]/80 flex items-center justify-between gap-1">
                  <span className="text-[10.5px] text-[#64748B] truncate">
                    {step.owner}
                  </span>
                </div>
              </button>

              {idx < steps.length - 1 && (
                <div
                  className="hidden lg:flex absolute -right-[9px] top-1/2 -translate-y-1/2 z-10 w-3.5 h-3.5 items-center justify-center rounded-full bg-[#F5F7FA] text-[#94A3B8]"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-2.5 h-2.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WorkflowSection() {
  const [tab, setTab] = useState<TabMode>('invoice');
  const [selectedInvoiceStep, setSelectedInvoiceStep] = useState<number>(5);
  const [selectedClosingStep, setSelectedClosingStep] = useState<number>(3);

  const activeSteps = tab === 'closing10' ? WORKFLOW_CLOSING10 : WORKFLOW_INVOICE;
  const activeStepNo = tab === 'closing10' ? selectedClosingStep : selectedInvoiceStep;
  const activeStep =
    activeSteps.find((s) => s.stepNo === activeStepNo) ?? activeSteps[0];

  return (
    <section
      id="current-flow"
      className="py-20 sm:py-24 px-5 sm:px-8 border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[12px] font-semibold text-[#1D4E89] tracking-wide mb-2 tabular-nums">
              02 / 現状把握・共通認識づくり
            </p>
            <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E293B] tracking-tight text-balance">
              現状業務フローの可視化
            </h2>
            <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed max-w-[64ch]">
              まずは「今このように流れている理解で合っていますか？」を双方で確認するための整理図です。各工程をクリックすると詳細と仮説が表示されます。
            </p>
          </div>

          {/* Segmented Tabs */}
          <div
            role="tablist"
            aria-label="対象業務の切替"
            className="inline-flex items-center p-1 bg-[#E2E8F0]/60 rounded-lg shrink-0 self-start md:self-auto"
          >
            {(
              [
                { id: 'invoice', label: '① 随時請求書チェック' },
                { id: 'closing10', label: '② 10日締め支払処理' },
                { id: 'compare', label: '2業務を並べて確認' },
              ] as const
            ).map((item) => {
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTab(item.id)}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
                    isActive
                      ? 'bg-white text-[#1D4E89] shadow-sm'
                      : 'text-[#475569] hover:text-[#1E293B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diagram Canvas */}
        {tab === 'compare' ? (
          <div className="space-y-8 animate-soft-fade-in">
            <StepRow
              steps={WORKFLOW_INVOICE}
              selectedStepNo={selectedInvoiceStep}
              onSelect={setSelectedInvoiceStep}
              accentLabel="① 随時請求書チェック（freee会計）"
            />
            <div className="border-t border-[#E2E8F0]" />
            <StepRow
              steps={WORKFLOW_CLOSING10}
              selectedStepNo={selectedClosingStep}
              onSelect={setSelectedClosingStep}
              accentLabel="② 10日締め支払処理（月末締め・翌月10日払い／協力業者向け）"
            />

            {/* Compact side-by-side selected note */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-semibold text-[#1D4E89] tabular-nums">
                    ① STEP {selectedInvoiceStep}：{WORKFLOW_INVOICE[selectedInvoiceStep - 1].title}
                  </span>
                  {WORKFLOW_INVOICE[selectedInvoiceStep - 1].isCandidate && (
                    <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                      確認候補
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[#475569] leading-[1.75]">
                  {WORKFLOW_INVOICE[selectedInvoiceStep - 1].manualDetail}
                </p>
              </div>
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[12px] font-semibold text-[#1D4E89] tabular-nums">
                    ② STEP {selectedClosingStep}：{WORKFLOW_CLOSING10[selectedClosingStep - 1].title}
                  </span>
                  {WORKFLOW_CLOSING10[selectedClosingStep - 1].isCandidate && (
                    <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                      確認候補
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[#475569] leading-[1.75]">
                  {WORKFLOW_CLOSING10[selectedClosingStep - 1].manualDetail}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-soft-fade-in">
            <StepRow
              steps={activeSteps}
              selectedStepNo={activeStepNo}
              onSelect={(num) =>
                tab === 'closing10'
                  ? setSelectedClosingStep(num)
                  : setSelectedInvoiceStep(num)
              }
            />

            {/* Step notes strip */}
            {activeStep.note && (
              <div className="mt-4 flex items-start gap-2 text-[12px] text-[#475569] px-1">
                <AlertCircle
                  className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium text-[#334155]">
                    STEP {activeStep.stepNo} 補足ルール：
                  </strong>
                  {activeStep.note}
                </span>
              </div>
            )}

            {/* Calm Detail Card */}
            <div
              key={`${tab}-${activeStep.stepNo}`}
              className="mt-5 bg-white border border-[#E2E8F0] rounded-lg overflow-hidden animate-soft-fade-in"
            >
              <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-[12px] font-semibold text-[#1D4E89] tabular-nums">
                    STEP {activeStep.stepNo} / 7
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#1E293B]">
                    {activeStep.title}
                  </h3>
                  <span className="text-[12px] text-[#64748B]">
                    担当：{activeStep.owner}
                  </span>
                </div>
                {activeStep.isCandidate && (
                  <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                    確認候補（仮説）
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
                <div className="p-5">
                  <p className="text-[11px] font-semibold text-[#64748B] mb-2">
                    マニュアル記載の作業内容
                  </p>
                  <p className="text-[13.5px] text-[#334155] leading-[1.8]">
                    {activeStep.manualDetail}
                  </p>
                </div>

                <div className="p-5 bg-[#FFFBEB]/30">
                  <p className="text-[11px] font-semibold text-[#B45309] mb-2">
                    よくある負担・懸念（仮説）
                  </p>
                  <p className="text-[13.5px] text-[#334155] leading-[1.8]">
                    {activeStep.hypothesis}
                  </p>
                </div>

                <div className="p-5 bg-[#ECFDF5]/35">
                  <p className="text-[11px] font-semibold text-[#047857] mb-2">
                    改善の方向性イメージ
                  </p>
                  <p className="text-[13.5px] text-[#334155] leading-[1.8]">
                    {activeStep.direction}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quiet reminder under diagram */}
        <p className="mt-5 text-[12px] text-[#64748B]">
          ※実運用と異なる点・省略されている例外手順があれば、この場でご指摘ください。
        </p>
      </div>
    </section>
  );
}
