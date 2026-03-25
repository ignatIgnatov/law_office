import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import FadeIn from "@/app/components/FadeIn";
import Counter from "@/app/components/Counter";
import TeamMember from "@/app/components/TeamMember";
import { teamData } from "./team/data"; // Import real team data

export default function Home() {
  const t = useTranslations("HomePage");
  const tServices = useTranslations("ServicesPage");
  const locale = useLocale();

  // Select first 3 practice areas to feature on the home page
  const practiceAreas = [
    { title: tServices("commercialTitle"), description: tServices("commercialText") },
    { title: tServices("corporateTitle"), description: tServices("corporateText") },
    { title: tServices("taxTitle"), description: tServices("taxText") },
  ];

  // Select first 3 team members to feature on the home page
  const featuredTeam = teamData.slice(0, 3);

  return (
    <>
      <section className="relative h-screen">
        <Image
          src="/hero-background.jpg"
          alt="Law books"
          fill
          className="object-cover"
          quality={100}
          priority
        />
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-bold font-serif">{t("firmName")}</h1>
            <p className="mt-4 text-xl md:text-2xl">{t("heroTitle")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-brand-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="section-title">{t("aboutTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="prose lg:prose-lg max-w-none text-gray-600">
                <p>{t("aboutText1")}</p>
                <p>{t("aboutText2")}</p>
              </div>
              <div>
                <Image
                  src="/about-us.jpg"
                  alt="Team meeting"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="section-title">{t("practiceAreasTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {practiceAreas.map((area) => (
                <div key={area.title} className="bg-white p-8 rounded-lg shadow-md text-center">
                  <h3 className="text-xl font-bold mb-2 font-serif">{area.title}</h3>
                  <p className="text-gray-600">{area.description}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-brand-background py-20">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="section-title">{t("achievementsTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-5xl font-bold text-primary">
                  <Counter value={30} />+
                </h3>
                <p className="text-lg mt-2">{t("yearsExperience")}</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-primary">
                  <Counter value={1000} />+
                </h3>
                <p className="text-lg mt-2">{t("happyClients")}</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-primary">
                  <Counter value={5000} />+
                </h3>
                <p className="text-lg mt-2">{t("successfulCases")}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="section-title">{t("teamTitle")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredTeam.map((member) => {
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

      <section className="bg-brand-background py-20">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="section-title">{t("contactTitle")}</h2>
            <p className="max-w-2xl mx-auto text-lg mb-8 text-gray-600">{t("contactText")}</p>
            <Link href={`/${locale}/contact`} className="btn-primary">
              {t("contactButton")}
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
