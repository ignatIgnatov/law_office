import { getLocale, getTranslations } from "next-intl/server";
import { teamData } from "./data";
import TeamMember from "@/app/components/TeamMember";
import FadeIn from "@/app/components/FadeIn";
import Image from "next/image";

const TeamPage = async () => {
  const t = await getTranslations("TeamPage");
  const locale = await getLocale();

  return (
    <>
      <section className="relative h-96">
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <FadeIn>
            <h1 className="text-5xl font-bold font-serif">{t("heroTitle")}</h1>
            <p className="mt-4 text-xl max-w-3xl mx-auto">{t("heroSubtitle")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-brand-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {teamData.map((member) => {
                const memberLocaleData = member[locale as "en" | "bg"] || member.en;
                return (
                  <TeamMember
                    key={member.slug}
                    name={memberLocaleData.name}
                    position={memberLocaleData.position}
                    imageUrl={member.imageUrl}
                    slug={member.slug}
                  />
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="section-title">{t("cultureTitle")}</h2>
            <div className="max-w-3xl mx-auto text-lg text-gray-600 space-y-4">
              <p>{t("cultureText1")}</p>
              <p>{t("cultureText2")}</p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default TeamPage;
