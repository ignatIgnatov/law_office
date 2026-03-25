import FadeIn from "@/app/components/FadeIn";
import { useTranslations } from "next-intl";

const AboutPage = () => {
  const t = useTranslations("AboutPage");

  const philosophyItems = [
    { title: t("proTitle"), text: t("proText"), icon: "M13 10V3L4 14h7v7l9-11h-7z" },
    { title: t("expertiseTitle"), text: t("expertiseText"), icon: "M12 6.25278C12 6.25278 10.8333 4 8 4C5.16667 4 4 6.25278 4 8.19181C4 11.3148 12 19 12 19C12 19 20 11.3148 20 8.19181C20 6.25278 18.8333 4 16 4C13.1667 4 12 6.25278 12 6.25278Z" },
    { title: t("resultsTitle"), text: t("resultsText"), icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
    { title: t("ethicsTitle"), text: t("ethicsText"), icon: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }
  ];

  const approachItems = [
    { title: t("individualTitle"), text: t("individualText") },
    { title: t("proactiveTitle"), text: t("proactiveText") },
    { title: t("businessTitle"), text: t("businessText") },
    { title: t("partnershipTitle"), text: t("partnershipText") }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gray-50 pt-32 pb-16">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h1 className="text-5xl font-bold font-serif text-secondary">{t("heroTitle")}</h1>
            <p className="mt-4 text-xl max-w-3xl mx-auto text-gray-600">{t("heroSubtitle")}</p>
          </FadeIn>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-brand-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="prose lg:prose-xl max-w-4xl mx-auto text-secondary text-center">
              <h2 className="text-3xl font-bold mb-6 font-serif">{t("historyTitle")}</h2>
              <p>{t("historyText1")}</p>
              <p>{t("historyText2")}</p>
              <p>{t("historyText3")}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="section-title">{t("philosophyTitle")}</h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-12">{t("philosophySubtitle")}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {philosophyItems.map((item) => (
                <div key={item.title} className="bg-white p-8 rounded-lg shadow-md">
                  <svg className="w-12 h-12 text-primary mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
                  <h3 className="text-xl font-bold mb-2 font-serif">{item.title}</h3>
                  <p className="text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-brand-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="section-title">{t("approachTitle")}</h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 max-w-4xl mx-auto">
              {approachItems.map((item, index) => (
                <div key={item.title} className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                      <span className="text-xl font-bold">{index + 1}</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg leading-6 font-bold text-secondary font-serif">{item.title}</h3>
                    <p className="mt-2 text-base text-gray-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
