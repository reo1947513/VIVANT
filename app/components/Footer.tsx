import { shop, copyright } from "../data/siteData";

/**
 * フッター：ロゴ・フッターナビ・住所・電話・コピーライト。店舗情報は app/data/siteData.ts 参照。
 *
 * variant は Header と同じ考え方。"page"（ブログなど別ページ）では区画へのリンクを
 * "/#concept" の形にしてトップへ戻す。省略時はトップページ用で従来どおり。
 */
type Variant = "home" | "page";

const SECTIONS = [
  { hash: "#top", label: "TOP" },
  { hash: "#concept", label: "CONCEPT" },
  { hash: "#system", label: "SYSTEM" },
  { hash: "#cast", label: "CAST" },
  { hash: "#schedule", label: "SCHEDULE" },
  { hash: "#gallery", label: "GALLERY" },
  { hash: "#access", label: "ACCESS" },
] as const;

/**
 * 実際に出すナビ項目。
 * 出勤表（SCHEDULE）は、出勤が1件も入っていない週は区画ごと出ない（app/lib/schedule.ts）。
 * そのときにリンクだけ残すと、押しても何も起きないため、区画と同じ判定で外す。
 */
function visibleSections(showSchedule: boolean) {
  return SECTIONS.filter((section) => showSchedule || section.hash !== "#schedule");
}

export default function Footer({
  variant = "home",
  showSchedule = false,
}: {
  variant?: Variant;
  /** 出勤表の区画がページに出ているか（app/lib/schedule.ts の hasVisibleSchedule の結果） */
  showSchedule?: boolean;
}) {
  const sections = visibleSections(showSchedule);
  const href = (hash: string) => (variant === "home" ? hash : `/${hash}`);

  return (
    <footer className="footer">
      <div className="wrap">
        <span className="logo logo--footer" role="img" aria-label={shop.nameEn}></span>
        <nav className="footer-nav">
          {sections.map((section) => (
            <a key={section.hash} href={href(section.hash)}>
              {section.label}
            </a>
          ))}
          <a href="/blog">BLOG</a>
        </nav>
        <p className="f-meta">
          {/* 住所の塊ごとに改行する（建物名が「シャ／ンテ」のように途中で切れるのを防ぐ） */}
          <span className="nowrap">〒{shop.address.postal}</span>{" "}
          <span className="phrase">{shop.address.line1}</span>{" "}
          <span className="nowrap">{shop.address.line2}</span>
          <br />
          TEL {shop.tel.display} ／ {shop.hours.range}（{shop.hours.daysNote}・{shop.closed}定休）
        </p>
        <p className="copy">{copyright}</p>
      </div>
    </footer>
  );
}
