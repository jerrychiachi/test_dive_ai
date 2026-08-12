import Link from "next/link";
import { lineSeedTW } from "../fonts";

// 實習 Agent 產品介紹頁
// 色彩一律取自 AGENTS.md 的 design tokens。

const steps = [
  {
    title: "盤點你的方向",
    body: "先聊聊你的科系、想投的產業與時間，幫你把「好像什麼都可以」收斂成三、四個具體目標。",
  },
  {
    title: "一起改履歷",
    body: "針對每個目標職缺，逐段檢視你的履歷，指出哪裡太籠統、哪些經驗值得放大，並給可直接套用的寫法。",
  },
  {
    title: "模擬面試練手感",
    body: "依職缺出題，一題一題陪你練；答完立刻回饋，讓你在正式面試前就先跑過一遍。",
  },
];

export default function InternshipAgentPage() {
  return (
    <div
      className={`${lineSeedTW.className} min-h-screen bg-[#FAFCFE] text-[#0E0E2C] antialiased`}
    >
      <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-10 sm:px-6 sm:pt-14">
        {/* 返回 */}
        <Link
          href="/ai-toolbox"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-[#32738F] transition-colors hover:text-[#0E0E2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32738F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFCFE]"
        >
          <span aria-hidden="true">←</span>
          回 AI 工具箱
        </Link>

        {/* Hero */}
        <section className="mt-8">
          <span className="mb-4 inline-block rounded-full bg-[#F8C0A0]/40 px-3 py-1 text-xs font-bold tracking-wider text-[#32738F]">
            實習 Agent
          </span>
          <h1 className="text-3xl font-extrabold leading-snug tracking-tight sm:text-4xl md:leading-[1.2]">
            找實習這件事，有人陪你一起跑
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#32738F] sm:text-lg">
            不是再丟給你一份「投履歷技巧懶人包」，而是從你的實際情況出發，陪你把履歷改好、把面試練熟，一路走到真的投出去、拿到回音。
          </p>
        </section>

        {/* 它會怎麼幫你 */}
        <section className="mt-12">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#8C8CA1]">
            它會怎麼幫你
          </h2>
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-[#ECF1F4] bg-white p-5 sm:p-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#6FC1CC]/20 text-base font-extrabold text-[#32738F]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#0E0E2C]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8C8CA1]">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA：尚在開發中 */}
        <section className="mt-12 rounded-2xl border border-[#ECF1F4] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#0E0E2C]">準備好要開始了嗎？</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#8C8CA1]">
            實習 Agent 正在收尾，還沒開放試用。上線後我們會在共學牆與電子報第一時間通知你。
          </p>
          <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center rounded-full bg-[#ECF1F4] px-6 py-3 text-sm font-bold text-[#8C8CA1]"
            >
              還在開發中
            </button>
            <Link
              href="/ai-toolbox"
              className="inline-flex items-center justify-center rounded-full border border-[#32738F] px-6 py-3 text-sm font-bold text-[#32738F] transition-colors hover:bg-[#32738F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32738F] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              先看看其他工具
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
