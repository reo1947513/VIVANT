import { prices, champagnes, champagneSuffix } from "../data/siteData";
import { splitAmounts } from "../lib/phrases";

/**
 * SYSTEM / PRICE：料金カード3枚（中央＝主訴求おすすめ）＋その他ブロック。
 * 料金は確定実データ・税込明記。指名料/同伴料/サービス料/TAX は実態未確認のため未掲載。
 * シャンパンは銘柄のみ・金額非掲載。
 * 料金・シャンパン・延長・支払い・注記は app/data/siteData.ts に一元管理。
 */
export default function System() {
  return (
    <section className="section section--alt" id="system">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>SYSTEM</h2>
          <span className="sub">料金システム（税込）</span>
          <span className="rule"></span>
        </div>

        <div className="price-grid">
          {/* 左：カウンター初回（確定・税込） */}
          <div className="price-card reveal">
            <div className="ptype">{prices.counterFirst.en}</div>
            <div className="ptype-ja">{prices.counterFirst.ja}</div>
            <div className="pnum">
              {prices.counterFirst.amount}
              <small>円</small>
            </div>
            <div className="punit">{prices.counterFirst.unit}</div>
          </div>

          {/* 中央：主訴求（TikTokをご覧の方・確定・税込） */}
          <div className="price-card feat reveal">
            <span className="badge">{prices.tiktokFirst.badge}</span>
            <div className="ptype">{prices.tiktokFirst.en}</div>
            <div className="ptype-ja">{prices.tiktokFirst.ja}</div>
            <div className="pnum">
              {prices.tiktokFirst.amount}
              <small>円</small>
            </div>
            <div className="punit">{prices.tiktokFirst.unit}</div>
            <div className="pnote">{prices.tiktokFirst.note}</div>
          </div>

          {/* 右：ボックス初回（確定・税込） */}
          <div className="price-card reveal">
            <div className="ptype">{prices.boxFirst.en}</div>
            <div className="ptype-ja">{prices.boxFirst.ja}</div>
            <div className="pnum">
              {prices.boxFirst.amount}
              <small>円</small>
            </div>
            <div className="punit">{prices.boxFirst.unit}</div>
          </div>
        </div>

        {/* その他ブロック：延長・シャンパン案内・支払い等 */}
        <div className="price-extra reveal">
          <h3>その他のご案内</h3>
          <dl>
            {/* 延長料金（確定・税込） */}
            <dt>延長</dt>
            <dd>
              {/* 金額は途中で改行しない（「7,000」と「円」が別の行に分かれるのを防ぐ） */}
              {splitAmounts(prices.extend).map((part, i) =>
                part.isAmount ? (
                  <span key={i} className="nowrap">
                    {part.text}
                  </span>
                ) : (
                  part.text
                )
              )}
            </dd>

            {/* シャンパン・ボトルは銘柄のみ。金額は非掲載（方針） */}
            <dt>シャンパン</dt>
            <dd>{champagnes.join("／") + champagneSuffix}</dd>

            {/* お支払い方法（指名料/同伴料/サービス料/TAX は実態未確認のため未掲載） */}
            <dt>お支払い</dt>
            <dd>
              {/* 支払い方法の1つ1つは途中で改行しない（「クレジットカー／ド」と切れるのを防ぐ） */}
              {prices.payment.split("・").map((method, i) => (
                <span key={i}>
                  {i > 0 && "・"}
                  <span className="nowrap">{method}</span>
                </span>
              ))}
            </dd>
          </dl>
          <p className="price-notes">
            {prices.notes[0]}
            <br />
            {prices.notes[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
