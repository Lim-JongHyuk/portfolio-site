export const PROJECT_CATEGORIES = ["Graphic", "Website", "Interaction"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
