// Deliberately a passthrough.
//
// This used to wrap every page in a Framer Motion div with `initial={{opacity: 0}}`.
// That state is rendered into the SSR HTML and only cleared on hydration, so any
// interruption to the client animation left the entire site blank. A page
// transition is not worth that failure mode.
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
