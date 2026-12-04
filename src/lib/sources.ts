export type Category =
  | "AI Act"
  | "Privacy & GDPR"
  | "AI Governance";

export type NewsSource = {
  id: string;
  name: string;
  url: string;
  category: Category;
};

export const sources: NewsSource[] = [
  {
    id: "edpb",
    name: "European Data Protection Board",
    url: "https://www.edpb.europa.eu/rss.xml_en",
    category: "Privacy & GDPR",
  },
  {
    id: "edps",
    name: "European Data Protection Supervisor",
    url: "https://www.edps.europa.eu/feed/news_en",
    category: "Privacy & GDPR",
  },
  {
    id: "ap",
    name: "Autoriteit Persoonsgegevens",
    url: "https://www.autoriteitpersoonsgegevens.nl/feed/article/rss.xml",
    category: "Privacy & GDPR",
  },
  {
    id: "ec-digital",
    name: "European Commission - Digital Strategy",
    url: "https://digital-strategy.ec.europa.eu/en/rss.xml",
    category: "AI Governance",
  },
];