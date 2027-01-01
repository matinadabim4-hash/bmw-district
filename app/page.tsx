"use client";

import { useEffect, useMemo, useState } from "react";
import Bmw3DViewer from "../components/Bmw3DViewer";

type Car = {
  id: "m3-f80" | "m4-f82" | "m5-f90"; name: string; generation: string; years: string; body: string;
  power: string; torque: string; engine: string; drive: string; gearbox: string;
  image: string; imageCredit: string; imageSource: string; badge: string;
  en: string; fa: string;
};

const cars: Car[] = [
  {
    id: "m3-f80", name: "BMW M3", generation: "F80", years: "2014–2018",
    body: "4-door sedan", power: "431 hp", torque: "550 Nm",
    engine: "3.0L S55 Twin-Turbo I6", drive: "Rear-wheel drive",
    gearbox: "6-speed manual / 7-speed M DCT",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/The_frontview_of_BMW_M3_%28F80%29.jpg/1280px-The_frontview_of_BMW_M3_%28F80%29.jpg",
    imageCredit: "Tokumeigakarinoaoshima · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:The_frontview_of_BMW_M3_(F80).jpg",
    badge: "THE SPORT SEDAN",
    en: "The F80 M3 brings the S55 twin-turbo straight-six into a four-door performance sedan: track focus with everyday practicality.",
    fa: "نسل F80 از M3، پیشرانهٔ شش‌سیلندر خطی S55 توئین‌توربو را در قالب یک سدان چهاردر اسپرت ارائه می‌کند؛ ترکیبی از توانایی پیست و استفادهٔ روزمره."
  },
  {
    id: "m4-f82", name: "BMW M4", generation: "F82", years: "2014–2020",
    body: "2-door coupe", power: "431 hp", torque: "550 Nm",
    engine: "3.0L S55 Twin-Turbo I6", drive: "Rear-wheel drive",
    gearbox: "6-speed manual / 7-speed M DCT",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2015_BMW_M4_%28F82%29_coupe_%2824220553394%29.jpg/1280px-2015_BMW_M4_%28F82%29_coupe_%2824220553394%29.jpg",
    imageCredit: "Jeremy (jeremyg3030) · CC BY 2.0", imageSource: "https://commons.wikimedia.org/wiki/File:2015_BMW_M4_(F82)_coupe_(24220553394).jpg",
    badge: "THE M COUPE",
    en: "The F82 M4 is the two-door counterpart to the F80 M3, sharing its S55 powertrain but wearing a distinct coupe body.",
    fa: "نسل F82 از M4 همزاد کوپهٔ M3 F80 است؛ قوای محرکهٔ مشترک دارند اما بدنهٔ دودر و تناسبات متفاوتی ارائه می‌دهد."
  },
  {
    id: "m5-f90", name: "BMW M5", generation: "F90", years: "2017–2023",
    body: "4-door sports sedan", power: "600 hp", torque: "750 Nm",
    engine: "4.4L S63 Twin-Turbo V8", drive: "M xDrive AWD",
    gearbox: "8-speed M Steptronic",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/BMW_M5_%28F90%29_IMG_4432.jpg/1280px-BMW_M5_%28F90%29_IMG_4432.jpg",
    imageCredit: "Alexander Migl · CC BY-SA 4.0", imageSource: "https://commons.wikimedia.org/wiki/File:BMW_M5_(F90)_IMG_4432.jpg",
    badge: "THE SUPER SEDAN",
    en: "The F90 M5 combines a twin-turbo V8 with M xDrive, delivering high-speed grand touring with all-weather traction.",
    fa: "نسل F90 از M5 با موتور V8 توئین‌توربو و سامانهٔ M xDrive، عملکرد یک سوپرسدان سریع را با چسبندگی چهارچرخ ترکیب می‌کند."
  }
];

export default function Home() {
  const [language, setLanguage] = useState<"EN" | "FA">("EN");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bmw-district-favorites");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every(item => typeof item === "string")) setFavorites(parsed);
      }
    } catch {
      // Ignore unavailable storage or malformed saved data.
    }
    setFavoritesReady(true);
  }, []);
  useEffect(() => {
    if (!favoritesReady) return;
    try {
      window.localStorage.setItem("bmw-district-favorites", JSON.stringify(favorites));
    } catch {
      // Favorites remain usable for the current session when storage is blocked.
    }
  }, [favorites, favoritesReady]);
  const [compare, setCompare] = useState<string[]>([]);
  const [details, setDetails] = useState<Car | null>(null);
  const [selectedCarId, setSelectedCarId] = useState("m4-f82");
  const selectedCar = cars.find(car => car.id === selectedCarId) ?? cars[1];
  const [showCompare, setShowCompare] = useState(false);
  const fa = language === "FA";
  const copy = {
    navHome: fa ? "خانه" : "Home", navCars: fa ? "خودروها" : "Models",
    navAbout: fa ? "درباره" : "About", explore: fa ? "مشاهده مدل‌ها" : "EXPLORE THE LINEUP",
    heroEyebrow: fa ? "مرجع علاقه‌مندان BMW" : "THE BMW ENTHUSIAST DESTINATION",
    heroLine1: fa ? "فراتر از یک" : "MORE THAN",
    heroLine2: fa ? "خودرو؛ یک میراث." : "A MACHINE.",
    heroLine3: fa ? "میراث مهندسی." : "A LEGACY.",
    heroText: fa ? "نسل‌ها، مهندسی، مشخصات فنی و داستان خودروهای BMW را دقیق‌تر بشناس." : "Explore BMW generations, engineering, technical specifications and the stories behind the machines.",
    introTitle: fa ? "برای عشق به رانندگی ساخته شده." : "BUILT AROUND THE LOVE OF DRIVING.",
    introText: fa ? "BMW District یک پایگاه مستقل برای شناخت نسل‌ها، تفاوت مدل‌ها و جزئیات فنی خودروهای BMW است." : "BMW District is an independent enthusiast guide to BMW generations, model differences and technical details.",
    lineup: fa ? "مدل‌ها را کشف کن" : "EXPLORE THE LINEUP",
    search: fa ? "جست‌وجوی مدل یا کد اتاق..." : "Search model or chassis code…",
    all: fa ? "همه مدل‌ها" : "All models",
    sedan: fa ? "سدان" : "Sedans",
    coupe: fa ? "کوپه" : "Coupes",
    noResults: fa ? "مدلی با این جست‌وجو پیدا نشد." : "No models match your search.",
    power: fa ? "قدرت" : "POWER", engine: fa ? "موتور" : "ENGINE",
    years: fa ? "سال تولید" : "PRODUCTION", details: fa ? "مشخصات کامل" : "FULL SPECS",
    favorite: fa ? "ذخیره" : "SAVE", compare: fa ? "مقایسه" : "COMPARE",
    compareNow: fa ? "مقایسه مدل‌های انتخاب‌شده" : "COMPARE SELECTED MODELS",
    compareHint: fa ? "برای مقایسه، دو مدل را انتخاب کن." : "Select two or three models to compare.",
    about3d: fa ? "پارکینگ سه‌بعدی BMW" : "BMW INTERACTIVE 3D GARAGE",
    about3dText: fa ? "خودرو را انتخاب کن؛ مدل سه‌بعدی، تصویر و مشخصات هم‌زمان هماهنگ می‌شوند." : "Choose a car. Its 3D model, photo and specifications stay in sync.",
    footer: fa ? "یک پروژهٔ مستقل علاقه‌مندان BMW؛ بدون وابستگی به BMW AG." : "An independent BMW enthusiast project. Not affiliated with BMW AG."
  };
  const visibleCars = useMemo(() => cars.filter(car => {
    const matchesQuery = (car.name + " " + car.generation + " " + car.body).toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "all" || (filter === "sedan" ? car.body.includes("sedan") : car.body.includes("coupe"));
    return matchesQuery && matchesFilter;
  }), [query, filter]);
  const toggleList = (id: string, list: string[], setter: (next: string[]) => void, limit?: number) => {
    if (list.includes(id)) setter(list.filter(item => item !== id));
    else if (!limit || list.length < limit) setter([...list, id]);
  };
  const selectedCars = cars.filter(car => compare.includes(car.id));

  return (
    <main dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"}>
      <header className="navbar">
        <a href="#home" className="logo">BMW<span> DISTRICT</span><small>THE ULTIMATE BMW COMMUNITY</small></a>
        <nav>
          <a href="#home">{copy.navHome}</a><a href="#cars">{copy.navCars}</a><a href="#about">{copy.navAbout}</a>
        </nav>
        <button className="language" onClick={() => setLanguage(fa ? "EN" : "FA")}>{language} ↔</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow"><span /> {copy.heroEyebrow}</div>
          <h1>{copy.heroLine1}<br /><span>{copy.heroLine2}</span><br />{copy.heroLine3}</h1>
          <p>{copy.heroText}</p>
          <a href="#cars" className="primary-btn">{copy.explore} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-bottom"><span>EST. FOR BMW LOVERS</span><span>PRECISION · PERFORMANCE · PASSION</span></div>
      </section>

      <section className="intro" id="about">
        <div><span className="section-label">BMW DISTRICT</span><h2>{copy.introTitle}</h2></div>
        <p>{copy.introText}</p>
      </section>

      <section className="showcase-3d" id="3d-showcase">
        <div className="section-heading"><div><span className="section-label">{copy.about3d}</span><h2>{fa ? "از هر زاویه بررسی کن." : "MEET THE MACHINE."}</h2></div><span className="car-count">360° / 3D</span></div>
        <div className="garage-3d-picker" role="group" aria-label={fa ? "انتخاب خودرو برای نمایش سه‌بعدی" : "Choose a car for the 3D viewer"}>
          {cars.map(car => <button key={car.id} className={selectedCarId === car.id ? "garage-car-choice active" : "garage-car-choice"} onClick={() => { setSelectedCarId(car.id); setDetails(null); }} aria-pressed={selectedCarId === car.id}>
            <img src={car.image} alt="" /><span>{car.name} <b>{car.generation}</b></span>
          </button>)}
        </div>
        <div className="selected-car-layout">
          <div className="selected-car-viewer"><Bmw3DViewer carId={selectedCar.id} /></div>
          <article className="selected-car-description">
            <img src={selectedCar.image} alt={selectedCar.name + " " + selectedCar.generation} />
            <span className="section-label">{selectedCar.generation} · {selectedCar.years}</span>
            <h3>{selectedCar.name} {selectedCar.generation}</h3>
            <p>{fa ? selectedCar.fa : selectedCar.en}</p>
            <div className="car-specs">
              <div><small>{copy.power}</small><strong>{selectedCar.power}</strong></div>
              <div><small>{fa ? "گشتاور" : "TORQUE"}</small><strong>{selectedCar.torque}</strong></div>
              <div><small>{copy.engine}</small><strong>{selectedCar.engine}</strong></div>
              <div><small>{fa ? "انتقال قدرت" : "DRIVETRAIN"}</small><strong>{selectedCar.drive}</strong></div>
              <div><small>{fa ? "گیربکس" : "TRANSMISSION"}</small><strong>{selectedCar.gearbox}</strong></div>
              <div><small>{fa ? "نوع بدنه" : "BODY STYLE"}</small><strong>{selectedCar.body}</strong></div>
            </div>
            <a className="image-credit" href={selectedCar.imageSource} target="_blank" rel="noreferrer">Photo: {selectedCar.imageCredit}</a>
          </article>
        </div>
        <p className="model-credit">{copy.about3dText} · <a href="https://sketchfab.com/3d-models/bmw-m3-f80-7be23191bef447f68133afbf63f1e669" target="_blank" rel="noreferrer">M3 F80 3D source</a> · <a href="https://sketchfab.com/3d-models/bmw-m4-f82-5d392c37794441d19c65fb1a5acbb19e" target="_blank" rel="noreferrer">M4 F82 3D source</a> · <a href="https://sketchfab.com/3d-models/2018-bmw-m5-f90-5478e978bd634337adc8e3dc413fbfa3" target="_blank" rel="noreferrer">M5 F90 3D source</a>. Models credited to their respective Sketchfab creators under CC Attribution.</p>
      </section>

      <section className="cars-section" id="cars">
        <div className="section-heading">
          <div><span className="section-label">{copy.lineup}</span><h2>{fa ? "مدل مناسب خودت را پیدا کن." : "ICONIC M MACHINES."}</h2></div>
          <span className="car-count">0{visibleCars.length} / 03</span>
        </div>
        <div className="garage-tools">
          <input aria-label={copy.search} value={query} onChange={event => setQuery(event.target.value)} placeholder={copy.search} />
          <div className="filter-group">
            <button className={filter === "all" ? "filter active" : "filter"} onClick={() => setFilter("all")}>{copy.all}</button>
            <button className={filter === "sedan" ? "filter active" : "filter"} onClick={() => setFilter("sedan")}>{copy.sedan}</button>
            <button className={filter === "coupe" ? "filter active" : "filter"} onClick={() => setFilter("coupe")}>{copy.coupe}</button>
          </div>
        </div>
        {visibleCars.length === 0 ? <p className="empty-state">{copy.noResults}</p> : <div className="car-grid">
          {visibleCars.map((car, index) => (
            <article className="car-card" key={car.id}>
              <div className="car-image">
                <img src={car.image} alt={car.name + " " + car.generation} loading="lazy" />
                <span className="car-tag">{car.badge}</span>
                <span className="generation-tag">{car.generation}</span>
              </div>
              <div className="car-info">
                <span className="car-number">0{index + 1} / BMW M</span>
                <h3>{car.name} <span>{car.generation}</span></h3>
                <p>{fa ? car.fa : car.en}</p>
                <div className="car-specs">
                  <div><small>{copy.power}</small><strong>{car.power}</strong></div>
                  <div><small>{copy.engine}</small><strong>{car.engine}</strong></div>
                  <div><small>{copy.years}</small><strong>{car.years}</strong></div>
                </div>
                <div className="card-actions">
                  <button className="details-link" onClick={() => { setSelectedCarId(car.id); setDetails(car); }}>{copy.details} ↗</button><button className="details-link" onClick={() => { setSelectedCarId(car.id); document.getElementById("3d-showcase")?.scrollIntoView({ behavior: "smooth" }); }}>{fa ? "نمایش سه‌بعدی" : "VIEW IN 3D"} ↗</button>
                  <button className={favorites.includes(car.id) ? "icon-action active" : "icon-action"} onClick={() => toggleList(car.id, favorites, setFavorites)} aria-pressed={favorites.includes(car.id)}>{favorites.includes(car.id) ? "♥" : "♡"} {copy.favorite}</button>
                  <button className={compare.includes(car.id) ? "icon-action active" : "icon-action"} onClick={() => toggleList(car.id, compare, setCompare, 3)} aria-pressed={compare.includes(car.id)}>⇄ {copy.compare}</button>
                </div>
                <a className="image-credit" href={car.imageSource} target="_blank" rel="noreferrer">Photo: {car.imageCredit}</a>
              </div>
            </article>
          ))}
        </div>}
        {compare.length > 0 && <div className="compare-dock">
          <span>{compare.length} / 3 {fa ? "مدل انتخاب شده" : "models selected"}</span>
          <button className="primary-btn" disabled={compare.length < 2} onClick={() => setShowCompare(!showCompare)}>{copy.compareNow}</button>
          <button className="clear-btn" onClick={() => {setCompare([]);setShowCompare(false);}}>{fa ? "پاک کردن" : "CLEAR"}</button>
          {compare.length === 1 && <small>{copy.compareHint}</small>}
        </div>}
        {showCompare && selectedCars.length >= 2 && <div className="comparison">
          <h3>{fa ? "مقایسه فنی" : "SPECIFICATION COMPARISON"}</h3>
          <div className="comparison-scroll"><table><thead><tr><th>{fa ? "مشخصات" : "SPEC"}</th>{selectedCars.map(car => <th key={car.id}>{car.name} {car.generation}</th>)}</tr></thead><tbody>
            {([[fa ? "قدرت" : "Power","power"],[fa ? "گشتاور" : "Torque","torque"],[fa ? "موتور" : "Engine","engine"],[fa ? "سیستم انتقال قدرت" : "Drivetrain","drive"],[fa ? "گیربکس" : "Transmission","gearbox"],[fa ? "بدنه" : "Body","body"],[fa ? "سال تولید" : "Production","years"]] as const).map(([label,key]) => <tr key={key}><th>{label}</th>{selectedCars.map(car => <td key={car.id}>{car[key]}</td>)}</tr>)}
          </tbody></table></div>
        </div>}
      </section>

      <footer className="footer"><div className="logo">BMW<span> DISTRICT</span></div><p>{copy.footer}</p><small>© 2027 BMW DISTRICT · INDEPENDENT ENTHUSIAST PLATFORM</small></footer>

      {details && <div className="modal-backdrop" role="presentation" onClick={() => setDetails(null)}>
        <section className="details-modal" role="dialog" aria-modal="true" aria-label={details.name + " " + details.generation} onClick={event => event.stopPropagation()}>
          <button className="modal-close" onClick={() => setDetails(null)} aria-label="Close">×</button>
          <img src={details.image} alt={details.name + " " + details.generation} />
          <Bmw3DViewer carId={details.id} />
          <span className="section-label">{details.generation} · {details.years}</span>
          <h2>{details.name} {details.generation}</h2>
          <p>{fa ? details.fa : details.en}</p>
          <div className="modal-specs"><div><small>{copy.power}</small><strong>{details.power}</strong></div><div><small>{fa ? "گشتاور" : "TORQUE"}</small><strong>{details.torque}</strong></div><div><small>{copy.engine}</small><strong>{details.engine}</strong></div><div><small>{fa ? "انتقال قدرت" : "DRIVETRAIN"}</small><strong>{details.drive}</strong></div><div><small>{fa ? "گیربکس" : "TRANSMISSION"}</small><strong>{details.gearbox}</strong></div><div><small>{fa ? "بدنه" : "BODY"}</small><strong>{details.body}</strong></div></div>
          <a className="image-credit" href={details.imageSource} target="_blank" rel="noreferrer">Photo license and source ↗</a>
        </section>
      </div>}
    </main>
  );
}
