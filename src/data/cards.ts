import type { Card } from "../types";

// 要穴カルタ 全60枚（12経絡 × 五兪穴5種）
// readingText: 画面表示用 / speechText: 音声用（ひらがな中心で誤読を防ぐ）
export const cards: Card[] = [
  // 手の太陰肺経
  { id: 1, meridian: "手の太陰肺経", meridianKana: "てのたいいんはいけい", group: "陰経", limb: "手", category: "井木穴", categoryKana: "せいもくけつ", readingText: "手の太陰肺経 井木穴", speechText: "てのたいいんはいけい せいもくけつ", answer: "少商", answerKana: "しょうしょう" },
  { id: 2, meridian: "手の太陰肺経", meridianKana: "てのたいいんはいけい", group: "陰経", limb: "手", category: "滎火穴", categoryKana: "えいかけつ", readingText: "手の太陰肺経 滎火穴", speechText: "てのたいいんはいけい えいかけつ", answer: "魚際", answerKana: "ぎょさい" },
  { id: 3, meridian: "手の太陰肺経", meridianKana: "てのたいいんはいけい", group: "陰経", limb: "手", category: "兪土穴", categoryKana: "ゆどけつ", readingText: "手の太陰肺経 兪土穴", speechText: "てのたいいんはいけい ゆどけつ", answer: "太淵", answerKana: "たいえん" },
  { id: 4, meridian: "手の太陰肺経", meridianKana: "てのたいいんはいけい", group: "陰経", limb: "手", category: "経金穴", categoryKana: "けいきんけつ", readingText: "手の太陰肺経 経金穴", speechText: "てのたいいんはいけい けいきんけつ", answer: "経渠", answerKana: "けいきょ" },
  { id: 5, meridian: "手の太陰肺経", meridianKana: "てのたいいんはいけい", group: "陰経", limb: "手", category: "合水穴", categoryKana: "ごうすいけつ", readingText: "手の太陰肺経 合水穴", speechText: "てのたいいんはいけい ごうすいけつ", answer: "尺沢", answerKana: "しゃくたく" },

  // 手の陽明大腸経
  { id: 6, meridian: "手の陽明大腸経", meridianKana: "てのようめいだいちょうけい", group: "陽経", limb: "手", category: "井金穴", categoryKana: "せいきんけつ", readingText: "手の陽明大腸経 井金穴", speechText: "てのようめいだいちょうけい せいきんけつ", answer: "商陽", answerKana: "しょうよう" },
  { id: 7, meridian: "手の陽明大腸経", meridianKana: "てのようめいだいちょうけい", group: "陽経", limb: "手", category: "滎水穴", categoryKana: "えいすいけつ", readingText: "手の陽明大腸経 滎水穴", speechText: "てのようめいだいちょうけい えいすいけつ", answer: "二間", answerKana: "じかん" },
  { id: 8, meridian: "手の陽明大腸経", meridianKana: "てのようめいだいちょうけい", group: "陽経", limb: "手", category: "兪木穴", categoryKana: "ゆもくけつ", readingText: "手の陽明大腸経 兪木穴", speechText: "てのようめいだいちょうけい ゆもくけつ", answer: "三間", answerKana: "さんかん" },
  { id: 9, meridian: "手の陽明大腸経", meridianKana: "てのようめいだいちょうけい", group: "陽経", limb: "手", category: "経火穴", categoryKana: "けいかけつ", readingText: "手の陽明大腸経 経火穴", speechText: "てのようめいだいちょうけい けいかけつ", answer: "陽渓", answerKana: "ようけい" },
  { id: 10, meridian: "手の陽明大腸経", meridianKana: "てのようめいだいちょうけい", group: "陽経", limb: "手", category: "合土穴", categoryKana: "ごうどけつ", readingText: "手の陽明大腸経 合土穴", speechText: "てのようめいだいちょうけい ごうどけつ", answer: "曲池", answerKana: "きょくち" },

  // 足の陽明胃経
  { id: 11, meridian: "足の陽明胃経", meridianKana: "あしのようめいいけい", group: "陽経", limb: "足", category: "井金穴", categoryKana: "せいきんけつ", readingText: "足の陽明胃経 井金穴", speechText: "あしのようめいいけい せいきんけつ", answer: "厲兌", answerKana: "れいだ" },
  { id: 12, meridian: "足の陽明胃経", meridianKana: "あしのようめいいけい", group: "陽経", limb: "足", category: "滎水穴", categoryKana: "えいすいけつ", readingText: "足の陽明胃経 滎水穴", speechText: "あしのようめいいけい えいすいけつ", answer: "内庭", answerKana: "ないてい" },
  { id: 13, meridian: "足の陽明胃経", meridianKana: "あしのようめいいけい", group: "陽経", limb: "足", category: "兪木穴", categoryKana: "ゆもくけつ", readingText: "足の陽明胃経 兪木穴", speechText: "あしのようめいいけい ゆもくけつ", answer: "陥谷", answerKana: "かんこく" },
  { id: 14, meridian: "足の陽明胃経", meridianKana: "あしのようめいいけい", group: "陽経", limb: "足", category: "経火穴", categoryKana: "けいかけつ", readingText: "足の陽明胃経 経火穴", speechText: "あしのようめいいけい けいかけつ", answer: "解渓", answerKana: "かいけい" },
  { id: 15, meridian: "足の陽明胃経", meridianKana: "あしのようめいいけい", group: "陽経", limb: "足", category: "合土穴", categoryKana: "ごうどけつ", readingText: "足の陽明胃経 合土穴", speechText: "あしのようめいいけい ごうどけつ", answer: "足三里", answerKana: "あしさんり" },

  // 足の太陰脾経
  { id: 16, meridian: "足の太陰脾経", meridianKana: "あしのたいいんひけい", group: "陰経", limb: "足", category: "井木穴", categoryKana: "せいもくけつ", readingText: "足の太陰脾経 井木穴", speechText: "あしのたいいんひけい せいもくけつ", answer: "隠白", answerKana: "いんぱく" },
  { id: 17, meridian: "足の太陰脾経", meridianKana: "あしのたいいんひけい", group: "陰経", limb: "足", category: "滎火穴", categoryKana: "えいかけつ", readingText: "足の太陰脾経 滎火穴", speechText: "あしのたいいんひけい えいかけつ", answer: "大都", answerKana: "だいと" },
  { id: 18, meridian: "足の太陰脾経", meridianKana: "あしのたいいんひけい", group: "陰経", limb: "足", category: "兪土穴", categoryKana: "ゆどけつ", readingText: "足の太陰脾経 兪土穴", speechText: "あしのたいいんひけい ゆどけつ", answer: "太白", answerKana: "たいはく" },
  { id: 19, meridian: "足の太陰脾経", meridianKana: "あしのたいいんひけい", group: "陰経", limb: "足", category: "経金穴", categoryKana: "けいきんけつ", readingText: "足の太陰脾経 経金穴", speechText: "あしのたいいんひけい けいきんけつ", answer: "商丘", answerKana: "しょうきゅう" },
  { id: 20, meridian: "足の太陰脾経", meridianKana: "あしのたいいんひけい", group: "陰経", limb: "足", category: "合水穴", categoryKana: "ごうすいけつ", readingText: "足の太陰脾経 合水穴", speechText: "あしのたいいんひけい ごうすいけつ", answer: "陰陵泉", answerKana: "いんりょうせん" },

  // 手の少陰心経
  { id: 21, meridian: "手の少陰心経", meridianKana: "てのしょういんしんけい", group: "陰経", limb: "手", category: "井木穴", categoryKana: "せいもくけつ", readingText: "手の少陰心経 井木穴", speechText: "てのしょういんしんけい せいもくけつ", answer: "少衝", answerKana: "しょうしょう" },
  { id: 22, meridian: "手の少陰心経", meridianKana: "てのしょういんしんけい", group: "陰経", limb: "手", category: "滎火穴", categoryKana: "えいかけつ", readingText: "手の少陰心経 滎火穴", speechText: "てのしょういんしんけい えいかけつ", answer: "少府", answerKana: "しょうふ" },
  { id: 23, meridian: "手の少陰心経", meridianKana: "てのしょういんしんけい", group: "陰経", limb: "手", category: "兪土穴", categoryKana: "ゆどけつ", readingText: "手の少陰心経 兪土穴", speechText: "てのしょういんしんけい ゆどけつ", answer: "神門", answerKana: "しんもん" },
  { id: 24, meridian: "手の少陰心経", meridianKana: "てのしょういんしんけい", group: "陰経", limb: "手", category: "経金穴", categoryKana: "けいきんけつ", readingText: "手の少陰心経 経金穴", speechText: "てのしょういんしんけい けいきんけつ", answer: "霊道", answerKana: "れいどう" },
  { id: 25, meridian: "手の少陰心経", meridianKana: "てのしょういんしんけい", group: "陰経", limb: "手", category: "合水穴", categoryKana: "ごうすいけつ", readingText: "手の少陰心経 合水穴", speechText: "てのしょういんしんけい ごうすいけつ", answer: "少海", answerKana: "しょうかい" },

  // 手の太陽小腸経
  { id: 26, meridian: "手の太陽小腸経", meridianKana: "てのたいようしょうちょうけい", group: "陽経", limb: "手", category: "井金穴", categoryKana: "せいきんけつ", readingText: "手の太陽小腸経 井金穴", speechText: "てのたいようしょうちょうけい せいきんけつ", answer: "少沢", answerKana: "しょうたく" },
  { id: 27, meridian: "手の太陽小腸経", meridianKana: "てのたいようしょうちょうけい", group: "陽経", limb: "手", category: "滎水穴", categoryKana: "えいすいけつ", readingText: "手の太陽小腸経 滎水穴", speechText: "てのたいようしょうちょうけい えいすいけつ", answer: "前谷", answerKana: "ぜんこく" },
  { id: 28, meridian: "手の太陽小腸経", meridianKana: "てのたいようしょうちょうけい", group: "陽経", limb: "手", category: "兪木穴", categoryKana: "ゆもくけつ", readingText: "手の太陽小腸経 兪木穴", speechText: "てのたいようしょうちょうけい ゆもくけつ", answer: "後渓", answerKana: "こうけい" },
  { id: 29, meridian: "手の太陽小腸経", meridianKana: "てのたいようしょうちょうけい", group: "陽経", limb: "手", category: "経火穴", categoryKana: "けいかけつ", readingText: "手の太陽小腸経 経火穴", speechText: "てのたいようしょうちょうけい けいかけつ", answer: "陽谷", answerKana: "ようこく" },
  { id: 30, meridian: "手の太陽小腸経", meridianKana: "てのたいようしょうちょうけい", group: "陽経", limb: "手", category: "合土穴", categoryKana: "ごうどけつ", readingText: "手の太陽小腸経 合土穴", speechText: "てのたいようしょうちょうけい ごうどけつ", answer: "小海", answerKana: "しょうかい" },

  // 足の太陽膀胱経
  { id: 31, meridian: "足の太陽膀胱経", meridianKana: "あしのたいようぼうこうけい", group: "陽経", limb: "足", category: "井金穴", categoryKana: "せいきんけつ", readingText: "足の太陽膀胱経 井金穴", speechText: "あしのたいようぼうこうけい せいきんけつ", answer: "至陰", answerKana: "しいん" },
  { id: 32, meridian: "足の太陽膀胱経", meridianKana: "あしのたいようぼうこうけい", group: "陽経", limb: "足", category: "滎水穴", categoryKana: "えいすいけつ", readingText: "足の太陽膀胱経 滎水穴", speechText: "あしのたいようぼうこうけい えいすいけつ", answer: "足通谷", answerKana: "あしつうこく" },
  { id: 33, meridian: "足の太陽膀胱経", meridianKana: "あしのたいようぼうこうけい", group: "陽経", limb: "足", category: "兪木穴", categoryKana: "ゆもくけつ", readingText: "足の太陽膀胱経 兪木穴", speechText: "あしのたいようぼうこうけい ゆもくけつ", answer: "束骨", answerKana: "そっこつ" },
  { id: 34, meridian: "足の太陽膀胱経", meridianKana: "あしのたいようぼうこうけい", group: "陽経", limb: "足", category: "経火穴", categoryKana: "けいかけつ", readingText: "足の太陽膀胱経 経火穴", speechText: "あしのたいようぼうこうけい けいかけつ", answer: "崑崙", answerKana: "こんろん" },
  { id: 35, meridian: "足の太陽膀胱経", meridianKana: "あしのたいようぼうこうけい", group: "陽経", limb: "足", category: "合土穴", categoryKana: "ごうどけつ", readingText: "足の太陽膀胱経 合土穴", speechText: "あしのたいようぼうこうけい ごうどけつ", answer: "委中", answerKana: "いちゅう" },

  // 足の少陰腎経
  { id: 36, meridian: "足の少陰腎経", meridianKana: "あしのしょういんじんけい", group: "陰経", limb: "足", category: "井木穴", categoryKana: "せいもくけつ", readingText: "足の少陰腎経 井木穴", speechText: "あしのしょういんじんけい せいもくけつ", answer: "湧泉", answerKana: "ゆうせん" },
  { id: 37, meridian: "足の少陰腎経", meridianKana: "あしのしょういんじんけい", group: "陰経", limb: "足", category: "滎火穴", categoryKana: "えいかけつ", readingText: "足の少陰腎経 滎火穴", speechText: "あしのしょういんじんけい えいかけつ", answer: "然谷", answerKana: "ねんこく" },
  { id: 38, meridian: "足の少陰腎経", meridianKana: "あしのしょういんじんけい", group: "陰経", limb: "足", category: "兪土穴", categoryKana: "ゆどけつ", readingText: "足の少陰腎経 兪土穴", speechText: "あしのしょういんじんけい ゆどけつ", answer: "太渓", answerKana: "たいけい" },
  { id: 39, meridian: "足の少陰腎経", meridianKana: "あしのしょういんじんけい", group: "陰経", limb: "足", category: "経金穴", categoryKana: "けいきんけつ", readingText: "足の少陰腎経 経金穴", speechText: "あしのしょういんじんけい けいきんけつ", answer: "復溜", answerKana: "ふくりゅう" },
  { id: 40, meridian: "足の少陰腎経", meridianKana: "あしのしょういんじんけい", group: "陰経", limb: "足", category: "合水穴", categoryKana: "ごうすいけつ", readingText: "足の少陰腎経 合水穴", speechText: "あしのしょういんじんけい ごうすいけつ", answer: "陰谷", answerKana: "いんこく" },

  // 手の厥陰心包経
  { id: 41, meridian: "手の厥陰心包経", meridianKana: "てのけついんしんぽうけい", group: "陰経", limb: "手", category: "井木穴", categoryKana: "せいもくけつ", readingText: "手の厥陰心包経 井木穴", speechText: "てのけついんしんぽうけい せいもくけつ", answer: "中衝", answerKana: "ちゅうしょう" },
  { id: 42, meridian: "手の厥陰心包経", meridianKana: "てのけついんしんぽうけい", group: "陰経", limb: "手", category: "滎火穴", categoryKana: "えいかけつ", readingText: "手の厥陰心包経 滎火穴", speechText: "てのけついんしんぽうけい えいかけつ", answer: "労宮", answerKana: "ろうきゅう" },
  { id: 43, meridian: "手の厥陰心包経", meridianKana: "てのけついんしんぽうけい", group: "陰経", limb: "手", category: "兪土穴", categoryKana: "ゆどけつ", readingText: "手の厥陰心包経 兪土穴", speechText: "てのけついんしんぽうけい ゆどけつ", answer: "大陵", answerKana: "だいりょう" },
  { id: 44, meridian: "手の厥陰心包経", meridianKana: "てのけついんしんぽうけい", group: "陰経", limb: "手", category: "経金穴", categoryKana: "けいきんけつ", readingText: "手の厥陰心包経 経金穴", speechText: "てのけついんしんぽうけい けいきんけつ", answer: "間使", answerKana: "かんし" },
  { id: 45, meridian: "手の厥陰心包経", meridianKana: "てのけついんしんぽうけい", group: "陰経", limb: "手", category: "合水穴", categoryKana: "ごうすいけつ", readingText: "手の厥陰心包経 合水穴", speechText: "てのけついんしんぽうけい ごうすいけつ", answer: "曲沢", answerKana: "きょくたく" },

  // 手の少陽三焦経
  { id: 46, meridian: "手の少陽三焦経", meridianKana: "てのしょうようさんしょうけい", group: "陽経", limb: "手", category: "井金穴", categoryKana: "せいきんけつ", readingText: "手の少陽三焦経 井金穴", speechText: "てのしょうようさんしょうけい せいきんけつ", answer: "関衝", answerKana: "かんしょう" },
  { id: 47, meridian: "手の少陽三焦経", meridianKana: "てのしょうようさんしょうけい", group: "陽経", limb: "手", category: "滎水穴", categoryKana: "えいすいけつ", readingText: "手の少陽三焦経 滎水穴", speechText: "てのしょうようさんしょうけい えいすいけつ", answer: "液門", answerKana: "えきもん" },
  { id: 48, meridian: "手の少陽三焦経", meridianKana: "てのしょうようさんしょうけい", group: "陽経", limb: "手", category: "兪木穴", categoryKana: "ゆもくけつ", readingText: "手の少陽三焦経 兪木穴", speechText: "てのしょうようさんしょうけい ゆもくけつ", answer: "中渚", answerKana: "ちゅうしょ" },
  { id: 49, meridian: "手の少陽三焦経", meridianKana: "てのしょうようさんしょうけい", group: "陽経", limb: "手", category: "経火穴", categoryKana: "けいかけつ", readingText: "手の少陽三焦経 経火穴", speechText: "てのしょうようさんしょうけい けいかけつ", answer: "支溝", answerKana: "しこう" },
  { id: 50, meridian: "手の少陽三焦経", meridianKana: "てのしょうようさんしょうけい", group: "陽経", limb: "手", category: "合土穴", categoryKana: "ごうどけつ", readingText: "手の少陽三焦経 合土穴", speechText: "てのしょうようさんしょうけい ごうどけつ", answer: "天井", answerKana: "てんせい" },

  // 足の少陽胆経
  { id: 51, meridian: "足の少陽胆経", meridianKana: "あしのしょうようたんけい", group: "陽経", limb: "足", category: "井金穴", categoryKana: "せいきんけつ", readingText: "足の少陽胆経 井金穴", speechText: "あしのしょうようたんけい せいきんけつ", answer: "足竅陰", answerKana: "あしきょういん" },
  { id: 52, meridian: "足の少陽胆経", meridianKana: "あしのしょうようたんけい", group: "陽経", limb: "足", category: "滎水穴", categoryKana: "えいすいけつ", readingText: "足の少陽胆経 滎水穴", speechText: "あしのしょうようたんけい えいすいけつ", answer: "侠渓", answerKana: "きょうけい" },
  { id: 53, meridian: "足の少陽胆経", meridianKana: "あしのしょうようたんけい", group: "陽経", limb: "足", category: "兪木穴", categoryKana: "ゆもくけつ", readingText: "足の少陽胆経 兪木穴", speechText: "あしのしょうようたんけい ゆもくけつ", answer: "足臨泣", answerKana: "あしりんきゅう" },
  { id: 54, meridian: "足の少陽胆経", meridianKana: "あしのしょうようたんけい", group: "陽経", limb: "足", category: "経火穴", categoryKana: "けいかけつ", readingText: "足の少陽胆経 経火穴", speechText: "あしのしょうようたんけい けいかけつ", answer: "陽輔", answerKana: "ようほ" },
  { id: 55, meridian: "足の少陽胆経", meridianKana: "あしのしょうようたんけい", group: "陽経", limb: "足", category: "合土穴", categoryKana: "ごうどけつ", readingText: "足の少陽胆経 合土穴", speechText: "あしのしょうようたんけい ごうどけつ", answer: "陽陵泉", answerKana: "ようりょうせん" },

  // 足の厥陰肝経
  { id: 56, meridian: "足の厥陰肝経", meridianKana: "あしのけついんかんけい", group: "陰経", limb: "足", category: "井木穴", categoryKana: "せいもくけつ", readingText: "足の厥陰肝経 井木穴", speechText: "あしのけついんかんけい せいもくけつ", answer: "大敦", answerKana: "だいとん" },
  { id: 57, meridian: "足の厥陰肝経", meridianKana: "あしのけついんかんけい", group: "陰経", limb: "足", category: "滎火穴", categoryKana: "えいかけつ", readingText: "足の厥陰肝経 滎火穴", speechText: "あしのけついんかんけい えいかけつ", answer: "行間", answerKana: "こうかん" },
  { id: 58, meridian: "足の厥陰肝経", meridianKana: "あしのけついんかんけい", group: "陰経", limb: "足", category: "兪土穴", categoryKana: "ゆどけつ", readingText: "足の厥陰肝経 兪土穴", speechText: "あしのけついんかんけい ゆどけつ", answer: "太衝", answerKana: "たいしょう" },
  { id: 59, meridian: "足の厥陰肝経", meridianKana: "あしのけついんかんけい", group: "陰経", limb: "足", category: "経金穴", categoryKana: "けいきんけつ", readingText: "足の厥陰肝経 経金穴", speechText: "あしのけついんかんけい けいきんけつ", answer: "中封", answerKana: "ちゅうほう" },
  { id: 60, meridian: "足の厥陰肝経", meridianKana: "あしのけついんかんけい", group: "陰経", limb: "足", category: "合水穴", categoryKana: "ごうすいけつ", readingText: "足の厥陰肝経 合水穴", speechText: "あしのけついんかんけい ごうすいけつ", answer: "曲泉", answerKana: "きょくせん" },
];

// 経絡の一覧（絞り込みUIの順序に使用）
export const meridianList: string[] = [
  "手の太陰肺経",
  "手の陽明大腸経",
  "足の陽明胃経",
  "足の太陰脾経",
  "手の少陰心経",
  "手の太陽小腸経",
  "足の太陽膀胱経",
  "足の少陰腎経",
  "手の厥陰心包経",
  "手の少陽三焦経",
  "足の少陽胆経",
  "足の厥陰肝経",
];
