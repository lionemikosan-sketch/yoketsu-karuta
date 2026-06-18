import { useCallback, useEffect, useMemo, useState } from "react";
import type { Card } from "./types";
import { cards, meridianList } from "./data/cards";
import { shuffle } from "./utils/shuffle";
import { useSpeech, type SpeechSettings } from "./hooks/useSpeech";
import PhotoSelect from "./components/PhotoSelect";

// localStorage のキー
const SETTINGS_KEY = "yoketsu-karuta:settings";
const WRONG_KEY = "yoketsu-karuta:wrong";
const MANUAL_KEY = "yoketsu-karuta:manual";

// 絞り込みの値（経絡名はそのまま値として使う）
type FilterValue = "all" | "陰経" | "陽経" | "手" | "足" | string;

// 自動読み上げの選択肢（秒）
const INTERVAL_OPTIONS = [3, 5, 8, 10];

// 経絡名と要穴名の間に入れる「間（ま）」（ミリ秒）
const READ_GAP_MS = 2000;

// ランダム選抜モードで選ぶ枚数
const PICK_COUNT = 30;

// 設定の初期値
const DEFAULT_SETTINGS: SpeechSettings & {
  autoPlay: boolean;
  autoInterval: number;
} = {
  rate: 1,
  volume: 1,
  voiceURI: null,
  autoPlay: false,
  autoInterval: 5,
};

// localStorage から設定を読み込む
function loadSettings(): typeof DEFAULT_SETTINGS {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

// localStorage から間違えた札の id を読み込む
function loadWrong(): number[] {
  try {
    const raw = localStorage.getItem(WRONG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// localStorage から選抜セット（写真などで選んだ札）を読み込む
function loadManual(): { mode: boolean; ids: number[] } {
  try {
    const raw = localStorage.getItem(MANUAL_KEY);
    if (!raw) return { mode: false, ids: [] };
    const parsed = JSON.parse(raw);
    return {
      mode: Boolean(parsed.mode),
      ids: Array.isArray(parsed.ids) ? parsed.ids : [],
    };
  } catch {
    return { mode: false, ids: [] };
  }
}

export default function App() {
  const { supported, voices, speakSequence, cancel } = useSpeech();

  // 設定（速度・音量・声・自動読み上げ）
  const [settings, setSettings] = useState(loadSettings);
  // 間違えた札の id 一覧
  const [wrongIds, setWrongIds] = useState<number[]>(loadWrong);
  // 絞り込み
  const [filter, setFilter] = useState<FilterValue>("all");
  // 間違えた札だけで練習するモード
  const [wrongOnly, setWrongOnly] = useState(false);
  // ランダム30穴選抜モード
  const [pick30, setPick30] = useState(false);
  // 選抜セット（写真で選んだ札だけで出題するモード）
  const initialManual = loadManual();
  const [manualMode, setManualMode] = useState(initialManual.mode);
  const [manualIds, setManualIds] = useState<number[]>(initialManual.ids);
  // 写真選択パネルの表示
  const [showPhoto, setShowPhoto] = useState(false);

  // 山札・現在位置・進行状態
  const [deck, setDeck] = useState<Card[]>([]);
  const [pos, setPos] = useState(-1); // -1 はまだ引いていない
  const [finished, setFinished] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [history, setHistory] = useState<Card[]>([]);

  // 出題対象のカードプール
  const pool = useMemo<Card[]>(() => {
    // 選抜セット（写真で選んだ札）モードが最優先。選んだ札だけで出題する
    if (manualMode) {
      return cards.filter((c) => manualIds.includes(c.id));
    }
    const base = wrongOnly
      ? cards.filter((c) => wrongIds.includes(c.id))
      : cards;
    switch (filter) {
      case "all":
        return base;
      case "陰経":
        return base.filter((c) => c.group === "陰経");
      case "陽経":
        return base.filter((c) => c.group === "陽経");
      case "手":
        return base.filter((c) => c.limb === "手");
      case "足":
        return base.filter((c) => c.limb === "足");
      default:
        // 経絡名での絞り込み
        return base.filter((c) => c.meridian === filter);
    }
  }, [manualMode, manualIds, filter, wrongOnly, wrongIds]);

  // プールから山札を作る（30穴選抜モードなら先頭30枚に絞る）
  // 選抜セットモード中は選んだ枚数そのままで出題する
  const buildDeck = useCallback(() => {
    const shuffled = shuffle(pool);
    return pick30 && !manualMode ? shuffled.slice(0, PICK_COUNT) : shuffled;
  }, [pool, pick30, manualMode]);

  // プールやモードが変わったら山札を作り直してリセットする
  useEffect(() => {
    setDeck(buildDeck());
    setPos(-1);
    setFinished(false);
    setIsPlaying(false);
    setShowAnswer(false);
    cancel();
  }, [buildDeck, cancel]);

  // 経絡名 → 2秒の間 → 要穴名 の順でカードを読み上げる
  const speakCard = useCallback(
    (card: Card) => {
      speakSequence(
        [card.meridianKana, card.categoryKana],
        settings,
        READ_GAP_MS,
      );
    },
    [speakSequence, settings],
  );

  // 設定を localStorage に保存
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  // 間違えた札を localStorage に保存
  useEffect(() => {
    localStorage.setItem(WRONG_KEY, JSON.stringify(wrongIds));
  }, [wrongIds]);

  // 選抜セットを localStorage に保存
  useEffect(() => {
    localStorage.setItem(
      MANUAL_KEY,
      JSON.stringify({ mode: manualMode, ids: manualIds }),
    );
  }, [manualMode, manualIds]);

  // 現在の札
  const currentCard =
    pos >= 0 && pos < deck.length ? deck[pos] : null;

  // 進行状況
  const total = deck.length;
  const doneCount = finished ? total : Math.max(0, pos + 1);
  const remaining = total - doneCount;

  // 次の札を引いて読み上げる
  const goNext = useCallback(() => {
    const next = pos + 1;
    if (next >= deck.length) {
      // 山札が尽きたら終了
      setFinished(true);
      return;
    }
    const card = deck[next];
    setPos(next);
    setFinished(false);
    setShowAnswer(false);
    // 出題履歴は直近10件のみ保持
    setHistory((h) => [card, ...h].slice(0, 10));
    speakCard(card);
  }, [pos, deck, speakCard]);

  // 自動読み上げ：ON かつ再生中なら一定秒ごとに次の札へ
  useEffect(() => {
    if (!settings.autoPlay || !isPlaying || finished) return;
    if (!currentCard) return;
    const timer = window.setTimeout(
      () => goNext(),
      settings.autoInterval * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [
    settings.autoPlay,
    settings.autoInterval,
    isPlaying,
    finished,
    currentCard,
    goNext,
  ]);

  // スタート：再生開始（ユーザー操作なので iOS でも読み上げ可能）
  const handleStart = () => {
    setIsPlaying(true);
    if (!currentCard) {
      goNext(); // まだ引いていなければ最初の札を引く
    } else {
      speakCard(currentCard); // すでに札があれば読み直す
    }
  };

  // ストップ：読み上げと自動進行を止める
  const handleStop = () => {
    setIsPlaying(false);
    cancel();
  };

  // もう一度読む
  const handleRepeat = () => {
    if (currentCard) speakCard(currentCard);
  };

  // シャッフルし直す（最初から。30穴選抜なら30枚を選び直す）
  const handleReshuffle = () => {
    setDeck(buildDeck());
    setPos(-1);
    setFinished(false);
    setIsPlaying(false);
    setShowAnswer(false);
    setHistory([]);
    cancel();
  };

  // 写真選択パネルで確定された札を選抜セットとして適用
  const handleApplyManual = (ids: number[]) => {
    setManualIds(ids);
    setManualMode(true);
    setShowPhoto(false);
  };

  // 選抜セットを解除して全60枚（と絞り込み）に戻す
  const handleClearManual = () => {
    setManualMode(false);
  };

  // 間違えた札に追加
  const handleAddWrong = () => {
    if (!currentCard) return;
    setWrongIds((ids) =>
      ids.includes(currentCard.id) ? ids : [...ids, currentCard.id],
    );
  };

  // 間違えた札リストをクリア
  const handleClearWrong = () => {
    setWrongIds([]);
  };

  // 設定の部分更新ヘルパー
  const updateSetting = <K extends keyof typeof settings>(
    key: K,
    value: (typeof settings)[K],
  ) => {
    setSettings((s) => ({ ...s, [key]: value }));
  };

  const currentInWrong =
    currentCard != null && wrongIds.includes(currentCard.id);

  return (
    <div className="app">
      <header className="app-header">
        <h1>要穴カルタ 読み札アプリ</h1>
        {!supported && (
          <p className="warn">
            このブラウザは音声読み上げ（Web Speech API）に対応していません。
          </p>
        )}
      </header>

      {/* 現在の読み札 */}
      <section className="reading-card">
        {currentCard ? (
          <p className="reading-text">{currentCard.readingText}</p>
        ) : finished ? (
          <p className="reading-text done">全て読み終わりました</p>
        ) : (
          <p className="reading-text placeholder">
            スタートで読み札を引きます
          </p>
        )}
      </section>

      {/* 取り札（答え） */}
      <section className="answer-card">
        {showAnswer && currentCard ? (
          <div>
            <p className="answer-text">{currentCard.answer}</p>
            <p className="answer-kana">{currentCard.answerKana}</p>
          </div>
        ) : (
          <p className="answer-hidden">答えは「答えを見る」で表示</p>
        )}
      </section>

      {/* 操作ボタン */}
      <section className="controls">
        <button className="btn primary" onClick={handleStart}>
          スタート
        </button>
        <button className="btn" onClick={handleStop}>
          ストップ
        </button>
        <button className="btn" onClick={goNext} disabled={total === 0}>
          次の札
        </button>
        <button
          className="btn"
          onClick={handleRepeat}
          disabled={!currentCard}
        >
          もう一度読む
        </button>
        <button
          className="btn"
          onClick={() => setShowAnswer((v) => !v)}
          disabled={!currentCard}
        >
          {showAnswer ? "答えを隠す" : "答えを見る"}
        </button>
        <button className="btn" onClick={handleReshuffle}>
          シャッフルし直す
        </button>
      </section>

      {/* 出題モード */}
      <section className="mode-controls">
        <label className="checkbox mode-toggle">
          <input
            type="checkbox"
            checked={pick30}
            disabled={manualMode}
            onChange={(e) => setPick30(e.target.checked)}
          />
          ランダム{PICK_COUNT}穴選抜モード
        </label>
        <span className="mode-note">
          {manualMode
            ? "選抜セット中はランダム選抜は使えません"
            : pick30
              ? `対象から${PICK_COUNT}穴をランダムに選んで出題中`
              : "ONにすると30穴だけを抜き出して練習できます"}
        </span>
      </section>

      {/* 写真で札を選ぶ（試合で使う30枚を撮影→認識→確認） */}
      <section className="mode-controls photo-controls">
        {manualMode ? (
          <>
            <span className="checkbox mode-toggle">
              📷 選抜セットで出題中（{manualIds.length}枚）
            </span>
            <span className="mode-buttons">
              <button
                className="btn small"
                onClick={() => setShowPhoto(true)}
              >
                選び直す
              </button>
              <button className="btn small" onClick={handleClearManual}>
                解除（全60枚に戻す）
              </button>
            </span>
          </>
        ) : (
          <>
            <button
              className="btn small"
              onClick={() => setShowPhoto(true)}
            >
              📷 写真で30枚を選ぶ
            </button>
            <span className="mode-note">
              使う札を並べて撮影すると、その札だけで読み上げます
            </span>
          </>
        )}
      </section>

      {showPhoto && (
        <PhotoSelect
          cards={cards}
          initialSelected={manualMode ? manualIds : []}
          onApply={handleApplyManual}
          onCancel={() => setShowPhoto(false)}
        />
      )}

      {/* 間違えた札 */}
      <section className="wrong-controls">
        <button
          className="btn small"
          onClick={handleAddWrong}
          disabled={!currentCard || currentInWrong}
        >
          {currentInWrong ? "追加済み" : "間違えた札に追加"}
        </button>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={wrongOnly}
            onChange={(e) => setWrongOnly(e.target.checked)}
          />
          間違えた札だけで練習（{wrongIds.length}枚）
        </label>
        <button
          className="btn small"
          onClick={handleClearWrong}
          disabled={wrongIds.length === 0}
        >
          間違えた札をクリア
        </button>
      </section>

      {/* 進行状況 */}
      <section className="progress">
        <span>
          残り <strong>{remaining}</strong>
        </span>
        <span>
          読み上げ済み <strong>{doneCount}</strong>
        </span>
        <span>
          全体 <strong>{total}</strong>
        </span>
        {finished && <span className="done-label">全て読み終わりました</span>}
      </section>

      <div className="grid">
        {/* 自動読み上げ設定 */}
        <section className="panel">
          <h2>自動読み上げ</h2>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={settings.autoPlay}
              onChange={(e) => updateSetting("autoPlay", e.target.checked)}
            />
            自動で次の札へ進む
          </label>
          <div className="field">
            <span>間隔</span>
            <div className="interval-buttons">
              {INTERVAL_OPTIONS.map((sec) => (
                <button
                  key={sec}
                  className={
                    "chip" +
                    (settings.autoInterval === sec ? " active" : "")
                  }
                  onClick={() => updateSetting("autoInterval", sec)}
                >
                  {sec}秒
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 読み上げ設定 */}
        <section className="panel">
          <h2>読み上げ設定</h2>
          <label className="field">
            <span>速度 {settings.rate.toFixed(1)}</span>
            <input
              type="range"
              min={0.7}
              max={1.3}
              step={0.1}
              value={settings.rate}
              onChange={(e) =>
                updateSetting("rate", Number(e.target.value))
              }
            />
          </label>
          <label className="field">
            <span>音量 {settings.volume.toFixed(1)}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={settings.volume}
              onChange={(e) =>
                updateSetting("volume", Number(e.target.value))
              }
            />
          </label>
          <label className="field">
            <span>声の選択</span>
            <select
              value={settings.voiceURI ?? ""}
              onChange={(e) =>
                updateSetting("voiceURI", e.target.value || null)
              }
            >
              <option value="">自動（既定の日本語音声）</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name}（{v.lang}）
                </option>
              ))}
            </select>
          </label>
        </section>

        {/* 絞り込み */}
        <section className="panel">
          <h2>絞り込み</h2>
          <div className="filter-buttons">
            {[
              { v: "all", label: "全60枚" },
              { v: "陰経", label: "陰経のみ" },
              { v: "陽経", label: "陽経のみ" },
              { v: "手", label: "手の経のみ" },
              { v: "足", label: "足の経のみ" },
            ].map((f) => (
              <button
                key={f.v}
                className={"chip" + (filter === f.v ? " active" : "")}
                onClick={() => setFilter(f.v)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="field">
            <span>経絡別</span>
            <select
              value={meridianList.includes(filter) ? filter : ""}
              onChange={(e) => setFilter(e.target.value || "all")}
            >
              <option value="">（経絡を選択）</option>
              {meridianList.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
        </section>

        {/* 出題履歴 */}
        <section className="panel">
          <h2>出題履歴（直近10件）</h2>
          {history.length === 0 ? (
            <p className="muted">まだ出題がありません</p>
          ) : (
            <ol className="history">
              {history.map((c, i) => (
                <li key={`${c.id}-${i}`}>
                  <span className="h-reading">{c.readingText}</span>
                  <span className="h-answer">{c.answer}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}
