import Link from "next/link";
import { lineSeedTW } from "../fonts";
import { SiteFooter, SiteHeader } from "../site-chrome";

// 實習 Agent 產品介紹頁
// 版面、色彩、字級皆對齊現有的 app/aboutus/page.tsx，說明見 site-chrome.tsx。

const steps = [
  {
    step: "01",
    title: "盤點你的方向",
    body: "先聊聊你的科系、想投的產業與時間，幫你把「好像什麼都可以」收斂成三、四個具體目標。",
  },
  {
    step: "02",
    title: "一起改履歷",
    body: "針對每個目標職缺，逐段檢視你的履歷，指出哪裡太籠統、哪些經驗值得放大，並給可直接套用的寫法。",
  },
  {
    step: "03",
    title: "模擬面試練手感",
    body: "依職缺出題，一題一題陪你練；答完立刻回饋，讓你在正式面試前就先跑過一遍。",
  },
];

export default function InternshipAgentPage() {
  return (
    <div
      className={`${lineSeedTW.className} min-h-screen bg-[#FBFBFA] text-gray-800 font-sans selection:bg-blue-100 selection:text-blue-700`}
    >
      <SiteHeader />

      <main className="pt-12 pb-16">
        {/* Hero */}
        <section className="max-w-3xl mx-auto text-center px-4 pt-8 pb-14">
          <span className="text-[#2563EB] font-semibold text-xs tracking-[0.25em] uppercase block mb-4">
            I N T E R N S H I P &nbsp; A G E N T
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.25] mb-8">
            找實習這件事，
            <br />
            有人陪你一起跑。
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            不是再丟給你一份「投履歷技巧懶人包」，而是從你的實際情況出發，陪你把履歷改好、把面試練熟，一路走到真的投出去、拿到回音。
          </p>
        </section>

        {/* 三個步驟 */}
        <section className="max-w-5xl mx-auto px-4 mb-24">
          <h2 className="text-gray-900 font-bold text-lg mb-6 text-center">
            它會怎麼幫你
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item) => (
              <li
                key={item.step}
                className="bg-white border border-gray-100/80 rounded-2xl p-8 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow"
              >
                <span className="text-[#2563EB] text-2xl font-bold block mb-4">
                  {item.step}
                </span>
                <h3 className="text-gray-900 font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 適合誰 */}
        <section className="bg-[#F8F7F4] py-16 px-4 mb-20 border-y border-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-gray-900 font-bold text-xl md:text-2xl mb-6">
              如果你有這些狀況，它幫得上忙
            </h2>
            <ul className="text-gray-600 text-sm md:text-base leading-relaxed space-y-3">
              <li>履歷改了很多版，但不確定到底哪一版比較好。</li>
              <li>想投實習，卻不知道自己的經歷適合什麼職缺。</li>
              <li>面試前只能自己對著鏡子練，沒有人給回饋。</li>
            </ul>
          </div>
        </section>

        {/* CTA：尚在開發中 */}
        <section className="max-w-3xl mx-auto text-center px-4 mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
            準備好要開始了嗎？
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xl mx-auto">
            實習 Agent 正在收尾，還沒開放試用。上線後我們會在共學牆與電子報第一時間通知你。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="bg-gray-100 text-gray-400 font-medium text-sm px-6 py-2.5 rounded-full inline-flex items-center cursor-not-allowed"
            >
              還在開發中
            </button>
            <Link
              href="/ai-toolbox"
              className="bg-white border border-[#2563EB] text-[#2563EB] hover:bg-blue-50 font-medium text-sm px-6 py-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              先看看其他工具
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
