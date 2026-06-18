import type { Card } from "../types";

// OCRの生テキストを照合用に正規化する
// （空白・改行・記号を除去して、純粋な文字の並びにする）
export function normalize(text: string): string {
  return text
    .replace(/\s+/g, "")
    .replace(/[、。・,.\-―—_|｜/／\\()（）「」『』\[\]]/g, "");
}

// OCRテキストから、60枚のうち写っていると思われるカードのidを返す
// 正解が60個に限定されているので「既知の経穴名がテキスト内にあるか」で判定する
export function matchCardIds(ocrText: string, cards: Card[]): number[] {
  const text = normalize(ocrText);
  const ids: number[] = [];
  for (const card of cards) {
    const answer = normalize(card.answer);
    // 経穴名がそのまま含まれていれば一致とみなす
    if (answer.length > 0 && text.includes(answer)) {
      ids.push(card.id);
    }
  }
  return ids;
}
