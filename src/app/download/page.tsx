import type { Metadata } from "next";
import { Download, Globe2, LockKeyhole, Smartphone } from "lucide-react";
import { InstallAppButton } from "@/components/InstallAppButton";

const apkDownloadUrl =
  process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL ||
  "https://github.com/codekapil087/ghar-energy-tools/releases/latest/download/ghar-energy-tools.apk";

export const metadata: Metadata = {
  title: "Install the Free App",
  description:
    "Install Ghar Energy Tools as a free PWA or download the signed Android APK."
};

export default function DownloadPage() {
  return (
    <section className="page-section download-page">
      <div className="container prose-page">
        <div className="page-intro page-intro-wide">
          <span className="eyebrow">Free app</span>
          <h1>Keep your energy tools one tap away.</h1>
          <p>
            Install the lightweight web app for automatic updates, or download
            the signed Android APK directly from our official GitHub release.
          </p>
        </div>

        <div className="download-options">
          <article className="download-card download-card-featured">
            <span className="download-icon">
              <Globe2 aria-hidden="true" />
            </span>
            <span className="download-label">Recommended</span>
            <h2>Install the web app</h2>
            <p>
              No app-store account, no manual updates and almost no storage.
              Calculators you open are available offline.
            </p>
            <InstallAppButton />
          </article>

          <article className="download-card">
            <span className="download-icon">
              <Smartphone aria-hidden="true" />
            </span>
            <span className="download-label">Android 7.0+</span>
            <h2>Download signed APK</h2>
            <p>
              Install the standalone Android package. Android may ask you to
              allow installs from your browser because it is outside Play.
            </p>
            <a
              className="button button-large button-outline"
              href={apkDownloadUrl}
              rel="noopener noreferrer"
            >
              <Download size={18} aria-hidden="true" />
              Download APK
            </a>
          </article>
        </div>

        <div className="install-help" id="manual-install-help">
          <LockKeyhole size={24} aria-hidden="true" />
          <div>
            <h2>Install safely</h2>
            <p>
              Download only from this page or the official
              codekapil087/ghar-energy-tools GitHub release. The APK is
              cryptographically signed so Android can verify future updates
              come from the same publisher. Its SHA-256 fingerprint is shown
              below for independent verification.
            </p>
            <code className="apk-hash">
              8B0015B5BC9F15F9E5C46551476C4C3D6FDC29DA2B969FA56028A0D6B4FF754D
            </code>
            <ol>
              <li>Download the APK and open it from your Downloads folder.</li>
              <li>Allow installs from this browser if Android asks.</li>
              <li>Install the app, then turn that permission off again.</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
