import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <span>404</span>
        <h1>This page isn&apos;t drawing any power.</h1>
        <p>The link may have changed, or the calculator does not exist.</p>
        <Link href="/calculators" className="button">
          <ArrowLeft size={17} /> Back to calculators
        </Link>
      </div>
    </section>
  );
}
