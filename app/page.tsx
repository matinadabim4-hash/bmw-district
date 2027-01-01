
"use client";

import { useState } from "react";
import Bmw3DViewer from "../components/Bmw3DViewer";

const cars = [
  {
    name: "BMW M4 F82",
    subtitle: "The Pure M Experience",
    year: "2014 — 2020",
    power: "431 HP",
    engine: "3.0L S55",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000",
    tag: "M LEGEND",
  },
  {
    name: "BMW M3 F80",
    subtitle: "Born for the Track",
    year: "2014 — 2018",
    power: "431 HP",
    engine: "3.0L S55",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000",
    tag: "M POWER",
  },
  {
    name: "BMW M5 F90",
    subtitle: "Business Meets Performance",
    year: "2017 — 2023",
    power: "600 HP",
    engine: "4.4L V8",
    image:
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=1000",
    tag: "SUPER SEDAN",
  },
];

export default function Home() {
  const [language, setLanguage] = useState<"EN" | "FA">("EN");
  const fa = language === "FA";

  return (
    <main dir="ltr" lang={fa ? "fa" : "en"}>
      <header className="navbar">
        <a href="#" className="logo">
          BMW<span> DISTRICT</span>
          <small>THE ULTIMATE BMW COMMUNITY</small>
        </a>

        <nav dir={fa ? "rtl" : "ltr"}>
          <a href="#home">{fa ? "خانه" : "Home"}</a>
          <a href="#cars">{fa ? "خودروها" : "Cars"}</a>
          <a href="#about">{fa ? "درباره ما" : "About"}</a>
        </nav>

        <button
          className="language"
          onClick={() => setLanguage(fa ? "EN" : "FA")}
        >
          {language} ↔
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span /> BMW ENTHUSIASTS DESTINATION
          </div>

          <h1>
            MORE THAN
            <br />
            <span>A MACHINE.</span>
            <br />
            A LEGACY.
          </h1>

          <p dir={fa ? "rtl" : "ltr"}>
            {fa
              ? "دنیای بی‌ام‌و؛ از مهندسی و تاریخچه تا بررسی تخصصی و مشخصات فنی."
              : "Explore the engineering, history and performance behind every BMW."}
          </p>

          <a href="#cars" className="primary-btn">
            {fa ? "کشف دنیای BMW" : "EXPLORE BMW"} →
          </a>
        </div>

        <div className="hero-bottom">
          <span>EST. FOR BMW LOVERS</span>
          <span>PRECISION · PERFORMANCE · PASSION</span>
        </div>
      </section>

      <section className="showcase-3d" id="3d-showcase">
        <div className="section-heading">
          <div>
            <span className="section-label">{fa ? "تجربه سه‌بعدی" : "INTERACTIVE EXPERIENCE"}</span>
            <h2>{fa ? "BMW را از هر زاویه ببین." : "MEET THE MACHINE."}</h2>
          </div>
          <span className="car-count">360° / 3D</span>
        </div>
        <Bmw3DViewer />
        <p className="model-credit">3D model: “BMW M4 Competition M Package” by SRT Performance · CC BY 4.0 · <a href="https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b" target="_blank" rel="noreferrer">View source</a></p>
      </section>

      <section className="intro" id="about">
        <div>
          <span className="section-label">WELCOME TO BMW DISTRICT</span>
          <h2>
            THE HOME OF
            <br />
            <span>BMW PASSION.</span>
          </h2>
        </div>
        <p>
          A destination built for people who don't just drive BMW.
          They understand it. Discover generations, engines, technology,
          performance and the stories behind the machines.
        </p>
      </section>

      <section className="cars-section" id="cars">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE THE LINEUP</span>
            <h2>ICONIC MACHINES.</h2>
          </div>
          <span className="car-count">01 — 03</span>
        </div>

        <div className="car-grid">
          {cars.map((car, index) => (
            <article className="car-card" key={car.name}>
              <div className="car-image">
                <img src={car.image} alt={car.name} />
                <span className="car-tag">{car.tag}</span>
              </div>

              <div className="car-info">
                <span className="car-number">0{index + 1}</span>
                <h3>{car.name}</h3>
                <p>{car.subtitle}</p>

                <div className="car-specs">
                  <div>
                    <small>POWER</small>
                    <strong>{car.power}</strong>
                  </div>
                  <div>
                    <small>ENGINE</small>
                    <strong>{car.engine}</strong>
                  </div>
                  <div>
                    <small>PRODUCTION</small>
                    <strong>{car.year}</strong>
                  </div>
                </div>

                <a href="#about" className="details-link">
                  DISCOVER MODEL ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="logo">
          BMW<span> DISTRICT</span>
        </div>
        <p>BUILT FOR THE LOVE OF BMW.</p>
        <small>© 2027 BMW DISTRICT — INDEPENDENT ENTHUSIAST PLATFORM</small>
      </footer>
    </main>
  );
}

