// カード1枚の型定義
export type Card = {
  id: number;
  meridian: string; // 経絡名（例：手の太陰肺経）
  meridianKana: string; // 経絡名のかな
  group: "陰経" | "陽経";
  limb: "手" | "足";
  category: string; // 要穴の種類（例：井木穴）
  categoryKana: string; // 種類のかな
  readingText: string; // 画面表示用の読み札テキスト
  speechText: string; // 音声読み上げ用テキスト（ひらがな中心）
  answer: string; // 取り札（経穴名）
  answerKana: string; // 経穴名のかな
};
