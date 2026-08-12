import Link from "next/link";
import { lineSeedTW } from "./fonts";

// AI 工具箱 首頁
// 色彩一律取自 AGENTS.md 的 design tokens：
//   Primary #6FC1CC / Secondary #32738F / Warm #F8C0A0
//   Onyx #0E0E2C / Slate #8C8CA1 / Dorian #ECF1F4 / Cloud #FAFCFE

type Tool = {
  name: string;
  description: string;
  href?: string; // 有連結代表已可使用；無連結代表尚在開發中
  tag: string;
};

const tools: Tool[] = [
  {
    name: "實習 Agent",
    description:
      "從找實習、改履歷到模擬面試，一步步陪你把「想投但不知道怎麼開始」變成「已經投出去了」。",
    href: "/ai-toolbox/internship-agent",
    tag: "可以試用",
  },
  {
    name: "履歷健檢",
    description:
      "把履歷貼上來，AI 會逐段點出哪裡太模糊、哪裡可以量化，並給出可以直接改的建議。",
    tag: "還在開發中",
  },
  {
    name: "報告小幫手",
    description:
      "上傳資料與大綱，協助你整理成結構清楚的簡報或書面報告，附上引用來源方便查證。",
    tag: "還在開發中",
  },
  {
    name: "面試模擬器",
    description:
      "依你應徵的職缺出題，一題一題陪你練，答完即時回饋，讓正式面試不再是第一次。",
    tag: "還在開發中",
  },
];

export default function AiToolboxPage() {
  return (
    <div
      className={`${lineSeedTW.className} min-h-screen bg-[#FAFCFE] text-[#0E0E2C] antialiased`}
    >
      <main className="mx-auto w-full max-w-5xl px-5 pb-20 pt-14 sm:px-6 sm:pt-20">
        {/* Hero */}
        <section className="max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-[#ECF1F4] px-3 py-1 text-xs font-bold tracking-wider text-[#32738F]">
            AI 工具箱
          </span>
          <h1 className="text-3xl font-extrabold leading-snug tracking-tight sm:text-4xl md:text-5xl md:leading-[1.2]">
            把 AI，變成你隨手可用的即戰力
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#32738F] sm:text-lg">
            這裡收錄我們為共學夥伴打造的小工具。每一個都對準一個具體、真的會卡住你的情境——先解決那件事，而不是給你一個什麼都能做、卻不知從何用起的大模型。
          </p>
        </section>

        {/* 工具清單 */}
        <section className="mt-12 sm:mt-16">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#8C8CA1]">
            目前的工具
          </h2>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {tools.map((tool) => (
              <li key={tool.name}>
                <ToolCard tool={tool} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const available = Boolean(tool.href);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#ECF1F4] bg-white p-6 shadow-[0_2px_16px_-8px_rgba(14,14,44,0.12)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[#0E0E2C]">{tool.name}</h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
            available
              ? "bg-[#6FC1CC]/20 text-[#32738F]"
              : "bg-[#ECF1F4] text-[#8C8CA1]"
          }`}
        >
          {tool.tag}
        </span>
      </div>

      <p className="flex-1 text-sm leading-relaxed text-[#8C8CA1]">
        {tool.description}
      </p>

      <div className="mt-5">
        {available ? (
          <Link
            href={tool.href!}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#32738F] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0E0E2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32738F] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            進一步了解
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full bg-[#ECF1F4] px-5 py-2.5 text-sm font-bold text-[#8C8CA1]"
          >
            還在開發中
          </button>
        )}
      </div>
    </div>
  );
}
