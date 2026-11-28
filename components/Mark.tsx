// The caret mark: an "A" drawn as a deploy caret (^) with a build cursor as its crossbar.
export function Mark({ size = 20, cursor = "var(--accent)" }: { size?: number; cursor?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 20 12 4l7.5 16" stroke="currentColor" strokeWidth="2.75" strokeLinejoin="miter" />
      <rect x="9" y="13" width="6" height="3.5" fill={cursor} />
    </svg>
  )
}

export function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
