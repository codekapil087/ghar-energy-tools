"use client";

import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in window.navigator &&
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

export function InstallAppButton({
  className = "button button-large"
}: {
  className?: string;
}) {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standaloneCheck = window.setTimeout(() => {
      setInstalled(isStandalone());
    }, 0);

    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstallPrompt(null);
      setShowIosHelp(false);
      setInstalled(true);
    };

    window.addEventListener("beforeinstallprompt", handlePrompt);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.clearTimeout(standaloneCheck);
      window.removeEventListener("beforeinstallprompt", handlePrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (installed) {
    return (
      <span className="install-complete" role="status">
        Installed on this device
      </span>
    );
  }

  const handleInstall = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
      return;
    }

    if (isIosDevice()) {
      setShowIosHelp(true);
      return;
    }

    document.getElementById("manual-install-help")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };

  return (
    <div className="install-control">
      <button className={className} type="button" onClick={handleInstall}>
        <Download size={18} aria-hidden="true" />
        Install free app
      </button>
      {showIosHelp && (
        <p className="ios-install-help" role="status">
          <Share2 size={17} aria-hidden="true" />
          In Safari, tap Share, then choose Add to Home Screen.
        </p>
      )}
    </div>
  );
}
