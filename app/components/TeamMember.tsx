import Image from "next/image";
import Link from "next/link"; // <-- CORRECT IMPORT
import { useLocale, useTranslations } from "next-intl";

interface TeamMemberProps {
  name: string;
  position: string;
  imageUrl: string;
  slug: string;
}

const TeamMember = ({ name, position, imageUrl, slug }: TeamMemberProps) => {
  const t = useTranslations("TeamMember");
  const locale = useLocale();

  return (
    <div className="text-center">
      <Image
        src={imageUrl}
        alt={name}
        width={250}
        height={250}
        className="rounded-full mx-auto mb-4 shadow-lg"
      />
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="text-gray-500 mb-2">{position}</p>
      <Link
        href={`/${locale}/team/${slug}`}
        className="text-primary hover:text-primary-hover font-semibold"
      >
        {t("viewProfile")}
      </Link>
    </div>
  );
};

export default TeamMember;
