import type { Metadata } from 'next';
import Link from 'next/link';
import { COVER_LETTER } from '../content/cover-letter';
import PrintButton from './PrintButton';
import './cover-letter.css';

/* 입사지원서(/resume)처럼 사이트 어디에서도 링크하지 않는 문서다.
   주소를 아는 사람만 보도록 검색 수집도 막는다. */
export const metadata: Metadata = {
  title: '자기소개서 - 신성오 (SHIN SEONG-OH)',
  description: '신성오 (SHIN SEONG-OH) - 프론트엔드 개발자 자기소개서.',
  robots: { index: false, follow: false },
};

export default function CoverLetterPage() {
  const written = COVER_LETTER.filter((item) => item.paragraphs.length > 0);

  return (
    <div className="cl-shell">
      {/* 상단 컨트롤 바 (인쇄 시 숨김) */}
      <div className="cl-bar cl-screen-only">
        <Link href="/">← 포트폴리오</Link>
        <div>
          자기소개서 · {written.length}/{COVER_LETTER.length} 항목
        </div>
        <PrintButton />
      </div>

      <main id="main-content" className="cl-sheet">
        {/* 인쇄 여백용 틀. 머리·꼬리 행이 쪽마다 반복되어 위아래 여백이 된다.
            인쇄 창의 여백 설정(기본값/없음)과 무관하게 같은 결과를 내려는 것 - cover-letter.css 참고 */}
        <table className="cl-frame" role="presentation">
          <thead aria-hidden="true">
            <tr>
              <td className="cl-frame-gap" />
            </tr>
          </thead>
          <tfoot aria-hidden="true">
            <tr>
              <td className="cl-frame-gap" />
            </tr>
          </tfoot>
          <tbody>
            <tr>
              <td className="cl-frame-body">
                <header className="cl-header">
                  <div>
                    <div className="cl-eyebrow">자기소개서</div>
                    <h1 className="cl-name">
                      신성오 <span>SHIN SEONG-OH</span>
                    </h1>
                    <div className="cl-role">FRONTEND DEVELOPER</div>
                  </div>
                  <div className="cl-contact">
                    <a href="mailto:greenbi0852@gmail.com">greenbi0852@gmail.com</a>
                    <a href="https://seong5.github.io" target="_blank" rel="noreferrer">
                      seong5.github.io
                    </a>
                  </div>
                </header>

                <div className="cl-items">
                  {COVER_LETTER.map((item, i) => {
                    const no = String(i + 1).padStart(2, '0');

                    if (item.paragraphs.length === 0) {
                      return (
                        <div key={item.id} className="cl-pending cl-screen-only">
                          {no} {item.label} · 작성 전
                        </div>
                      );
                    }

                    return (
                      <section key={item.id}>
                        <div className="cl-item-head">
                          <span className="cl-item-no">{no}</span>
                          <span className="cl-item-label">
                            {item.label}
                            {item.keyword ? (
                              <>
                                <span className="cl-item-sep"> - </span>
                                <span className="cl-item-keyword">{item.keyword}</span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <h2 className="cl-item-title">{item.title}</h2>
                        <div className="cl-item-body">
                          {item.paragraphs.map((p, j) => (
                            <p key={j}>{p}</p>
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </main>
    </div>
  );
}
