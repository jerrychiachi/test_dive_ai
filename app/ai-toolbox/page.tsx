import Link from "next/link";
import { lineSeedTW } from "./fonts";
import { SiteFooter, SiteHeader } from "./site-chrome";

// AI 工具箱 首頁
// 版面、色彩、字級皆對齊現有的 app/aboutus/page.tsx，讓本頁與站上其他頁面
// 看起來屬於同一個網站。主色沿用 aboutus 的 #2563EB，相關說明見 site-chrome.tsx。
//
// 工具以「使用情境」分組，而非依技術類型分類：使用者通常知道自己卡在哪件事，
// 但不知道該用哪個 AI。分組名稱盡量對齊頁尾 Collections 既有的說法
// （職涯準備 / 研究與報告 / 新手入門包），方便日後與其他分頁互相導流。

type Tool = {
  name: string;
  summary: string;
  href?: string; // 有連結代表已可使用；無連結代表尚在開發中
  tag: string;
};

type Scenario = {
  id: string;
  title: string;
  lead: string;
  tools: Tool[];
};

const scenarios: Scenario[] = [
  {
    id: "career",
    title: "找實習、準備求職",
    lead: "從還沒想清楚要投什麼，到履歷、面試都準備好。",
    tools: [
      {
        name: "實習 Agent",
        summary:
          "從找實習、改履歷到模擬面試，一步步陪你把「想投但不知道怎麼開始」變成「已經投出去了」。",
        href: "/ai-toolbox/internship-agent",
        tag: "可以試用",
      },
      {
        name: "履歷健檢",
        summary:
          "把履歷貼上來，AI 會逐段點出哪裡太模糊、哪裡可以量化，並給出可以直接改的建議。",
        tag: "還在開發中",
      },
      {
        name: "面試模擬器",
        summary:
          "依你應徵的職缺出題，一題一題陪你練，答完即時回饋，讓正式面試不再是第一次。",
        tag: "還在開發中",
      },
    ],
  },
  {
    id: "research",
    title: "寫報告、做研究",
    lead: "資料讀不完、報告不知道怎麼開頭的時候。",
    tools: [
      {
        name: "報告小幫手",
        summary:
          "上傳資料與大綱，協助你整理成結構清楚的簡報或書面報告，附上引用來源方便查證。",
        tag: "還在開發中",
      },
      {
        name: "文獻速讀",
        summary:
          "把長篇論文或研究報告整理成重點摘要，並標出原文位置，讓你知道該回頭讀哪一段。",
        tag: "還在開發中",
      },
    ],
  },
  {
    id: "starter",
    title: "剛開始用 AI",
    lead: "還在摸索階段，想先知道能拿它做什麼。",
    tools: [
      {
        name: "提示詞入門包",
        summary:
          "整理常用的提問範本與情境對照表，照著改幾個字就能用，先累積手感再談進階技巧。",
        tag: "還在開發中",
      },
    ],
  },
];

export default function AiToolboxPage() {
  return (
    <div
      className={`${lineSeedTW.className} min-h-screen bg-[#FBFBFA] text-gray-800 font-sans selection:bg-blue-100 selection:text-blue-700`}
    >
      <SiteHeader />

      <main className="pt-12 pb-16">
        {/* Hero */}
        <section className="max-w-3xl mx-auto text-center px-4 pt-8 pb-14">
          <span className="text-[#2563EB] font-semibold text-xs tracking-[0.25em] uppercase block mb-4">
            A I &nbsp; T O O L B O X
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.25] mb-8">
            把 AI，
            <br />
            變成隨手可用的即戰力。
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            這裡收錄我們為共學夥伴打造的小工具。每一個都對準一個具體、真的會卡住你的情境——先解決那件事，而不是給你一個什麼都能做、卻不知從何用起的大模型。
          </p>
        </section>

        {/* 依情境分類的工具清單 */}
        <section id="tools" className="max-w-5xl mx-auto px-4 mb-24 scroll-mt-28">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 font-bold text-xl md:text-2xl mb-3">
              依情境找工具
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xl mx-auto">
              不用先想「該用哪個 AI」，先找到你現在卡住的那件事。
            </p>
          </div>

          <div className="flex flex-col gap-14">
            {scenarios.map((scenario) => (
              <div key={scenario.id}>
                <div className="border-l-2 border-[#2563EB] pl-4 mb-6">
                  <h3 className="text-gray-900 font-bold text-lg">
                    {scenario.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{scenario.lead}</p>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {scenario.tools.map((tool) => (
                    <li key={tool.name} className="flex">
                      <ToolCard tool={tool} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 使用方式說明 */}
        <section className="bg-[#F8F7F4] py-16 px-4 mb-20 border-y border-gray-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-gray-900 font-bold text-xl md:text-2xl text-center mb-10">
              工具箱怎麼用？
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                {
                  step: "01",
                  title: "先找情境",
                  body: "從上面的分類找到你現在卡住的那一步，不用先懂 AI。",
                },
                {
                  step: "02",
                  title: "挑一個工具",
                  body: "每個工具只處理一件事，照著它的流程走就好。",
                },
                {
                  step: "03",
                  title: "帶回你的成果",
                  body: "做完的履歷、報告或練習紀錄，都能直接帶去共學牆討論。",
                },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center">
                  <span className="text-[#2563EB] text-2xl font-bold block mb-3">
                    {item.step}
                  </span>
                  <h3 className="text-gray-900 font-bold text-base mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto text-center px-4 mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            想先看看工具長什麼樣子？
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/ai-toolbox/internship-agent"
              className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm px-6 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              認識實習 Agent
              <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="#"
              className="bg-white border border-[#2563EB] text-[#2563EB] hover:bg-blue-50 font-medium text-sm px-6 py-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              訂閱 Newsletter
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const available = Boolean(tool.href);

  return (
    <div className="w-full flex flex-col bg-white border border-gray-100/80 rounded-2xl p-6 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-gray-900 font-bold text-base">{tool.name}</h4>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
            available ? "bg-blue-50 text-[#2563EB]" : "bg-gray-100 text-gray-400"
          }`}
        >
          {tool.tag}
        </span>
      </div>

      <p className="flex-1 text-gray-500 text-sm leading-relaxed">
        {tool.summary}
      </p>

      <div className="mt-5">
        {available ? (
          <Link
            href={tool.href!}
            className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            進一步了解
            <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="bg-gray-100 text-gray-400 font-medium text-sm px-5 py-2.5 rounded-full inline-flex items-center cursor-not-allowed"
          >
            還在開發中
          </button>
        )}
      </div>
    </div>
  );
}
