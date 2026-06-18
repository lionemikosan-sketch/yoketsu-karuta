import { useCallback, useEffect, useRef, useState } from "react";

// Web Speech API を使った日本語読み上げフック
export type SpeechSettings = {
  rate: number; // 速度 0.7〜1.3
  volume: number; // 音量 0〜1
  voiceURI: string | null; // 選択された音声の識別子
};

export function useSpeech() {
  // ブラウザが speechSynthesis に対応しているか
  const supported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  // 利用可能な日本語音声の一覧
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // 読み上げセッションの識別。新しい読み上げ／停止で +1 して古い処理を無効化する
  const sessionRef = useRef(0);
  // パート間の「間（ま）」を作る setTimeout の id
  const gapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!supported) return;

    // 音声一覧を読み込む（ja を優先的に抽出）
    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const ja = all.filter((v) => v.lang.toLowerCase().startsWith("ja"));
      // 日本語音声が見つからなければ全件を返す（環境差対策）
      setVoices(ja.length > 0 ? ja : all);
    };

    loadVoices();
    // ブラウザによっては音声一覧の読み込みが遅延するため voiceschanged を購読
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, [supported]);

  // パート間の待機タイマーを片付ける
  const clearGapTimer = () => {
    if (gapTimerRef.current !== null) {
      window.clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
  };

  // 読み上げ用の Utterance を1つ作る
  const makeUtterance = (text: string, settings: SpeechSettings) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = settings.rate;
    utterance.volume = settings.volume;
    if (settings.voiceURI) {
      const voice = window.speechSynthesis
        .getVoices()
        .find((v) => v.voiceURI === settings.voiceURI);
      if (voice) utterance.voice = voice;
    }
    return utterance;
  };

  // 複数のパートを「間（ま）」を空けて順番に読み上げる
  // 例：["てのたいいんはいけい", "ごうすいけつ"] を gapMs ミリ秒の間を置いて読む
  const speakSequence = useCallback(
    (parts: string[], settings: SpeechSettings, gapMs: number) => {
      if (!supported || parts.length === 0) return;

      // 直前の読み上げ・待機を無効化してから新しいセッションを開始
      const session = ++sessionRef.current;
      clearGapTimer();
      window.speechSynthesis.cancel();

      let index = 0;
      const speakNext = () => {
        // 停止・別の読み上げに切り替わっていたら何もしない
        if (session !== sessionRef.current) return;
        if (index >= parts.length) return;

        const text = parts[index];
        index += 1;
        const utterance = makeUtterance(text, settings);

        utterance.onend = () => {
          if (session !== sessionRef.current) return;
          // 次のパートがあれば gapMs の「間」を置いて読む
          if (index < parts.length) {
            gapTimerRef.current = window.setTimeout(speakNext, gapMs);
          }
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    },
    [supported],
  );

  // 単一テキストを読み上げる（間なし）
  const speak = useCallback(
    (text: string, settings: SpeechSettings) => {
      if (!text) return;
      speakSequence([text], settings, 0);
    },
    [speakSequence],
  );

  // 読み上げを止める
  const cancel = useCallback(() => {
    if (!supported) return;
    sessionRef.current += 1; // 進行中のセッションを無効化
    clearGapTimer();
    window.speechSynthesis.cancel();
  }, [supported]);

  return { supported, voices, speak, speakSequence, cancel };
}
