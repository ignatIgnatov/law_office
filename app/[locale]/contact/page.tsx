import { useTranslations } from "next-intl";
import FadeIn from "@/app/components/FadeIn";
import Image from "next/image";

const ContactPage = () => {
  const t = useTranslations("ContactPage");
  const tSubjects = useTranslations("ContactPage.subjects");

  const subjects = ["corporate", "international", "real_estate", "other"];

  const contactInfo = [
    {
      label: t("addressLabel"),
      value: t("addressText"),
      icon: <svg className="w-6 h-6 text-primary mt-1 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
    },
    {
      label: t("phoneLabelPage"),
      value: "+359 92 123 456\n+359 92 123 457",
      icon: <svg className="w-6 h-6 text-primary mt-1 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
    },
    {
      label: t("emailLabelPage"),
      value: "office@pklaw.bg\ninfo@pklaw.bg",
      icon: <svg className="w-6 h-6 text-primary mt-1 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
    }
  ];

  return (
    <>
      <section className="relative h-96">
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <FadeIn>
            <h1 className="text-5xl font-bold font-serif">{t("title")}</h1>
            <p className="mt-4 text-xl">{t("subtitle")}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-brand-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left Column: Form */}
              <div>
                <h2 className="text-3xl font-bold mb-6 font-serif">{t("formTitle")}</h2>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-bold mb-2">{t("nameLabel")} *</label>
                    <input type="text" id="name" placeholder={t("namePlaceholder")} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-bold mb-2">{t("emailLabel")} *</label>
                    <input type="email" id="email" placeholder={t("emailPlaceholder")} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-bold mb-2">{t("phoneLabel")}</label>
                    <input type="tel" id="phone" placeholder={t("phonePlaceholder")} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-gray-700 font-bold mb-2">{t("subjectLabel")} *</label>
                    <select id="subject" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required>
                      <option value="">{t("subjectPlaceholder")}</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {tSubjects(subject)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-bold mb-2">{t("messageLabel")} *</label>
                    <textarea id="message" rows={6} placeholder={t("messagePlaceholder")} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" required></textarea>
                  </div>
                  <p className="text-sm text-gray-500">{t("formDisclaimer")}</p>
                  <button type="submit" className="btn-primary w-full">{t("sendButton")}</button>
                </form>
              </div>

              {/* Right Column: Contact Info */}
              <div className="sticky top-28">
                <h2 className="text-3xl font-bold mb-6 font-serif">{t("officeTitle")}</h2>
                <div className="space-y-6">
                  {contactInfo.map(info => (
                    <div key={info.label} className="flex items-start">
                      {info.icon}
                      <div>
                        <h3 className="font-bold text-secondary">{info.label}</h3>
                        <p className="text-gray-600 whitespace-pre-line">{info.value}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-primary mt-1 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <div>
                      <h3 className="font-bold text-secondary">{t("workingHoursTitle")}</h3>
                      <p className="text-gray-600 whitespace-pre-line">{t("workingHoursText")}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 bg-yellow-100/60 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg">
                  <h4 className="font-bold">{t("importantTitle")}</h4>
                  <p>{t("importantText")}</p>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-4 font-serif">{t("locationTitle")}</h3>
                  <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d2918.2865085694007!2d23.54720613683981!3d43.20550375909615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x40ab18e09f400477%3A0xfaa98d81364b0959!2z0JLRgNCw0YbQsCDQptC10L3RgtGK0YAsINGD0LsuIOKAntCf0L7Qu9C60L7QstC90LjQuiDQm9GD0LrQsNGI0L7QsuKAnCAxMSwgMzAwMCDQktGA0LDRhtCw!3m2!1d43.2055!2d23.549789999999998!5e0!3m2!1sbg!2sbg!4v1774344095661!5m2!1sbg!2sbg"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
