import { DemoRework } from './DemoRework';
import { DemoReconciliation } from './DemoReconciliation';
import { DemoDisposalMarker } from './DemoDisposalMarker';
import { DemoInvoiceAiList } from './DemoInvoiceAiList';
import { DemoClosingExport } from './DemoClosingExport';

export function BeforeAfterSection() {
  return (
    <section
      id="improvements"
      className="py-20 sm:py-24 px-5 sm:px-8 border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="max-w-[760px] mb-10">
          <p className="text-[12px] font-semibold text-[#1D4E89] tracking-wide mb-2 tabular-nums">
            04 / 改善アプローチの具体例
          </p>
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#1E293B] tracking-tight text-balance">
            「ここをこう変えてみては？」改善イメージ
          </h2>
          <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
            もし現状の手作業が負担になっているようでしたら、このような動きに見直すことも可能です。各イメージはボタンで何度でもご覧いただけます。
          </p>
        </div>

        <div className="space-y-8">
          <DemoRework />
          <DemoReconciliation />
          <DemoDisposalMarker />
          <DemoInvoiceAiList />
          <DemoClosingExport />
        </div>
      </div>
    </section>
  );
}
