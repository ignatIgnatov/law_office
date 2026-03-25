export interface TeamMemberData {
  slug: string;
  imageUrl: string;
  email: string;
  phone: string;
  en: {
    name: string;
    position: string;
    bio: string;
    expertise: string[]; // Can be used for keywords if needed
    specialization: string; // Detailed specialization string
  };
  bg: {
    name: string;
    position: string;
    bio: string;
    bioShort: string; // Short bio for team listing
    expertise: string[];
    specialization: string;
  };
}

export const teamData: TeamMemberData[] = [
  {
    slug: "gosho-peshkovski",
    imageUrl: "/IMG_2932Gosho_peshkovski.jpg",
    email: "g.peshkovski@pklaw.bg",
    phone: "+359 92 123 456", // Example phone
    en: {
      name: "Gosho Petrov Peshkovski, Esq.",
      position: "Senior Partner",
      bio: "Graduated from the Faculty of Law of Sofia University “St. Kliment Ohridski” (1986). Worked as a junior prosecutor, deputy district prosecutor, district prosecutor, lawyer (since 1992), specializing in commercial, tax, and banking law, insolvency, and procedural representation. He has worked as a trustee for companies operating in the textile, chemical, and metallurgical industries. Participated as a legal consultant in projects co-financed by European Union programs to the Ministry of Labor and Social Policy.",
      expertise: ["Corporate Law", "Commercial Law", "Tax Law", "Banking Law", "Insolvency", "Procedural Representation"],
      specialization: "Specialization: Commercial Law, Tax Law, Banking Law, Insolvency, Procedural Representation"
    },
    bg: {
      name: "Адв. Гошо Петров Пешковски",
      position: "Старши съдружник",
      bio: "Завършил е Юридически факултет на СУ „Св. Климент Охридски” /1986г./. Работил като младши прокурор, зам. Районен прокурор, Районен прокурор, адвокат /от 1992г./, специализация в областта на търговско, данъчно и банково право, несъстоятелност и процесуално представителство. Работил е като синдик на дружества с дейност в областта на текстилната, химическата и металургичната промишленост. Участвал като правен консултант по проекти съфинансирани по програми на Европейския съюз към Министерството на труда и социалната политика.",
      bioShort: "Дългогодишен опит в корпоративно и търговско право. Специализирал в Лондон и Ню Йорк. Ръководи сложни M&A транзакции и корпоративни реструктурирания.",
      expertise: ["Корпоративно право", "Търговско право", "Данъчно право", "Банково право", "Несъстоятелност", "Процесуално представителство"],
      specialization: "Специализация: Търговско право, Данъчно право, Банково право, Несъстоятелност, Процесуално представителство"
    },
  },
  {
    slug: "tsvetizar-karamelski",
    imageUrl: "/IMG_2843_Karamelski.jpeg",
    email: "t.karamelski@pklaw.bg",
    phone: "+359 92 123 457", // Example phone
    en: {
      name: "Tsvetizar Borisov Karamelski, Esq.",
      position: "Senior Partner",
      bio: "Graduated from the Higher Institute of the Ministry of Interior “Georgi Dimitrov” (1989), worked as an investigator, legal counsel, lawyer (since 1993), specializing in contract law, administrative law, labor law, banking law, personal data protection, procedural representation.",
      expertise: ["Contract Law", "Administrative Law", "Labor Law", "Banking Law", "Data Protection", "Procedural Representation"],
      specialization: "Specialization: Contract Law, Administrative Law, Labor Law, Banking Law, Data Protection, Procedural Representation"
    },
    bg: {
      name: "Адв. Цветизар Борисов Карамелски",
      position: "Старши съдружник",
      bio: "Завършил е Висш Институт на МВР „Георги Димитров” /1989г./, работил като следовател, като юрисконсулт, адвокат /от 1993г./, специализация в областта на облигационно право, административно право, трудово право, банково право, защита на личните данни, процесуално представителство.",
      bioShort: "Експерт в данъчно и административно право. Дългогодишен опит в сложни данъчни спорове и ревизии. Представлява клиенти пред всички инстанции.",
      expertise: ["Облигационно право", "Административно право", "Трудово право", "Банково право", "Защита на личните данни", "Процесуално представителство"],
      specialization: "Специализация: Облигационно право, Административно право, Трудово право, Банково право, Защита на личните данни, Процесуално представителство"
    },
  },
  {
    slug: "lyudmil-yanchev",
    imageUrl: "/IMG_2857Ludmil_Qnchev.jpg",
    email: "l.yanchev@pklaw.bg",
    phone: "+359 92 123 458", // Example phone
    en: {
      name: "Lyudmil Angelov Yanchev, Esq.",
      position: "Attorney",
      bio: "Graduated from the Faculty of Law of Sofia University “St. Kliment Ohridski”. Lawyer since 2008. Works in the field of commercial, contract, banking law and public procurement, partitions, proceedings under the Spatial Planning Act, administrative-penal proceedings and procedural representation.",
      expertise: ["Commercial Law", "Contract Law", "Banking Law", "Public Procurement", "Partitions", "Administrative-Penal Proceedings", "Procedural Representation"],
      specialization: "Specialization: Commercial Law, Contract Law, Banking Law, Public Procurement, Partitions, Administrative-Penal Proceedings, Procedural Representation"
    },
    bg: {
      name: "Адв. Людмил Ангелов Янчев",
      position: "Адвокат",
      bio: "Завършил е Юридически факултет на СУ „Св. Климент Охридски”. Адвокат от 2008г. Работи в областта на търговското, облигационното, банковото право и обществени поръчки, делби, производства по ЗУТ, административно – наказателно производство и процесуално представителство.",
      bioShort: "Работи в областта на търговското, облигационното, банковото право и обществени поръчки, делби, производства по ЗУТ, административно – наказателно производство и процесуално представителство.",
      expertise: ["Търговско право", "Облигационно право", "Банково право", "Обществени поръчки", "Делби", "Производства по ЗУТ", "Административно-наказателно производство", "Процесуално представителство"],
      specialization: "Специализация: Търговско право, Облигационно право, Банково право, Обществени поръчки, Делби, Производства по ЗУТ, Административно-наказателно производство, Процесуално представителство"
    },
  },
  {
    slug: "tsvetomir-stoev",
    imageUrl: "/IMG_2865Cvetomir_Stoev.jpg",
    email: "ts.stoev@pklaw.bg",
    phone: "+359 92 123 459", // Example phone
    en: {
      name: "Tsvetomir Nikolaev Stoev, Esq.",
      position: "Attorney",
      bio: "Graduated from the Faculty of Law of UNWE Sofia. Lawyer since 2009. Works in the field of civil, labor and social security law, administrative and banking law, administrative-penal proceedings, public procurement, property law, family law, procedural representation.",
      expertise: ["Civil Law", "Labor Law", "Social Security Law", "Administrative Law", "Banking Law", "Administrative-Penal Proceedings", "Public Procurement", "Property Law", "Family Law", "Procedural Representation"],
      specialization: "Specialization: Civil Law, Labor Law, Social Security Law, Administrative Law, Banking Law, Administrative-Penal Proceedings, Public Procurement, Property Law, Family Law, Procedural Representation"
    },
    bg: {
      name: "Адв. Цветомир Николаев Стоев",
      position: "Адвокат",
      bio: "Завършил е Юридически факултет на УНСС София. Адвокат от 2009г. Работи в областта на гражданското, трудово и осигурително право, административното и банково право, административно – наказателно производство, обществени поръчки, вещно право, семейно право, процесуално представителство.",
      bioShort: "Работи в областта на гражданското, трудово и осигурително право, административното и банково право, административно – наказателно производство, обществени поръчки, вещно право, семейно право, процесуално представителство.",
      expertise: ["Гражданско право", "Трудово право", "Осигурително право", "Административно право", "Банково право", "Административно-наказателно производство", "Обществени поръчки", "Вещно право", "Семейно право", "Процесуално представителство"],
      specialization: "Специализация: Гражданско право, Трудово право, Осигурително право, Административно право, Банково право, Административно-наказателно производство, Обществени поръчки, Вещно право, Семейно право, Процесуално представителство"
    },
  },
  {
    slug: "petar-peshkovski",
    imageUrl: "/IMG_2912Petar_Peshkovski.jpg",
    email: "p.peshkovski@pklaw.bg",
    phone: "+359 92 123 460", // Example phone
    en: {
      name: "Petar Goshev Peshkovski, Esq.",
      position: "Attorney",
      bio: "Graduated from the Faculty of Law of Sofia University “St. Kliment Ohridski” (2009). Works in the field of commercial and corporate law, administrative law and public procurement, order for payment and enforcement proceedings. In-depth knowledge in banking law, international private law, procedural representation.",
      expertise: ["Commercial Law", "Corporate Law", "Administrative Law", "Public Procurement", "Order for Payment Proceedings", "Enforcement Proceedings", "Banking Law", "International Private Law", "Procedural Representation"],
      specialization: "Specialization: Commercial Law, Corporate Law, Administrative Law, Public Procurement, Order for Payment Proceedings, Enforcement Proceedings, Banking Law, International Private Law, Procedural Representation"
    },
    bg: {
      name: "Адв. Петър Гошев Пешковски",
      position: "Адвокат",
      bio: "Завършил е Юридически факултет на СУ „Св. Климент Охридски” /2009г./ Работи в областта на търговското и корпоративното право, административното право и обществените поръчки, заповедното и изпълнителното производство. Задълбочени познания в банковото право, международно частно право, процесуално представителство.",
      bioShort: "Работи в областта на търговското и корпоративното право, административното право и обществените поръчки, заповедното и изпълнителното производство. Задълбочени познания в банковото право, международно частно право, процесуално представителство.",
      expertise: ["Търговско право", "Корпоративно право", "Административно право", "Обществени поръчки", "Заповедно производство", "Изпълнително производство", "Банково право", "Международно частно право", "Процесуално представителство"],
      specialization: "Специализация: Търговско право, Корпоративно право, Административно право, Обществени поръчки, Заповедно производство, Изпълнително производство, Банково право, Международно частно право, Процесуално представителство"
    },
  },
  {
    slug: "svetla-varganova",
    imageUrl: "/IMG_2820Svetla_Karamelska.jpg",
    email: "s.varganova@pklaw.bg",
    phone: "+359 92 123 461", // Example phone
    en: {
      name: "Svetla Tsvetizarova Karamelska-Varganova, Esq.",
      position: "Attorney",
      bio: "Graduated from the Faculty of Law of Southwestern University “Neofit Rilski” Blagoevgrad – Master in “Law” (2012) and Bachelor in “Public Administration” (2014). Works in the field of commercial and contract law, administrative and administrative-penal law, public procurement, order for payment and enforcement proceedings, intellectual property, property law and procedural representation.",
      expertise: ["Commercial Law", "Contract Law", "Administrative Law", "Administrative-Penal Law", "Public Procurement", "Order for Payment Proceedings", "Enforcement Proceedings", "Intellectual Property", "Property Law", "Procedural Representation"],
      specialization: "Specialization: Commercial Law, Contract Law, Administrative Law, Administrative-Penal Law, Public Procurement, Order for Payment Proceedings, Enforcement Proceedings, Intellectual Property, Property Law, Procedural Representation"
    },
    bg: {
      name: "Адв. Светла Цветизарова Карамелска - Върганова",
      position: "Адвокат",
      bio: "Завършила е Юридически факултет на Югозападен университет „Неофит Рилски” гр. Благоевград – Магистър по специалност „Право” /2012г./ и Бакалавър по специалност „Публична администрация”  /2014г./ Работи в областта на търговското и облигационното право, административно и административно-наказателно право, обществени поръчки, заповедното и изпълнителното производство, интелектуална собственост, вещно право и процесуално представителство.",
      bioShort: "Работи в областта на търговското и облигационното право, административно и административно-наказателно право, обществени поръчки, заповедното и изпълнителното производство, интелектуална собственост, вещно право и процесуално представителство.",
      expertise: ["Търговско право", "Облигационно право", "Административно право", "Административно-наказателно право", "Обществени поръчки", "Заповедно производство", "Изпълнително производство", "Интелектуална собственост", "Вещно право", "Процесуално представителство"],
      specialization: "Специализация: Търговско право, Облигационно право, Административно право, Административно-наказателно право, Обществени поръчки, Заповедно производство, Изпълнително производство, Интелектуална собственост, Вещно право, Процесуално представителство"
    },
  },
  {
    slug: "teodora-davidova",
    imageUrl: "/IMG_1095_Teodora_Davidova.jpeg",
    email: "t.davidova@pklaw.bg",
    phone: "+359 92 123 462", // Example phone
    en: {
      name: "Teodora Mihailova Davidova, Esq.",
      position: "Attorney",
      bio: "Graduated from the Faculty of Law of Southwestern University “Neofit Rilski” Blagoevgrad – Master in “Law” (2016). Provides legal consultations, drafts contracts, agreements, opinions. Works in the field of civil, commercial, contract law, public procurement, property law, administrative law, insolvency, order for payment and enforcement proceedings, procedural representation.",
      expertise: ["Civil Law", "Commercial Law", "Contract Law", "Public Procurement", "Property Law", "Administrative Law", "Insolvency", "Order for Payment Proceedings", "Enforcement Proceedings", "Procedural Representation"],
      specialization: "Specialization: Civil Law, Commercial Law, Contract Law, Public Procurement, Property Law, Administrative Law, Insolvency, Order for Payment Proceedings, Enforcement Proceedings, Procedural Representation"
    },
    bg: {
      name: "Адв. Теодора Михайлова Давидова",
      position: "Адвокат",
      bio: "Завършила е Юридически факултет на Югозападен университет „Неофит Рилски” гр. Благоевград – Магистър по специалност „Право” /2016г./. Извършва правни консултации, изготвя договори, споразумения, становища. Работи в областта на гражданското, търговското, облигационното право, обществените поръчки, вещно право, административно право, несъстоятелност, заповедно и изпълнително производство, процесуално представителство.",
      bioShort: "Извършва правни консултации, изготвя договори, споразумения, становища. Работи в областта на гражданското, търговското, облигационното право, обществените поръчки, вещно право, административно право, несъстоятелност, заповедно и изпълнително производство, процесуално представителство.",
      expertise: ["Гражданско право", "Търговско право", "Облигационно право", "Обществени поръчки", "Вещно право", "Административно право", "Несъстоятелност", "Заповедно производство", "Изпълнително производство", "Процесуално представителство"],
      specialization: "Специализация: Гражданско право, Търговско право, Облигационно право, Обществени поръчки, Вещно право, Административно право, Несъстоятелност, Заповедно производство, Изпълнително производство, Процесуално представителство"
    },
  },
  {
    slug: "ekaterina-ilieva",
    imageUrl: "/IMG_3827111111_Ekaterina_Ilieva.jpg",
    email: "e.ilieva@pklaw.bg",
    phone: "+359 92 123 463", // Example phone
    en: {
      name: "Ekaterina Tsvetanova Ilieva",
      position: "Technical Assistant",
      bio: "Completed semesters at New Bulgarian University, Sofia, in 2015, Bachelor in \"Business Administration\".",
      expertise: ["Business Administration", "Office Management"],
      specialization: "Specialization: Technical Assistant, Business Administration"
    },
    bg: {
      name: "Екатерина Цветанова Илиева",
      position: "Технически сътрудник",
      bio: "Завършила е семестриално Нов български университет, гр. София, през 2015г., бакалавър \"Бизнес администрация\".",
      bioShort: "Завършила е семестриално Нов български университет, гр. София, през 2015г., бакалавър \"Бизнес администрация\".",
      expertise: ["Бизнес администрация", "Офис мениджмънт"],
      specialization: "Специализация: Технически сътрудник, Бизнес администрация"
    },
  },
];
