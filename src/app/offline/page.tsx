import Link from "next/link";
import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <section className="not-found">
      <div>
        <WifiOff size={48} aria-hidden="true" />
        <h1>You&apos;re offline.</h1>
        <p>
          Previously opened calculators still work offline. Reconnect once to
          load a page you have not visited yet.
        </p>
        <Link className="button" href="/calculators">
          Open calculators
        </Link>
      </div>
    </section>
  );
}
