import { useTranslations } from "next-intl";
import FadeIn from "@/app/components/FadeIn";

const LegalAspectsPage = () => {
  const t = useTranslations("LegalAspectsPage");

  const sections = [
    { title: t("contentTitle"), text: t("contentText") },
    { title: t("thirdPartyTitle"), text: t("thirdPartyText") },
    { title: t("copyrightTitle"), text: t("copyrightText") },
    { title: t("personalDataTitle"), text: t("personalDataText") },
  ];

  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">{t("title")}</h2>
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

export default LegalAspectsPage;
