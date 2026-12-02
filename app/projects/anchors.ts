/* 클라이언트 컴포넌트(MetricBadges·TroubleCard·InsightAccordion)가 이 함수 하나 때문에
   projects.ts(프로젝트 본문 전체 140KB)를 번들로 끌어오지 않도록 따로 둔다 */

/** 지표 뱃지가 가리키는 상세 카드 — 종류 + 배열상 1-based 순번 */
export type MetricTarget = { kind: 'insight' | 'trouble'; index: number };

/** 앵커 id — 뱃지의 href와 카드의 id가 이 함수 하나를 공유한다 */
export function cardAnchor(t: MetricTarget): string {
  return `${t.kind}-${t.index}`;
}
