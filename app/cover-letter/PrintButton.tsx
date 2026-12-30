'use client';

/* app/resume/PrintButton 과 하는 일은 같지만 가져다 쓰지 않는다.
   resume 은 동결 라우트라 두 문서가 파일을 공유하지 않게 둔다. */
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="cl-print-button">
      PDF로 저장 / 인쇄
    </button>
  );
}
