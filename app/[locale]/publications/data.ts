export interface PublicationData {
  slug: string;
  date: string;
  en: {
    title: string;
    summary: string;
    content: string;
    category: string;
    author: string;
  };
  bg: {
    title: string;
    summary: string;
    content: string;
    category: string;
    author: string;
  };
}

export const publicationsData: PublicationData[] = [
  {
    slug: "tax-audit-appeal",
    date: "15 януари 2026",
    en: {
      title: "Tax Audit. Appealing an Audit Act",
      summary: "Analysis of the procedure for appealing audit acts and the possibilities for protecting the taxable person. We examine the main stages of the procedure and the most common mistakes.",
      content: "<p>Content of the article about tax audit appeals...</p>",
      category: "tax",
      author: "Tsvetizar Karamelski, Esq."
    },
    bg: {
      title: "Данъчна ревизия. Обжалване на ревизионен акт",
      summary: "Анализ на процедурата по обжалване на ревизионни актове и възможностите за защита на данъчно задълженото лице. Разглеждаме основните етапи на процедурата и най-често срещаните грешки.",
      content: "<p>Съдържание на статията за обжалване на ревизионни актове...</p>",
      category: "tax",
      author: "Адв. Цветизар Карамелски"
    },
  },
  {
    slug: "ma-new-requirements",
    date: "8 януари 2026",
    en: {
      title: "New Requirements for Mergers and Acquisitions",
      summary: "Review of the current legislative changes in the field of corporate transactions. What investors and companies need to know when planning M&A deals in 2026.",
      content: "<p>Content of the article about M&A requirements...</p>",
      category: "corporate",
      author: "Gosho Peshkovski, Esq."
    },
    bg: {
      title: "Нови изисквания при сливания и придобивания",
      summary: "Преглед на актуалните законодателни промени в областта на корпоративните транзакции. Какво трябва да знаят инвеститорите и компаниите при планиране на M&A сделки през 2026 година.",
      content: "<p>Съдържание на статията за изискванията при сливания и придобивания...</p>",
      category: "corporate",
      author: "Адв. Гошо Пешковски"
    },
  },
  {
    slug: "public-procurement-selection-criteria",
    date: "20 декември 2025",
    en: {
      title: "Public Procurement: Selection Criteria",
      summary: "Practical guidance for participants in public procurement procedures regarding the requirements for technical capabilities and financial standing. How to prepare a successful bid.",
      content: "<p>Content of the article about public procurement...</p>",
      category: "procurement",
      author: "Petar Georgiev, Esq."
    },
    bg: {
      title: "Обществени поръчки: Критерии за подбор",
      summary: "Практически насоки за участници в процедури по ЗОП относно изискванията за технически възможности и финансово състояние. Как да подготвите успешна оферта.",
      content: "<p>Съдържание на статията за обществени поръчки...</p>",
      category: "procurement",
      author: "Адв. Петър Георгиев"
    },
  },
  {
    slug: "labor-relations-digital-era",
    date: "5 декември 2025",
    en: {
      title: "Labor Relations in the Digital Era",
      summary: "How digitalization is changing labor relations and what are the legal challenges for employers when introducing remote work and flexible forms of employment.",
      content: "<p>Content of the article about labor relations...</p>",
      category: "labor",
      author: "Maria Dimitrova, Esq."
    },
    bg: {
      title: "Трудови отношения в дигиталната ера",
      summary: "Как дигитализацията променя трудовите отношения и какви са правните предизвикателства пред работодателите при въвеждане на дистанционна работа и гъвкави форми на заетост.",
      content: "<p>Съдържание на статията за трудовите отношения...</p>",
      category: "labor",
      author: "Адв. Мария Димитрова"
    },
  },
  {
    slug: "data-protection-gdpr-updates",
    date: "28 ноември 2025",
    en: {
      title: "Data Protection and GDPR: Current Issues",
      summary: "Update on the requirements for personal data protection and practical advice for businesses on how to achieve compliance with the GDPR provisions.",
      content: "<p>Content of the article about GDPR...</p>",
      category: "data",
      author: "Gosho Peshkovski, Esq."
    },
    bg: {
      title: "Защита на данните и GDPR: Актуални въпроси",
      summary: "Актуализация на изискванията за защита на личните данни и практически съвети за бизнеса как да постигне съответствие с разпоредбите на GDPR.",
      content: "<p>Съдържание на статията за GDPR...</p>",
      category: "data",
      author: "Адв. Гошо Пешковски"
    },
  },
  {
    slug: "new-rules-real-estate-inheritance",
    date: "15 ноември 2025",
    en: {
      title: "New Rules for Real Estate Inheritance",
      summary: "A detailed review of the latest legislative changes regarding the inheritance of real estate and practical advice for heirs.",
      content: "<p>Content of the article about real estate inheritance...</p>",
      category: "inheritance",
      author: "Elena Ivanova, Esq."
    },
    bg: {
      title: "Новите правила за наследяване на недвижими имоти",
      summary: "Подробен преглед на последните промени в законодателството относно наследяването на недвижими имоти и практически съвети за наследниците.",
      content: "<p>Съдържание на статията за наследяване на недвижими имоти...</p>",
      category: "inheritance",
      author: "Адв. Елена Иванова"
    },
  },
  {
    slug: "administrative-disputes-strategies",
    date: "3 ноември 2025",
    en: {
      title: "Administrative Disputes: Strategies for Success",
      summary: "Analysis of effective strategies in conducting administrative disputes and appealing administrative acts. Procedural features and deadlines.",
      content: "<p>Content of the article about administrative disputes...</p>",
      category: "admin",
      author: "Tsvetizar Karamelski, Esq."
    },
    bg: {
      title: "Административни спорове: Стратегии за успех",
      summary: "Анализ на ефективните стратегии при водене на административни спорове и обжалване на административни актове. Процесуални особености и срокове.",
      content: "<p>Съдържание на статията за административни спорове...</p>",
      category: "admin",
      author: "Адв. Цветизар Карамелски"
    },
  },
  {
    slug: "real-estate-purchase-agreement",
    date: "22 октомври 2025",
    en: {
      title: "The Real Estate Purchase Agreement",
      summary: "Everything you need to know when concluding a real estate purchase agreement: documents, procedure, taxes, and fees.",
      content: "<p>Content of the article about real estate purchase agreements...</p>",
      category: "real_estate",
      author: "Elena Ivanova, Esq."
    },
    bg: {
      title: "Договорът за покупко-продажба на недвижим имот",
      summary: "Всичко, което трябва да знаете при сключване на договор за покупко-продажба на недвижим имот: документи, процедура, данъци и такси.",
      content: "<p>Съдържание на статията за договори за покупко-продажба на недвижими имоти...</p>",
      category: "real_estate",
      author: "Адв. Елена Иванова"
    },
  },
  {
    slug: "criminal-liability-llc-manager",
    date: "10 октомври 2025",
    en: {
      title: "Criminal Liability of an LLC Manager",
      summary: "Under what conditions the manager of a company can be held criminally liable and how to protect yourself from unfair accusations.",
      content: "<p>Content of the article about criminal liability of an LLC manager...</p>",
      category: "criminal",
      author: "Nikolay Stoyanov, Esq."
    },
    bg: {
      title: "Наказателна отговорност на управителя на ООД",
      summary: "При какви условия управителят на дружество може да носи наказателна отговорност и как да се защитите от несправедливи обвинения.",
      content: "<p>Съдържание на статията за наказателна отговорност на управителя на ООД...</p>",
      category: "criminal",
      author: "Адв. Николай Стоянов"
    },
  }
];
