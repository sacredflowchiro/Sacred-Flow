import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap narrow center">
        <h1>Page not found</h1>
        <p className="lead">This page may have moved. Try one of these instead:</p>
        <div className="actions">
          <Link className="btn" href="/">Home</Link>
          <Link className="btn btn-ghost" href="/services/">Services</Link>
          <Link className="btn btn-ghost" href="/contact/">Contact</Link>
        </div>
      </div>
    </section>
  );
}
