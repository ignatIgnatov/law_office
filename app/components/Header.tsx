"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYPos = useRef(0);

  // Pages that should have a solid header from the start
  const solidHeaderPages = [
    "/team",
    "/contact",
    "/privacy-policy",
    "/publications",
    "/about",
  ];

  // Check if the current page is one of the solid header pages
  const isSolidHeaderPage = solidHeaderPages.some(p => pathname.includes(p));

  useEffect(() => {
    const handleScroll = () => {
      const yPos = window.scrollY;
      const isScrollingUp = yPos < lastYPos.current;

      setIsScrolled(yPos > 10);

      if (Math.abs(yPos - lastYPos.current) > 5) {
        if (yPos > 150 && !isScrollingUp) {
          setHidden(true);
        } else {
          setHidden(false);
        }
      }

      lastYPos.current = yPos;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerVariants = {
    visible: { y: 0 },
    hidden: { y: "-100%" },
  };

  const showSolidHeader = isScrolled || isSolidHeaderPage;

  const linkColorClass = showSolidHeader ? "text-secondary" : "text-white";
  const textShadowClass = showSolidHeader ? "" : "text-shadow";

  return (
    <motion.header
      variants={headerVariants}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        showSolidHeader
          ? "bg-white/80 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Link href={`/${locale}`}>
          <Image
            src="/logo.png"
            alt="Peshkovski & Karamelski"
            width={240}
            height={60}
            className={`transition-all duration-300 ${!showSolidHeader ? "invert-on-transparent" : ""}`}
          />
        </Link>
        <div className="flex items-center space-x-8">
          <nav>
            <ul className="flex space-x-8">
              <li>
                <Link href={`/${locale}/about`} className={`nav-link ${linkColorClass} hover:text-primary ${textShadowClass}`}>
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className={`nav-link ${linkColorClass} hover:text-primary ${textShadowClass}`}>
                  {t("services")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/team`} className={`nav-link ${linkColorClass} hover:text-primary ${textShadowClass}`}>
                  {t("team")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/publications`} className={`nav-link ${linkColorClass} hover:text-primary ${textShadowClass}`}>
                  {t("publications")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className={`nav-link ${linkColorClass} hover:text-primary ${textShadowClass}`}>
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </nav>
          <div className={`${linkColorClass} ${textShadowClass}`}>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
