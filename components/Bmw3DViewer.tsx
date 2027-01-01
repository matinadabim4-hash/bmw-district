"use client";

type CarId = "m3-f80" | "m4-f82" | "m5-f90";

const MODELS: Record<CarId, { uid: string; title: string }> = {
  "m3-f80": { uid: "7be23191bef447f68133afbf63f1e669", title: "BMW M3 F80" },
  "m4-f82": { uid: "5d392c37794441d19c65fb1a5acbb19e", title: "BMW M4 F82" },
  "m5-f90": { uid: "5478e978bd634337adc8e3dc413fbfa3", title: "BMW M5 F90" },
};

export default function Bmw3DViewer({ carId }: { carId: CarId }) {
  const model = MODELS[carId];
  const src = "https://sketchfab.com/models/" + model.uid + "/embed?autostart=1&preload=1&ui_theme=dark";
  return (
    <div className="bmw-3d-canvas" key={carId}>
      <iframe title={model.title + " interactive 3D model"} src={src}
        allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" />
      <div className="viewer-hint">DRAG TO ROTATE · SCROLL TO ZOOM · INTERACTIVE 3D</div>
    </div>
  );
}
