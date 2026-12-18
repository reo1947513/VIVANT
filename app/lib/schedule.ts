import type { ShiftWeek } from "./queries/shifts";

/**
 * 出勤表（SCHEDULE）の区画をページに出すかどうか。
 *
 * 次のどちらかのときは区画ごと出さない。
 *   ・公開中のキャストが1人もいない
 *   ・全員の全日が「未定」（まだ何も入力されていない）
 * △ だけが並ぶ表を見せても、来店の判断材料にならないため。
 *
 * この判定は区画本体（app/components/Schedule.tsx）と、
 * ヘッダー・スマホメニュー・フッターの「SCHEDULE」リンクの両方で使う。
 * 区画が出ないのにリンクだけ残ると、押しても何も起きないリンクになるため、
 * 判定を1か所にまとめて食い違わないようにしている。
 */
export function hasVisibleSchedule(week: ShiftWeek): boolean {
  if (week.casts.length === 0) return false;
  return week.casts.some((cast) =>
    cast.statuses.some((status) => status !== "undecided")
  );
}
