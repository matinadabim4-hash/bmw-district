import Link from "next/link";
import type { Vehicle } from "@/lib/types";
export function VehicleCard({vehicle}:{vehicle:Vehicle}) {
  return <Link href={`/garage/${vehicle.slug}`} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#10151d] transition hover:-translate-y-1 hover:border-blue-400/50">
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_65%,#17375a,transparent_60%),linear-gradient(135deg,#151d28,#090c12)]">
      {vehicle.hero_image ? <img src={vehicle.hero_image} alt={`${vehicle.brand} ${vehicle.model}`} className="h-full w-full object-cover"/> :
        <div className="text-center"><div className="text-5xl font-black italic text-white/15">{vehicle.model}</div><div className="mt-2 text-xs tracking-[.4em] text-blue-300">{vehicle.generation}</div></div>}
      <span className="absolute left-4 top-4 rounded-full border border-blue-300/30 bg-blue-400/10 px-3 py-1 text-[10px] font-bold tracking-widest text-blue-200">BMW M</span>
    </div>
    <div className="p-5"><div className="text-xs text-slate-500">{vehicle.year_start}–{vehicle.year_end ?? "Present"} · {vehicle.generation}</div><h3 className="mt-2 text-xl font-bold">{vehicle.brand} {vehicle.model}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">{vehicle.summary_en}</p><div className="mt-5 text-sm font-bold text-blue-400">Explore vehicle ↗</div></div>
  </Link>;
}
