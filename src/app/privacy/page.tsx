import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ghar Energy Tools handles calculator inputs, advertising and site data."
};

export default function PrivacyPage() {
  return (
    <section className="page-section">
      <div className="container prose-page legal-page">
        <div className="page-intro">
          <span className="eyebrow">Privacy policy</span>
          <h1>Your calculator inputs stay with you.</h1>
          <p>Last updated: 30 July 2026</p>
        </div>
        <article className="long-form">
          <h2>Calculator data</h2>
          <p>
            Calculator inputs and results are processed locally in your web
            browser. Ghar Energy Tools does not require an account and does not
            send those values to a project database or calculation server.
          </p>
          <h2>Basic technical data</h2>
          <p>
            Our hosting provider may process standard request information such
            as IP address, browser type, requested page, timestamp and security
            signals to deliver and protect the website. We do not use this data
            to reconstruct the values you type into a calculator.
          </p>
          <h2>Advertising</h2>
          <p>
            If advertising is enabled, Google and its partners may use cookies
            or similar technologies to serve, measure and limit ads according
            to applicable settings and law. Ads are disabled in the site code
            until a valid publisher configuration is supplied.
          </p>
          <p>
            Visitors can manage advertising choices through Google&apos;s ad
            settings and browser controls. Where consent is legally required, a
            compliant consent mechanism must be enabled before personalised
            advertising is shown.
          </p>
          <h2>Installed web app and offline storage</h2>
          <p>
            If you install the web app, your browser stores the application
            shell and calculator pages on your device so they can open faster
            and continue working offline. You can remove this cached data by
            uninstalling the web app or clearing this site&apos;s browser data.
          </p>
          <h2>Android download</h2>
          <p>
            The Android APK is distributed through the official project
            repository. The current app does not require an account, analytics
            SDK or access to your calculator inputs. Android and the download
            host may process standard security and download information.
          </p>
          <h2>Links to other websites</h2>
          <p>
            Guides may link to official sources or third-party websites. Their
            privacy practices are governed by their own policies.
          </p>
          <h2>Changes</h2>
          <p>
            This policy will be updated when analytics, advertising, contact
            forms or other data-processing features materially change. The
            review date at the top will change at the same time.
          </p>
        </article>
      </div>
    </section>
  );
}
