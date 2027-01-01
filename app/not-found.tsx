import Link from "next/link";
import { Arrow, Emblem } from "@/components/Brand";
import { SECTORS } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="phero" style={{ minHeight: "70vh" }}>
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 40, alignItems: "center" }}>
        <div>
          <div className="crumbs"><span>ERROR 404</span></div>
          <h1 className="display">MISPRINT<span className="heat-text">!</span></h1>
          <p className="lede">That page didn&apos;t make it into this issue. Pick a real one below, or head back to the cover.</p>
          <div className="phero-row">
            <Link href="/" className="btn btn-heat">BACK TO THE COVER <Arrow /></Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 24 }}>
            {SECTORS.map((s) => (
              <Link key={s.href} href={s.href} className="tag" style={{ textDecoration: "none" }}>{s.n} · {s.label}</Link>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", placeItems: "center" }}>
          <Emblem size={300} spin />
        </div>
      </div>
    </section>
  );
}
