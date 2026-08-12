import localFont from "next/font/local";

// 專案設計系統指定字體為 LINE Seed TW（見 AGENTS.md）。
// 全站 layout.tsx 目前仍載入預設的 Geist，屬共用檔案、不在本分頁負責範圍內，
// 因此這裡只在 ai-toolbox 分頁的範圍內載入 LINE Seed TW，套在本分頁的根容器上。
// 整合階段若統一由 layout 載入字體，可再移除這份局部設定。
export const lineSeedTW = localFont({
  src: [
    {
      path: "../../public/fonts/LINESeedTW_OTF_Rg.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/LINESeedTW_OTF_Bd.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/LINESeedTW_OTF_Eb.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-line-seed-tw",
});
