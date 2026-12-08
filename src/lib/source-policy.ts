export type ReusePolicy = {
  sourceId: string;
  allowDescription: boolean;
  allowFullText: boolean;
  requireAttribution: boolean;
  policyReviewed: boolean;
};

export const reusePolicies: ReusePolicy[] = [
  {
    sourceId: "edpb",
    allowDescription: true,
    allowFullText: false,
    requireAttribution: true,
    policyReviewed: true,
  },
  {
    sourceId: "edps",
    allowDescription: false,
    allowFullText: false,
    requireAttribution: true,
    policyReviewed: false,
  },
  {
    sourceId: "ap",
    allowDescription: false,
    allowFullText: false,
    requireAttribution: true,
    policyReviewed: false,
  },
  {
    sourceId: "ec-digital",
    allowDescription: true,
    allowFullText: false,
    requireAttribution: true,
    policyReviewed: true,
  },
];