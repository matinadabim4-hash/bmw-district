import type { Vehicle } from "./types";

export const demoVehicles: Vehicle[] = [
  {
    id: "demo-m4-f82", slug: "m4-f82", brand: "BMW", model: "M4", generation: "F82",
    year_start: 2014, year_end: 2020, hero_image: null, model_3d_url: null,
    summary_fa: "کوپه اسپرت بخش M با موتور شش سیلندر خطی S55 و دو توربوشارژر؛ ترکیبی از عملکرد جدی و هندلینگ دیفرانسیل عقب.",
    summary_en: "An M Division sports coupe powered by the twin-turbo S55 inline-six, combining serious performance with rear-wheel-drive dynamics.",
    specs: { engine: "3.0L Twin-Turbo Inline-6 (S55)", power: "431 hp", torque: "550 Nm", transmission: "6MT / 7-speed M DCT", drivetrain: "RWD", "0_100": "4.1 s (DCT, claimed)", production: "2014–2020" }
  },
  {
    id: "demo-m3-f80", slug: "m3-f80", brand: "BMW", model: "M3", generation: "F80",
    year_start: 2014, year_end: 2018, hero_image: null, model_3d_url: null,
    summary_fa: "سدان اسپرت نسل F80 با پیشرانه S55؛ چهاردر و کاربردی‌تر با DNA بخش M.",
    summary_en: "The F80-generation performance sedan, powered by the S55 and pairing four-door practicality with M DNA.",
    specs: { engine: "3.0L Twin-Turbo Inline-6 (S55)", power: "431 hp", torque: "550 Nm", drivetrain: "RWD", production: "2014–2018" }
  }
];
