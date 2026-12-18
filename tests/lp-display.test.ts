import { describe, it, expect } from "vitest";
import { splitPhrases, splitAmounts } from "../app/lib/phrases";
import { hasVisibleSchedule } from "../app/lib/schedule";
import type { ShiftWeek } from "../app/lib/queries/shifts";

/**
 * LPの表示まわりの小さな判断の確認。
 *
 * splitPhrases / splitAmounts：
 *   改行の位置を整えるために文を区切るが、区切った結果をつなげ直したときに
 *   元の文と1文字でも変わっていたら、料金や案内文を書き換えたことになる。
 *   そのため「元に戻ること」を必ず確かめる。
 *
 * hasVisibleSchedule：
 *   出勤表の区画とナビの「SCHEDULE」リンクの両方がこの判定に従う。
 *   ここが食い違うと、押しても何も起きないリンクが再び出てしまう。
 */
describe("splitPhrases", () => {
  it("「、」「。」の直後で区切り、句読点は前の塊に残す", () => {
    expect(splitPhrases("日常を離れ、ゆったりとした大人の時間をお過ごしください。")).toEqual([
      "日常を離れ、",
      "ゆったりとした大人の時間をお過ごしください。",
    ]);
  });

  it("つなげ直すと元の文と同じになる", () => {
    const lines = [
      "日常を離れ、上質な時間に浸る大人のための隠れ家。",
      "落ち着いた空間と、心をほどくおもてなしで、",
      "初回3,000円からの分かりやすい料金。",
      "句読点の無い文",
    ];
    for (const line of lines) {
      expect(splitPhrases(line).join("")).toBe(line);
    }
  });

  it("空の文では空の配列になる", () => {
    expect(splitPhrases("")).toEqual([]);
  });
});

describe("splitAmounts", () => {
  it("「時間＋金額」を1つの塊として取り出す", () => {
    const parts = splitAmounts("30分 4,500円 ／ 50分 7,000円（全席共通・税込）");
    expect(parts.filter((p) => p.isAmount).map((p) => p.text)).toEqual(["30分 4,500円", "50分 7,000円"]);
  });

  it("時間の付かない金額だけでも取り出す", () => {
    const parts = splitAmounts("初回3,000円から");
    expect(parts.filter((p) => p.isAmount).map((p) => p.text)).toEqual(["3,000円"]);
  });

  it("つなげ直すと元の文と同じになる", () => {
    const text = "30分 4,500円 ／ 50分 7,000円（全席共通・税込）";
    expect(splitAmounts(text).map((p) => p.text).join("")).toBe(text);
  });
});

describe("hasVisibleSchedule", () => {
  const dates = ["2026-12-17", "2026-12-18"];

  it("公開中のキャストがいなければ出さない", () => {
    const week: ShiftWeek = { dates, casts: [] };
    expect(hasVisibleSchedule(week)).toBe(false);
  });

  it("全員の全日が「未定」なら出さない", () => {
    const week: ShiftWeek = {
      dates,
      casts: [{ castId: "a", castName: "りあ", statuses: ["undecided", "undecided"] }],
    };
    expect(hasVisibleSchedule(week)).toBe(false);
  });

  it("1つでも出勤か休みが入っていれば出す", () => {
    const week: ShiftWeek = {
      dates,
      casts: [
        { castId: "a", castName: "りあ", statuses: ["undecided", "undecided"] },
        { castId: "b", castName: "ゆき", statuses: ["undecided", "off"] },
      ],
    };
    expect(hasVisibleSchedule(week)).toBe(true);
  });
});
