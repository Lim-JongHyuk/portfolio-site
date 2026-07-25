export const PROJECT_CATEGORIES = ["Graphic", "Website", "Interaction"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_INDUSTRIES = ["헬스케어", "F&B", "테크", "제조"] as const;
export type ProjectIndustry = (typeof PROJECT_INDUSTRIES)[number];
