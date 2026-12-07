'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

/**
 * 상세 갤러리의 화면 녹화 한 편 — 음소거·반복·인라인 재생.
 *
 * autoPlay 속성을 쓰지 않고 마운트 뒤 play()를 부른다. 속성으로 두면
 * 동작 줄이기 사용자에게도 일단 재생이 시작된 뒤에야 멈출 수 있다.
 * 동작 줄이기에서는 poster에 멈춰 두고 컨트롤을 내어 직접 재생하게 한다.
 *
 * 다른 모션은 globals.css가 CSS로 끄지만(JS 판정은 SSR/CSR 시점 차이가 난다),
 * 영상 재생은 CSS로 막을 수 없어 여기서만 matchMedia를 읽는다.
 * 서버 스냅샷을 false로 두면 첫 페인트는 poster뿐이라 어긋나 보이는 구간이 없다.
 */
const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

export default function GalleryVideo({
  src,
  poster,
  width,
  height,
  label,
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** 영상에는 alt가 없다 — 스크린리더용 이름 */
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.pause();
      return;
    }
    // 저전력 모드 등 브라우저가 자동 재생을 거부하면 poster에 머문다
    el.play().catch(() => {});
  }, [reduced]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      controls={reduced}
      preload="metadata"
      aria-label={label}
      className="block h-auto w-full"
    />
  );
}
