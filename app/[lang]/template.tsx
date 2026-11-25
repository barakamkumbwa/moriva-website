// template.tsx hujengwa upya kila unapohamia ukurasa mwingine,
// kwa hiyo hapa ndipo tunaweka mpito (transition) wa kurasa.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
