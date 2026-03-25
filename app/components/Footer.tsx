import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  const t = useTranslations("Footer");
  const tHeader = useTranslations("Header");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const mainLinks = [
    { href: "/about", label: tHeader("about") },
    { href: "/services", label: tHeader("services") },
    { href: "/team", label: tHeader("team") },
    { href: "/publications", label: tHeader("publications") },
    { href: "/contact", label: tHeader("contact") },
  ];

  const legalLinks = [
    { href: "/privacy-policy", label: t("privacyPolicy") },
    { href: "/terms-of-use", label: t("termsOfUse") },
    { href: "/copyright", label: t("copyright") },
    { href: "/legal-aspects", label: t("legalAspects") },
  ];

  return (
    <footer className="bg-secondary text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About the Firm */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">{t("aboutFirm")}</h3>
            <p className="text-sm">{t("description")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${link.href}`} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">{t("legalLinks")}</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={`/${locale}${link.href}`} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm">
          <p>{t("rightsReserved", { year })}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
