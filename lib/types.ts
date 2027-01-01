export type Vehicle = {
  slug: string;
  name: string;
  brand: string;
  model: string;
  generation: string;
  year_start: number;
  year_end?: number | null;
  hero_image?: string | null;
  summary_en?: string;
  horsepower?: number;
  torque?: number;
};
