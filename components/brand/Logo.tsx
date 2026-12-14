export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <path
        d="M22 3C10 3 2 10 2 20c0 6 3 11 9 14l-2 8 11-5c13 1 22-6 22-17S33 3 22 3Z"
        fill="#ff91c8"
        stroke="#19171b"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <g fill="#19171b">
        <ellipse cx="16.5" cy="17" rx="1.85" ry="3.6" />
        <ellipse cx="27" cy="17" rx="1.85" ry="3.6" />
      </g>
      <path d="M14 24q7.5 9 16-1" stroke="#19171b" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-1.5 ${className}`}>
      <LogoMark className="size-7 min-[375px]:size-9 -rotate-6 sm:size-11" />
      <span className="pt-1 text-[1.5rem] min-[375px]:text-[1.95rem] leading-none font-extrabold tracking-[-.045em] stretch-semi sm:text-[2.35rem]">poocho</span>
    </span>
  );
}
