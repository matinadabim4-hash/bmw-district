export type Vehicle = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  generation: string;
  year_start: number | null;
  year_end: number | null;
  hero_image: string | null;
  model_3d_url: string | null;
  summary_fa: string | null;
  summary_en: string | null;
  specs: Record<string, string | number | null>;
  created_at?: string;
};
