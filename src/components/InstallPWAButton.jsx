"use client";

import { useEffect, useState } from "react";

export default function InstallPWAButton() {
  const [showIOSPrompt, setShowIOSPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const isIOS =
      /iphone|ipad|ipod/i.test(window.navigator.userAgent) &&
      !window.matchMedia("(display-mode: standalone)").matches;

    if (isIOS) {
      setShowIOSPrompt(true);
    }

    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      setDeferredPrompt(null);
    }
  };

  if (!showIOSPrompt && !deferredPrompt) return null;

  return (
    <>
      <button
        onClick={handleInstall}
        className="px-3 py-2 rounded bg-blue-600 text-white text-sm"
      >
        Install App
      </button>

      {showIOSPrompt && (
        <div className="fixed bottom-4 left-4 right-4 bg-white p-4 rounded shadow-lg text-sm">
          <p>
            To install this app on iPhone:
            <br />
            Tap <b>Share</b> → <b>Add to Home Screen</b>
          </p>
        </div>
      )}
    </>
  );
}
