import Link from "next/link";

/** Inner-route hero: crumbs, a giant title, a lede and a ghost page number. */
export default function PageHero({ n, title, accent, lede, children }: { n: string; title: string; accent?: string; lede: string; children?: React.ReactNode }) {
  return (
    <section className="phero">
      <div className="ghostnum" aria-hidden="true">{n}</div>
      <div className="wrap" style={{ position: "relative" }}>
        <div className="crumbs">
          <Link href="/">ZEREBLAST</Link>
          <span aria-hidden="true">/</span>
          <span className="pg">PAGE {n}</span>
        </div>
        <h1 className="display">
          {title}
          {accent && (
            <>
              {" "}
              <span className="heat-text">{accent}</span>
            </>
          )}
        </h1>
        <p className="lede">{lede}</p>
        {children && <div className="phero-row">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ k, n, title, lede, right }: { k: string; n?: string; title: React.ReactNode; lede?: string; right?: React.ReactNode }) {
  return (
    <div className="sh">
      <div className="sh-top">
        <span className="sh-k">
          {n && <b>{n} </b>}/ {k}
        </span>
        <span className="sh-rule" aria-hidden="true" />
        {right}
      </div>
      <div className="sh-row">
        <h2 className="display sh-t">{title}</h2>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </div>
  );
}
