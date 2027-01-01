"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";

const MODEL_URL =
  "https://raw.githubusercontent.com/coopercodes/bmwGLB/main/bmw_m4_competition_m_package.glb";

function CarModel() {
  const { scene } = useGLTF(MODEL_URL);
  return (
    <Bounds fit clip observe margin={1.35}>
      <Center>
        <primitive object={scene} />
      </Center>
    </Bounds>
  );
}

function LoadingState() {
  return <div className="viewer-loading">LOADING 3D MODEL…</div>;
}

export default function Bmw3DViewer() {
  return (
    <div className="bmw-3d-canvas">
      <Canvas camera={{ position: [4, 2.4, 5], fov: 38 }} dpr={[1, 1.6]}>
        <color attach="background" args={["#090d14"]} />
        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} />
        <Suspense fallback={null}>
          <CarModel />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          makeDefault
          autoRotate
          autoRotateSpeed={0.7}
          enablePan={false}
          minDistance={2.5}
          maxDistance={9}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
      <div className="viewer-hint">DRAG TO ROTATE · SCROLL TO ZOOM</div>
      <noscript><LoadingState /></noscript>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
