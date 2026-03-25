import { useTranslations } from "next-intl";
import FadeIn from "@/app/components/FadeIn";

const TermsPage = () => {
  const t = useTranslations("TermsPage");

  const sections = [
    { title: t("section1Title"), text: t("section1_1") },
    { text: t("section1_2") },
    { text: t("section1_3") },
    { text: t("section1_4") },
    { title: t("section2Title"), text: t("section2Text") },
    { title: t("section3Title"), text: t("section3Text") },
    { title: t("section4Title"), text: t("section4Text") },
    { title: t("section5Title"), text: t("section5Text") },
    { title: t("section6Title"), text: t("section6Text") },
    { title: t("section7Title"), text: t("section7Text") },
    { title: t("section8Title"), text: t("section8Text") },
    { title: t("section9Title"), text: t("section9Text") },
  ];

  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">{t("title")}</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">{t("intro")}</p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="prose lg:prose-lg text-gray-600 space-y-6">
              {sections.map((section, index) => (
                <div key={index}>
                  {section.title && <h3 className="text-2xl font-bold font-serif text-gray-800 mt-8">{section.title}</h3>}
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

export default TermsPage;
