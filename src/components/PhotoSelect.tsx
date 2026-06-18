import { useRef, useState } from "react";
import { createWorker, PSM } from "tesseract.js";
import type { Card } from "../types";
import { matchCardIds } from "../utils/matchCards";

type Props = {
  cards: Card[];
  initialSelected: number[];
  onApply: (ids: number[]) => void;
  onCancel: () => void;
};

// OCRの進行状態
type OcrStatus = "idle" | "running" | "done" | "error";

// 写真から30枚を選ぶパネル
// 撮影 → ブラウザ内OCR（tesseract.js）→ 60枚と照合 → グリッドで確認・修正
export default function PhotoSelect({
  cards,
  initialSelected,
  onApply,
  onCancel,
}: Props) {
  // 現在チェックされているカードid
  const [selected, setSelected] = useState<Set<number>>(
    () => new Set(initialSelected),
  );
  const [status, setStatus] = useState<OcrStatus>("idle");
  const [progress, setProgress] = useState(0); // 0〜1
  const [statusLabel, setStatusLabel] = useState("");
  const [recognizedCount, setRecognizedCount] = useState<number | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // チェックのON/OFF切り替え
  const toggle = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // 画像が選ばれたらOCRを実行
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setStatus("running");
    setProgress(0);
    setStatusLabel("準備中…");
    setRecognizedCount(null);

    try {
      // 日本語の認識器を準備（言語データは初回のみCDNから取得）
      const worker = await createWorker("jpn", 1, {
        logger: (m: { status: string; progress: number }) => {
          setStatusLabel(translateStatus(m.status));
          if (typeof m.progress === "number") setProgress(m.progress);
        },
      });
      // 札がバラバラに並んでいる写真向けのモード（疎なテキスト）
      await worker.setParameters({
        tessedit_pageseg_mode: PSM.SPARSE_TEXT,
      });
      const { data } = await worker.recognize(file);
      await worker.terminate();

      // 認識テキストを60枚と照合
      const ids = matchCardIds(data.text, cards);
      setRecognizedCount(ids.length);
      // 認識できた札をチェック状態にする（写真＝そのセットとして置き換え）
      setSelected(new Set(ids));
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const count = selected.size;

  return (
    <section className="photo-panel">
      <div className="photo-head">
        <h2>写真で札を選ぶ</h2>
        <button className="btn small" onClick={onCancel}>
          閉じる
        </button>
      </div>

      <p className="photo-desc">
        使う札（経穴名の面）を並べて撮影してください。認識結果を下のグリッドで
        確認・修正してから読み上げに進めます。
      </p>

      {/* 撮影／画像選択（スマホではカメラが開く） */}
      <div className="photo-actions">
        <button
          className="btn primary"
          onClick={() => fileRef.current?.click()}
          disabled={status === "running"}
        >
          {status === "running" ? "解析中…" : "写真を撮る / 選ぶ"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={handleFile}
        />
      </div>

      {/* 進行状況 */}
      {status === "running" && (
        <div className="ocr-progress">
          <p>
            {statusLabel}（{Math.round(progress * 100)}%）
          </p>
          <div className="bar">
            <div
              className="bar-fill"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>
      )}
      {status === "done" && recognizedCount !== null && (
        <p className="ocr-result">
          {recognizedCount}枚を認識しました。下で確認・修正してください。
        </p>
      )}
      {status === "error" && (
        <p className="ocr-error">
          認識に失敗しました。明るい場所で札がはっきり写るように撮り直すか、
          下のグリッドから手動で選んでください。
        </p>
      )}

      {preview && (
        <img className="photo-preview" src={preview} alt="撮影した札" />
      )}

      {/* 確認・修正グリッド（全60枚。タップでON/OFF） */}
      <p className="grid-count">
        選択中 <strong>{count}</strong> 枚
        {count !== 30 && <span className="count-note">（試合は30枚）</span>}
      </p>
      <div className="select-grid">
        {cards.map((card) => {
          const on = selected.has(card.id);
          return (
            <button
              key={card.id}
              className={"select-cell" + (on ? " on" : "")}
              onClick={() => toggle(card.id)}
              aria-pressed={on}
            >
              <span className="cell-answer">{card.answer}</span>
              <span className="cell-kana">{card.answerKana}</span>
            </button>
          );
        })}
      </div>

      <div className="photo-foot">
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

// tesseract.js の status を日本語のわかりやすい表示に変換
function translateStatus(status: string): string {
  switch (status) {
    case "loading tesseract core":
      return "認識エンジンを読み込み中";
    case "initializing tesseract":
    case "initializing api":
      return "初期化中";
    case "loading language traineddata":
      return "日本語データを読み込み中";
    case "recognizing text":
      return "文字を認識中";
    default:
      return "解析中";
  }
}
