/**
 * 日本語の文を「、」「。」の直後で区切る。句読点は前の塊に残す。
 * 例：「日常を離れ、上質な時間に。」→「日常を離れ、」「上質な時間に。」
 *
 * 表示側（app/components/Phrases.tsx）が塊ごとに改行されにくくするために使う。
 * 区切るだけで文字は足しも削りもしないため、つなげ直すと元の文と同じになる。
 */
export function splitPhrases(text: string): string[] {
  return text.split(/(?<=[、。])/).filter((part) => part !== "");
}

/**
 * 金額（「7,000円」のような数字＋円。直前に「50分 」のような時間があれば一緒に）の位置で文を分ける。
 * 金額の塊は isAmount が true になり、表示側で途中改行しないようにする
 * （「7,000」と「円」、「50分」と「7,000円」が別の行に分かれるのを防ぐ）。
 */
export function splitAmounts(text: string): { text: string; isAmount: boolean }[] {
  return text
    .split(/((?:\d+分\s*)?\d[\d,]*円)/)
    .filter((part) => part !== "")
    .map((part) => ({ text: part, isAmount: /^(?:\d+分\s*)?\d[\d,]*円$/.test(part) }));
}
