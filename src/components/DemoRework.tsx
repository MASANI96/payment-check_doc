import { useState } from 'react';
import { ArrowRight, RotateCcw, AlertTriangle, CheckCircle2, FileText, Camera } from 'lucide-react';

type FlowMode = 'before' | 'after';

export function DemoRework() {
  const [mode, setMode] = useState<FlowMode>('before');

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8FAFC]">
        <div>
          <p className="text-[11px] font-semibold text-[#1D4E89] mb-0.5">
            改善イメージ ① / 随時請求書チェック
          </p>
          <h3 className="text-[17px] font-semibold text-[#1E293B]">
            freee会計 差戻し手戻りの解消
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="従来と改善案の切替"
          className="inline-flex items-center p-1 bg-[#E2E8F0]/70 rounded-lg self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'before'}
            onClick={() => setMode('before')}
            className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
              mode === 'before'
                ? 'bg-white text-[#B91C1C] shadow-sm'
                : 'text-[#475569] hover:text-[#1E293B]'
            }`}
          >
            従来の流れ（Before）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'after'}
            onClick={() => setMode('after')}
            className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]/40 ${
              mode === 'after'
                ? 'bg-white text-[#047857] shadow-sm'
                : 'text-[#475569] hover:text-[#1E293B]'
            }`}
          >
            改善案（After）
          </button>
        </div>
      </div>

      {/* Interactive Flow Diagram */}
      <div className="p-5 sm:p-6">
        {mode === 'before' ? (
          <div key="before" className="animate-soft-fade-in">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
              {/* Node 1 */}
              <div className="flex-1 p-3.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC]">
                <p className="text-[11px] text-[#64748B] font-medium">経理部</p>
                <p className="text-[13.5px] font-semibold text-[#1E293B] mt-0.5">
                  PDF化・手入力
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#94A3B8] mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              {/* Node 2 */}
              <div className="flex-1 p-3.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC]">
                <p className="text-[11px] text-[#64748B] font-medium">freee会計</p>
                <p className="text-[13.5px] font-semibold text-[#1E293B] mt-0.5">
                  承認申請を送信
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#94A3B8] mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              {/* Node 3 */}
              <div className="flex-1 p-3.5 rounded-md border border-[#FECACA] bg-[#FEF2F2]/60">
                <p className="text-[11px] text-[#B91C1C] font-medium">担当部署</p>
                <p className="text-[13.5px] font-semibold text-[#1E293B] mt-0.5">
                  確認・不備発見
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#DC2626] mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              {/* Node 4 */}
              <div className="flex-1 p-3.5 rounded-md border border-[#FECACA] bg-[#FEF2F2]">
                <div className="flex items-center gap-1 text-[11px] text-[#B91C1C] font-semibold">
                  <RotateCcw className="w-3 h-3 animate-soft-bounce-left" aria-hidden="true" />
                  <span>差戻し発生</span>
                </div>
                <p className="text-[13.5px] font-semibold text-[#991B1B] mt-0.5">
                  申請者＝経理へ戻る
                </p>
              </div>
            </div>

            {/* Animated Rework Loop SVG */}
            <div className="mt-2 px-2">
              <svg
                viewBox="0 0 800 54"
                className="w-full h-12 sm:h-14 overflow-visible"
                role="img"
                aria-label="不備発見時に申請者である経理部へ差し戻され、再修正と再申請の往復が発生する流れ"
              >
                <defs>
                  <marker
                    id="arrow-red"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
                  </marker>
                </defs>
                <path
                  d="M 700 4 L 700 28 Q 700 40 688 40 L 112 40 Q 100 40 100 28 L 100 8"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="2"
                  className="animate-flow-dash-red"
                  markerEnd="url(#arrow-red)"
                />
                <rect
                  x="230"
                  y="24"
                  width="340"
                  height="26"
                  rx="4"
                  fill="#FEF2F2"
                  stroke="#FECACA"
                  strokeWidth="1"
                />
                <text
                  x="400"
                  y="41"
                  textAnchor="middle"
                  className="fill-[#B91C1C] text-[12px] font-semibold"
                >
                  （改ざん防止仕様で）再修正・再申請 → 再確認の往復
                </text>
              </svg>
            </div>

            <div className="mt-2 flex items-start gap-2.5 p-3.5 rounded-md bg-[#FEF2F2]/70 border border-[#FECACA] text-[13px] text-[#7F1D1D]">
              <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                一度freee会計上で承認申請を出した後に修正が見つかると、申請者である経理部へ差し戻して再申請・再確認を繰り返すタイムロスが発生しやすくなります。
              </p>
            </div>
          </div>
        ) : (
          <div key="after" className="animate-soft-fade-in">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
              {/* Node 1 */}
              <div className="flex-1 p-3.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5]/60">
                <p className="text-[11px] text-[#047857] font-medium">受付・自動読取</p>
                <p className="text-[13.5px] font-semibold text-[#1E293B] mt-0.5">
                  メール自動取込・重複確認
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#059669] mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              {/* Node 2 */}
              <div className="flex-[1.35] p-3.5 rounded-md border-2 border-[#10B981] bg-[#ECFDF5]">
                <p className="text-[11px] text-[#047857] font-semibold">
                  投入前の確認画面（往復を吸収）
                </p>
                <p className="text-[13.5px] font-semibold text-[#064E3B] mt-0.5">
                  担当部署と確認・修正を完結
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#059669] mx-auto rotate-90 md:rotate-0 shrink-0" aria-hidden="true" />

              {/* Node 3 */}
              <div className="flex-1 p-3.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5]/60">
                <p className="text-[11px] text-[#047857] font-medium">freee会計</p>
                <p className="text-[13.5px] font-semibold text-[#1E293B] mt-0.5">
                  確定データのみ自動連携
                </p>
              </div>
            </div>

            {/* Smooth Green Flow Line */}
            <div className="mt-2 px-2">
              <svg
                viewBox="0 0 800 44"
                className="w-full h-11 overflow-visible"
                role="img"
                aria-label="確定データのみをfreee会計へ一度で連携するスムーズな流れ"
              >
                <defs>
                  <marker
                    id="arrow-green"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>
                <path
                  d="M 80 22 L 716 22"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2"
                  className="animate-flow-dash"
                  markerEnd="url(#arrow-green)"
                />
                <rect
                  x="255"
                  y="9"
                  width="290"
                  height="26"
                  rx="4"
                  fill="#ECFDF5"
                  stroke="#A7F3D0"
                  strokeWidth="1"
                />
                <text
                  x="400"
                  y="26"
                  textAnchor="middle"
                  className="fill-[#047857] text-[12px] font-semibold"
                >
                  差戻しゼロで、そのまま支払・消込準備へ
                </text>
              </svg>
            </div>

            <div className="mt-2 flex items-start gap-2.5 p-3.5 rounded-md bg-[#ECFDF5]/70 border border-[#A7F3D0] text-[13px] text-[#065F46]">
              <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                確認と軽微な修正をfreee会計への投入前に終えることで、改ざん防止による差戻し手戻りを避け、確定した内容だけを一度で連携するイメージです。
              </p>
            </div>
          </div>
        )}

        {/* Quiet Mini Previews for domain-specific rules */}
        <div className="mt-6 pt-5 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1E293B] mb-2">
              <FileText className="w-3.5 h-3.5 text-[#1D4E89]" aria-hidden="true" />
              <span>補足イメージ：複数現場コメントの自動整形</span>
            </div>
            <p className="text-[12px] text-[#475569] leading-relaxed mb-2">
              現場選択と金額入力から、マニュアル指定書式へ自動で整えてコメント欄へ反映できます。
            </p>
            <div className="px-3 py-2 bg-white border border-[#CBD5E1] rounded text-[12px] text-[#1E293B] tabular-nums font-medium leading-relaxed">
              工事NO：F-2601-04 港南地区解体工事 ¥320,000
              <br />
              工事NO：F-2601-09 駅前補修工事 ¥180,000
            </div>
          </div>

          <div className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#1E293B] mb-2">
              <Camera className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
              <span>補足イメージ：保険対応案件の添付確認アラート</span>
            </div>
            <p className="text-[12px] text-[#475569] leading-relaxed mb-2">
              請求内容に「保険」「事故」「修繕」等の記載がある場合、提出前に確認通知を表示します。
            </p>
            <div className="px-3 py-2 bg-[#FFFBEB] border border-[#FDE68A] rounded text-[12px] text-[#92400E] leading-relaxed">
              確認案内：「保険対応」の記載を検出しました。現場写真・事故状況資料が添付されているかご確認ください。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
