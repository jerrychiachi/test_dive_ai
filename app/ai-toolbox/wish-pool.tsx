"use client";

import { FormEvent, useState } from "react";
import styles from "./ai-toolbox.module.css";

// 工具許願池
//
// 讓大家說出「希望有什麼工具」，作為之後決定要開發哪些工具的依據。
//
// 目前沒有後端，新許願只存在於當前瀏覽階段的 React state，重新整理頁面就會
// 消失——做法與共學牆的留言區一致（見 feature/wall-page 的 CommentSection）。
// 之後接上資料庫時，改成寫入後端並讀取真實的敲碗數即可。
//
// TODO（待負責人確認）：許願要不要限定登入後才能送出？敲碗數要不要做成
// 可即時投票？這兩題會影響要不要接 Auth，先標註不自行決定。

type Wish = {
  id: string;
  text: string;
  votes: number;
  meta: string;
};

// 展示用的既有許願，之後改為從資料庫讀取
const seedWishes: Wish[] = [
  {
    id: "seed-1",
    text: "希望有工具可以幫我看程式碼哪裡錯，還要說明為什麼錯。",
    votes: 18,
    meta: "資工系 · 3 天前",
  },
  {
    id: "seed-2",
    text: "想要能把上課錄音整理成筆記重點的工具。",
    votes: 14,
    meta: "傳播系 · 5 天前",
  },
  {
    id: "seed-3",
    text: "英文論文可以邊翻譯邊解釋專有名詞就太好了。",
    votes: 11,
    meta: "生科系 · 上週",
  },
];

export function WishPool() {
  const [wishes, setWishes] = useState<Wish[]>(seedWishes);
  const [draft, setDraft] = useState("");
  const [justSent, setJustSent] = useState(false);

  const canSubmit = draft.trim().length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return; // 空白不可送出（按鈕本身也已 disabled，這裡是防呆）

    setWishes((prev) => [
      { id: `local-${prev.length}`, text, votes: 1, meta: "剛剛許願 · 你" },
      ...prev,
    ]);
    setDraft("");
    setJustSent(true);
  }

  return (
    <div className={styles.wishLayout}>
      <form className={styles.wishForm} onSubmit={handleSubmit}>
        <h3>你希望有什麼工具？</h3>
        <p>
          想到什麼都可以說，不用寫得很完整。我們會把大家敲碗最多的需求，排進接下來的開發順序。
        </p>

        <label htmlFor="wish-input">你的許願</label>
        <textarea
          id="wish-input"
          className={styles.wishInput}
          name="wish"
          placeholder="例如：希望有工具可以幫我把訪談逐字稿整理成重點。"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setJustSent(false);
          }}
        />

        <button className={styles.wishSubmit} type="submit" disabled={!canSubmit}>
          送出許願
        </button>

        <p className={styles.wishNote} aria-live="polite">
          {justSent
            ? "收到了！你的許願已經加到右邊的清單（目前為展示版，重新整理就會消失）。"
            : "目前為展示版，不會儲存或傳送你填的內容。"}
        </p>
      </form>

      <div className={styles.wishListWrap}>
        <h3>大家正在敲碗</h3>
        <ul className={styles.wishList} data-wish-list>
          {wishes.map((wish) => (
            <li className={styles.wishItem} key={wish.id}>
              <span className={styles.wishVotes} aria-label={`${wish.votes} 人敲碗`}>
                {wish.votes}
              </span>
              <div className={styles.wishBody}>
                <p className={styles.wishText}>{wish.text}</p>
                <p className={styles.wishMeta}>{wish.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
