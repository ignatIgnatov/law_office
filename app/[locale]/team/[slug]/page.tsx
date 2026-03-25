import { teamData, TeamMemberData } from "../data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import FadeIn from "@/app/components/FadeIn";

export async function generateStaticParams() {
  return teamData.map((member) => ({
    slug: member.slug,
  }));
}

const getTeamMember = (slug: string): TeamMemberData | undefined => {
  return teamData.find((member) => member.slug === slug);
};

export default async function TeamMemberPage({
  params,
}: {
  params: { slug: string };
}) {
  const t = await getTranslations("TeamMemberPage");
  const member = getTeamMember(params.slug);
  const locale = await getLocale();

  if (!member) {
    notFound();
  }

  const memberLocaleData = member[locale as "en" | "bg"] || member.en;

  return (
    <div className="bg-brand-background">
      <FadeIn>
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Left Column */}
            <div className="md:col-span-1">
              <div className="sticky top-28">
                <Image
                  src={member.imageUrl}
                  alt={memberLocaleData.name}
                  width={350}
                  height={350}
                  className="rounded-lg shadow-lg object-cover w-full"
                />
                <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
                  <h1 className="text-3xl font-bold font-serif">{memberLocaleData.name}</h1>
                  <p className="text-lg text-primary font-semibold">{memberLocaleData.position}</p>
                  <div className="mt-4 border-t pt-4 space-y-2">
                    <p><strong>Email:</strong> <a href={`mailto:${member.email}`} className="text-secondary hover:text-primary">{member.email}</a></p>
                    <p><strong>Phone:</strong> <a href={`tel:${member.phone}`} className="text-secondary hover:text-primary">{member.phone}</a></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-2">
              <div className="prose lg:prose-lg max-w-none text-secondary">
                <h2 className="text-3xl font-bold mb-4 font-serif">{t("experienceTitle")}</h2>
                <p>{memberLocaleData.bio}</p>

                <h2 className="text-3xl font-bold mt-12 mb-6 font-serif">{t("specializationTitle")}</h2>
                <p>{memberLocaleData.specialization}</p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
