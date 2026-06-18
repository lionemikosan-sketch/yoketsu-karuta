import { useState } from "react";
import type { Card } from "../types";
import { meridianList } from "../data/cards";

type Props = {
  cards: Card[];
  initialSelected: number[];
  onApply: (ids: number[]) => void;
  onCancel: () => void;
};

// 五兪穴の並び（井・滎・兪・経・合）。各経絡のカードはこの順に並んでいる
const POSITIONS = ["井", "滎", "兪", "経", "合"];

// 使う札を手動で選ぶパネル
// 経絡（行）× 五兪穴（列）の表形式で、タップ／まとめ選択しやすくする
export default function CardSelect({
  cards,
  initialSelected,
  onApply,
  onCancel,
}: Props) {
  const [selected, setSelected] = useState<Set<number>>(
    () => new Set(initialSelected),
  );

  // 経絡ごとに5枚へグループ化（id順＝井滎兪経合の順）
  const groups = meridianList.map((meridian) => ({
    meridian,
    cards: cards.filter((c) => c.meridian === meridian),
  }));

  // 複数idをまとめてON/OFF
  const setMany = (ids: number[], on: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
      return next;
    });
  };

  // 1枚のトグル
  const toggleOne = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // 経絡行のトグル（5枚すべて入っていれば外す、そうでなければ全部入れる）
  const toggleMeridian = (groupCards: Card[]) => {
    const allOn = groupCards.every((c) => selected.has(c.id));
    setMany(
      groupCards.map((c) => c.id),
      !allOn,
    );
  };

  const selectAll = () => setSelected(new Set(cards.map((c) => c.id)));
  const clearAll = () => setSelected(new Set());
  // 条件に合う札を選択に追加
  const addGroup = (pred: (c: Card) => boolean) =>
    setMany(cards.filter(pred).map((c) => c.id), true);

  const count = selected.size;

  return (
    <section className="select-panel">
      <div className="select-head">
        <h2>使う札を選ぶ</h2>
        <button className="btn small" onClick={onCancel}>
          閉じる
        </button>
      </div>
      <p className="select-desc">
        使う札をタップで選びます。経絡名をタップすると、その経絡の5穴を
        まとめて選択／解除できます。
      </p>

      {/* 一括選択ボタン */}
      <div className="quick-buttons">
        <button className="btn small" onClick={selectAll}>
          全選択
        </button>
        <button className="btn small" onClick={clearAll}>
          全解除
        </button>
        <button
          className="btn small"
          onClick={() => addGroup((c) => c.group === "陰経")}
        >
          ＋陰経
        </button>
        <button
          className="btn small"
          onClick={() => addGroup((c) => c.group === "陽経")}
        >
          ＋陽経
        </button>
        <button
          className="btn small"
          onClick={() => addGroup((c) => c.limb === "手")}
        >
          ＋手の経
        </button>
        <button
          className="btn small"
          onClick={() => addGroup((c) => c.limb === "足")}
        >
          ＋足の経
        </button>
      </div>

      <p className="grid-count">
        選択中 <strong>{count}</strong> 枚
        {count !== 30 && <span className="count-note">（試合は30枚）</span>}
      </p>

      {/* 経絡 × 五兪穴の表 */}
      <div className="meridian-list">
        {groups.map((g) => {
          const sel = g.cards.filter((c) => selected.has(c.id)).length;
          const state =
            sel === g.cards.length ? " full" : sel > 0 ? " partial" : "";
          return (
            <div className="meridian-block" key={g.meridian}>
              <button
                className={"meridian-head" + state}
                onClick={() => toggleMeridian(g.cards)}
              >
                <span className="m-name">{g.meridian}</span>
                <span className="m-count">
                  {sel}/{g.cards.length}
                </span>
              </button>
              <div className="meridian-row">
                {g.cards.map((c, i) => {
                  const on = selected.has(c.id);
                  return (
                    <button
                      key={c.id}
                      className={"select-cell" + (on ? " on" : "")}
                      onClick={() => toggleOne(c.id)}
                      aria-pressed={on}
                    >
                      <span className="cell-pos">{POSITIONS[i]}</span>
                      <span className="cell-answer">{c.answer}</span>
                      <span className="cell-kana">{c.answerKana}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="select-foot">
        <button
          className="btn primary"
          onClick={() => onApply([...selected].sort((a, b) => a - b))}
          disabled={count === 0}
        >
          この{count}枚で読み上げる
        </button>
      </div>
    </section>
  );
}
