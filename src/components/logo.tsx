export function LogoMark({ className = 'size-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      {/* A castle wall with an open gate. */}
      <path fill="#5b54f0" d="M4 4h5.2v4.6h4.2V4h5.2v4.6h4.2V4H28v22a2 2 0 0 1-2 2h-5.5v-8a4.5 4.5 0 0 0-9 0v8H6a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
      <LogoMark />
      <span>HostWall</span>
    </span>
  );
}
