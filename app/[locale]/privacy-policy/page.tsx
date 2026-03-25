import { useTranslations } from "next-intl";
import FadeIn from "@/app/components/FadeIn";

const PrivacyPolicyPage = () => {
  const t = useTranslations("PrivacyPolicyPage");

  const sections = [
    { title: t("section1Title"), text: t("section1Text") },
    { title: t("section2Title"), text: t("section2Text") },
    { title: t("section3Title"), text: t("section3Text") },
  ];

  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">{t("title")}</h2>
            <p className="mt-2 text-sm leading-8 text-gray-600">{t("lastUpdated")}: {new Date().toLocaleDateString()}</p>
            <p className="mt-6 text-lg leading-8 text-gray-600">{t("intro")}</p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="prose lg:prose-lg text-gray-600 space-y-8">
              {sections.map((section) => (
                <div key={section.title}>
                  <h3 className="text-2xl font-bold font-serif text-gray-800">{section.title}</h3>
                  <p>{section.text}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
