import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <div className="wrap narrow center">
        <h1>Page not found</h1>
        <p>This page may have moved. Try one of these instead:</p>
        <div className="actions">
          <Link className="btn btn-teal" href="/">Home</Link>
          <Link className="btn btn-gold" href="/#services">Services</Link>
          <Link className="btn btn-gold" href="/#contact">Contact</Link>
        </div>
      </div>
    </section>
  );
}
