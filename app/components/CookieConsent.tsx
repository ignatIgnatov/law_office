"use client";

import { useEffect, useState } from "react";
import Link from "next/link"; // <-- CORRECT IMPORT
import { useLocale, useTranslations } from "next-intl";

type Consent = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

const initialConsent: Consent = {
  necessary: true,
  analytics: false,
  marketing: false,
};

const CookieIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.75 7.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zm3.5 1.5a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5zm4.25-1.5a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zm-3.5 4a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5z" clipRule="evenodd" />
  </svg>
);

const CookieConsent = () => {
  const t = useTranslations("CookieConsent");
  const locale = useLocale();
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showSettingsButton, setShowSettingsButton] = useState(false);
  const [consent, setConsent] = useState<Consent>(initialConsent);

  useEffect(() => {
    const storedConsent = localStorage.getItem("cookie_consent");
    if (!storedConsent) {
      setShowBanner(true);
      setShowSettingsButton(false);
    } else {
      setConsent(JSON.parse(storedConsent));
      setShowBanner(false);
      setShowSettingsButton(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const newConsent = { necessary: true, analytics: true, marketing: true };
    setConsent(newConsent);
    localStorage.setItem("cookie_consent", JSON.stringify(newConsent));
    setShowBanner(false);
    setShowSettingsButton(true);
  };

  const handleSavePreferences = () => {
    localStorage.setItem("cookie_consent", JSON.stringify(consent));
    setShowBanner(false);
    setShowModal(false);
    setShowSettingsButton(true);
  };

  const handleToggle = (type: keyof Consent) => {
    if (type === "necessary") return;
    setConsent((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  if (!showBanner && !showModal && !showSettingsButton) {
    return null;
  }

  return (
    <>
      {showSettingsButton && !showModal && (
        <button onClick={() => setShowModal(true)} className="cookie-settings-button">
          <CookieIcon />
        </button>
      )}

      {showBanner && !showModal && (
        <div className="cookie-banner">
          <p>
            {t("text")}{" "}
            <Link href={`/${locale}/privacy-policy`} className="underline hover:text-primary">
              {t("privacyPolicy")}
            </Link>
            .
          </p>
          <div className="flex space-x-4">
            <button onClick={handleAcceptAll} className="btn-primary">{t("acceptAll")}</button>
            <button onClick={() => setShowModal(true)} className="btn-secondary">{t("customize")}</button>
          </div>
        </div>
      )}

      {showModal && (
        <div className="cookie-modal-overlay">
          <div className="cookie-modal-content">
            <h2 className="text-2xl font-bold mb-4">{t("preferencesTitle")}</h2>
            <p className="mb-6">{t("preferencesText")}</p>
            <div className="space-y-4">
              <div>
                <label className="flex items-center justify-between">
                  <span>
                    <strong>{t("necessaryTitle")}</strong>
                    <p className="text-sm text-gray-500">{t("necessaryText")}</p>
                  </span>
                  <input type="checkbox" checked readOnly disabled />
                </label>
              </div>
              <div>
                <label className="flex items-center justify-between">
                  <span>
                    <strong>{t("analyticsTitle")}</strong>
                    <p className="text-sm text-gray-500">{t("analyticsText")}</p>
                  </span>
                  <input type="checkbox" checked={consent.analytics} onChange={() => handleToggle("analytics")} />
                </label>
              </div>
              <div>
                <label className="flex items-center justify-between">
                  <span>
                    <strong>{t("marketingTitle")}</strong>
                    <p className="text-sm text-gray-500">{t("marketingText")}</p>
                  </span>
                  <input type="checkbox" checked={consent.marketing} onChange={() => handleToggle("marketing")} />
                </label>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button onClick={handleSavePreferences} className="btn-primary">{t("saveButton")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent;
