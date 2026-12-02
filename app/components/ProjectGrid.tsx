'use client';

import { useState, type ReactNode } from 'react';
import { RevealGroup } from './Reveal';
import { Button } from './ui/button';

/**
 * 760px 미만 카드 그리드 + 더보기 토글.
 * 카드는 Projects(서버 컴포넌트)가 렌더해 넘긴다 — 여기서 projects 데이터를 import하면
 * 본문 전체(140KB)가 클라이언트 번들에 실린다.
 */
export default function ProjectGrid({ cards, initial }: { cards: ReactNode[]; initial: number }) {
  const [showAll, setShowAll] = useState(false);
  const rest = cards.length - initial;

  return (
    <>
      <RevealGroup id="project-grid" className="grid grid-cols-1 gap-3.5 wrap:hidden">
        {showAll ? cards : cards.slice(0, initial)}
      </RevealGroup>

      {rest > 0 ? (
        <Button
          variant="dashed"
          size="panel"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          aria-controls="project-grid"
          className="mt-4 wrap:hidden"
        >
          {showAll ? (
            <>
              접기
              <span aria-hidden>↑</span>
            </>
          ) : (
            `프로젝트 더보기 (+${rest})`
          )}
        </Button>
      ) : null}
    </>
  );
}
