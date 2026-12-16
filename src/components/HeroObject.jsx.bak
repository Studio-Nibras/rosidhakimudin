import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Float,
  MeshTransmissionMaterial,
  Text3D,
} from "@react-three/drei";
import { MathUtils } from "three";
import { TTFLoader } from "three/examples/jsm/loaders/TTFLoader.js";
import { gsap } from "../animations/gsap";

function Sculpture() {
  const sculpture = useRef();
  const reveal = useRef();
  const { pointer, size } = useThree();
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const responsiveScale =
    size.width < 560 ? 0.72 : size.width < 900 ? 0.82 : 0.96;
  const font = useLoader(TTFLoader, "/fonts/Z003-MediumItalic.otf");

  useEffect(() => {
    if (reducedMotion) return;
    const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
    reveal.current.scale.set(0.72, 0.72, 0.72);
    reveal.current.position.y = 1.1;
    reveal.current.rotation.z = -0.12;
    timeline
      .to(reveal.current.scale, { x: 1, y: 1, z: 1, duration: 1.45 })
      .to(reveal.current.position, { y: 0, duration: 1.45 }, "<")
      .to(reveal.current.rotation, { z: 0, duration: 1.45 }, "<");
    return () => timeline.kill();
  }, [reducedMotion]);

  useFrame(({ clock }, delta) => {
    if (!sculpture.current || reducedMotion) return;
    sculpture.current.rotation.x = MathUtils.damp(
      sculpture.current.rotation.x,
      pointer.y * 0.07,
      4,
      delta,
    );
    sculpture.current.rotation.y = MathUtils.damp(
      sculpture.current.rotation.y,
      pointer.x * 0.12,
      4,
      delta,
    );
    sculpture.current.position.y = MathUtils.damp(
      sculpture.current.position.y,
      Math.sin(clock.elapsedTime * 0.48) * 0.065,
      3,
      delta,
    );
  });

  return (
    <Float speed={0.62} rotationIntensity={0.055} floatIntensity={0.14}>
      <Center>
        <group
          ref={sculpture}
          rotation={[0.04, -0.18, -0.02]}
          position={[0, -0.08, 0]}
        >
          <group ref={reveal} scale={responsiveScale}>
            <Text3D
              font={font}
              size={1.68}
              height={0.72}
              curveSegments={24}
              bevelEnabled
              bevelThickness={0.12}
              bevelSize={0.09}
              bevelSegments={12}
              letterSpacing={-0.09}
            >
              hello
              <MeshTransmissionMaterial
                color="#426BFF"
                transmission={0.94}
                thickness={1.15}
                roughness={0.11}
                ior={1.46}
                chromaticAberration={0.018}
                anisotropicBlur={0.12}
                distortion={0.08}
                distortionScale={0.18}
                temporalDistortion={0.035}
                samples={6}
                resolution={256}
                backside
                backsideThickness={0.8}
              />
            </Text3D>
          </group>
        </group>
      </Center>
    </Float>
  );
}

export default function HeroObject() {
  return (
    <div className="orb-stage" aria-label="Animated 3D hello sculpture">
      <div className="orb-halo" />
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        fallback={<div className="orb-fallback">Hello</div>}
      >
        <ambientLight intensity={0.58} />
        <directionalLight
          position={[3, 4, 5]}
          intensity={3.6}
          color="#eef5ff"
        />
        <spotLight
          position={[-4, 3, 4]}
          angle={0.5}
          penumbra={1}
          intensity={4.6}
          color="#a9baff"
        />
        <pointLight position={[2, -2, 3]} intensity={1.8} color="#55d9ff" />
        <Suspense fallback={null}>
          <Sculpture />
        </Suspense>
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.28}
          scale={8}
          blur={3.2}
          far={4}
          color="#07154c"
        />
      </Canvas>
      <span className="orb-cross cross-one">+</span>
      <span className="orb-cross cross-two">+</span>
      <span className="orb-label mono">FIG. 001 — HELLO, WORLD</span>
    </div>
  );
}
