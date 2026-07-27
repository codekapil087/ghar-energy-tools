import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact and feedback information for Ghar Energy Tools."
};

export default function ContactPage() {
  return (
    <section className="page-section">
      <div className="container prose-page">
        <div className="page-intro">
          <span className="eyebrow">Contact</span>
          <h1>Found a formula issue or have a useful suggestion?</h1>
          <p>
            Clear feedback helps make the tools more accurate and easier to
            understand.
          </p>
        </div>
        <article className="contact-card">
          <h2>Before sending feedback</h2>
          <p>
            Please include the calculator name, the values you entered, the
            result you expected and any source that supports the correction.
            Do not include electricity account numbers, addresses or other
            sensitive personal information.
          </p>
          <p>
            A public support email will be added here when the project&apos;s
            custom domain is connected. Until then, use the project owner&apos;s
            existing contact channel.
          </p>
          <Link href="/methodology" className="text-link text-link-dark">
            Review our calculation method
          </Link>
        </article>
      </div>
    </section>
  );
}
