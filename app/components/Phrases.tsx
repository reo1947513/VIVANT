import { splitPhrases } from "../lib/phrases";

/**
 * 日本語の文を「、」「。」の後ろで区切り、区切りごとに改行されにくくして表示する。
 *
 * 日本語は単語の間に空白が無いため、ブラウザは画面の端に来た文字の位置で
 * どこでも折り返してしまう。スマートフォンの狭い幅では
 * 「お／過ごしください」「で、」だけが次の行に残るなど、読みにくい改行になっていた。
 *
 * 区切りごとに塊（.phrase、globals.css）にしておくと、折り返しは塊と塊の間で起きる。
 * 1つの塊が画面の幅より長いときは、その塊の中で普通に折り返されるため、
 * 文字がはみ出すことはない。
 *
 * 表示される文字そのものは変えない（区切るだけ）。
 *
 * 句読点の間が長く、1つの塊が画面幅を超える文は、parts で区切りを直接指定する。
 * 塊の中で折り返すと「い。」だけが次の行に残ることがあるため。
 */
export default function Phrases({ text, parts }: { text?: string; parts?: string[] }) {
  // parts を渡すと、その区切りをそのまま使う（句読点だけでは塊が長すぎる文のため）
  const phrases = parts ?? splitPhrases(text ?? "");
  return (
    <>
      {phrases.map((part, i) => (
        <span key={i} className="phrase">
          {part}
        </span>
      ))}
    </>
  );
}
