import Link from "next/link";

// 導覽列與頁尾：視覺完全對齊現有的 app/aboutus/page.tsx，
// 讓 AI 工具箱看起來與站上其他頁面是同一個網站。
//
// ⚠️ 整合階段注意：
// 1. 這裡沿用 aboutus 的主色 #2563EB。該色並不在 AGENTS.md 的 design tokens
//    清單內（tokens 的 Primary 為 #6FC1CC、Secondary 為 #32738F）。此處以
//    「與現有頁面視覺一致」為優先，待整合階段統一決定要改 tokens 或改頁面。
// 2. 導覽列／頁尾未來應抽成全站共用元件（放進 app/layout.tsx 或共用資料夾）。
//    目前為避免改到其他人負責的檔案，先放在 ai-toolbox 分頁範圍內。

const navLinks = [
  { label: "日報 | 學習地圖", href: "#" },
  { label: "共學牆", href: "#" },
  { label: "活動 | 課程", href: "#" },
  { label: "AI 工具箱", href: "/ai-toolbox", current: true },
  { label: "About us", href: "/aboutus" },
];

// aboutus 導覽列原本就有這顆「工具分類」按鈕（當時尚未接上任何目的地）。
// 工具箱既然改以情境分類，這裡讓它直接帶到分類區塊。
const toolsAnchor = "/ai-toolbox#tools";

function BoltIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-4 z-50 max-w-5xl mx-auto px-4">
      <nav className="bg-white/90 backdrop-blur-md border border-gray-200/80 shadow-sm rounded-full py-2.5 px-4 sm:px-6 flex items-center justify-between transition-all">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white font-bold shadow-sm">
            <BoltIcon className="w-5 h-5" />
          </div>
          <span className="font-bold text-gray-900 text-lg tracking-tight">
            DiveAI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={link.current ? "page" : undefined}
              className={`rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
                link.current
                  ? "text-[#2563EB] font-semibold"
                  : "hover:text-gray-900"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href={toolsAnchor}
            className="flex items-center gap-1 rounded hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            工具分類
            <svg
              className="w-3.5 h-3.5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            aria-label="搜尋"
            className="p-1.5 text-gray-500 hover:text-gray-800 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <Link
            href="#"
            className="border border-[#2563EB] text-[#2563EB] hover:bg-blue-50 text-xs font-semibold px-4 py-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Newsletter
          </Link>
        </div>
      </nav>
    </header>
  );
}

const footerPages = [
  { label: "日報 | 學習地圖", href: "#" },
  { label: "共學牆", href: "#" },
  { label: "活動 | 課程", href: "#" },
  { label: "AI 工具箱", href: "/ai-toolbox" },
  { label: "About us", href: "/aboutus" },
];

const footerCollections = [
  "新手入門包",
  "Vibe Coding 工具",
  "研究與報告",
  "職涯準備",
  "本週熱門",
];

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200/80 bg-white pt-16 pb-12 text-sm text-gray-600">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-100">
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded bg-[#2563EB] flex items-center justify-center text-white">
                  <BoltIcon className="w-4 h-4" />
                </div>
                <span className="font-bold text-gray-900 text-lg">DiveAI</span>
              </div>
              <p className="text-gray-900 font-bold text-base leading-snug">
                把 AI，
                <br />
                用在對的地方。
              </p>
            </div>

            <div>
              {/* 訂閱欄位尚未串接後端，這裡先以停用狀態呈現，避免給出點了沒反應的按鈕 */}
              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  placeholder="輸入 Email 訂閱日報"
                  disabled
                  className="flex-1 min-w-0 bg-gray-100/80 border-0 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 outline-none"
                />
                <button
                  type="button"
                  disabled
                  aria-label="送出訂閱（尚未開放）"
                  className="bg-gray-200 text-gray-400 rounded-xl p-2.5 flex items-center justify-center cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">每週 3 封，隨時可退訂。</p>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <h2 className="font-bold text-gray-900 text-xs tracking-wider uppercase mb-4">
                Pages
              </h2>
              <ul className="space-y-2.5 text-xs text-gray-500">
                {footerPages.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="rounded hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-bold text-gray-900 text-xs tracking-wider uppercase mb-4">
                Collections
              </h2>
              <ul className="space-y-2.5 text-xs text-gray-500">
                {footerCollections.map((label) => (
                  <li key={label}>
                    <Link
                      href="#"
                      className="rounded hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-bold text-gray-900 text-xs tracking-wider uppercase mb-4">
                Social
              </h2>
              <ul className="space-y-2.5 text-xs text-gray-500">
                {["Instagram", "YouTube", "Facebook"].map((label) => (
                  <li key={label}>
                    <Link
                      href="#"
                      className="rounded hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>DiveAI © 2026</p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="rounded hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="#"
              className="rounded hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
