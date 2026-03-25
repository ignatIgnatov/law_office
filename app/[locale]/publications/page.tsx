"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { publicationsData } from "./data";
import FadeIn from "@/app/components/FadeIn";

const PublicationsPage = () => {
  const t = useTranslations("PublicationsPage");
  const tCat = useTranslations("Categories");
  const locale = useLocale();
  const [filter, setFilter] = useState("All");

  const categories = [
    { key: "All", name: t("filterAll") },
    { key: "tax", name: tCat("tax") },
    { key: "corporate", name: tCat("corporate") },
    { key: "procurement", name: tCat("procurement") },
    { key: "labor", name: tCat("labor") },
    { key: "data", name: tCat("data") },
    { key: "inheritance", name: tCat("inheritance") },
    { key: "admin", name: tCat("admin") },
    { key: "real_estate", name: tCat("real_estate") },
    { key: "criminal", name: tCat("criminal") },
  ];

  const filteredPublications =
    filter === "All"
      ? publicationsData
      : publicationsData.filter((p) => p.en.category === filter);

  return (
    <>
      <section className="bg-gray-50 pt-32 pb-16">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h1 className="text-5xl font-bold font-serif text-secondary">{t("heroTitle")}</h1>
            <p className="mt-4 text-xl max-w-3xl mx-auto text-gray-600">{t("heroSubtitle")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category.key}
                  onClick={() => setFilter(category.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
                    filter === category.key
                      ? "bg-primary text-white"
                      : "bg-white text-secondary hover:bg-primary/10 shadow-sm"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="space-y-8">
              {filteredPublications.map((pub) => {
                const pubLocaleData = pub[locale as "en" | "bg"] || pub.en;
                return (
                  <div key={pub.slug} className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-xl">
                    <div className="p-8">
                      <p className="text-sm text-primary font-semibold">{tCat(pub.en.category as any)}</p>
                      <h3 className="text-2xl font-bold font-serif mt-2 mb-3 text-secondary">
                        <Link href={`/${locale}/publications/${pub.slug}`} className="hover:text-primary transition-colors duration-200">
                          {pubLocaleData.title}
                        </Link>
                      </h3>
                      <p className="text-gray-500 text-sm mb-4">{pub.date} | {pubLocaleData.author}</p>
                      <p className="text-gray-600 leading-relaxed">{pubLocaleData.summary}</p>
                      <div className="mt-6">
                        <Link
                          href={`/${locale}/publications/${pub.slug}`}
                          className="font-semibold text-primary hover:text-primary-hover"
                        >
                          {t("readMore")}
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-brand-background">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="section-title">{t("subscriptionTitle")}</h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">{t("subscriptionSubtitle")}</p>
            <form className="max-w-md mx-auto flex">
              <input
                type="email"
                placeholder={t("emailPlaceholder")}
                className="w-full px-4 py-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <button type="submit" className="btn-primary rounded-l-none">
                {t("subscribeButton")}
              </button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default PublicationsPage;
