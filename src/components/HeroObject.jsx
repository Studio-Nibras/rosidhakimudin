import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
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
    size.width < 560 ? 0.66 : size.width < 900 ? 0.82 : 0.94;

  // Load Pacifico script font.
  const fontData = useLoader(TTFLoader, "/fonts/Pacifico-Regular.ttf");

  // Smooth entrance animation.
  useEffect(() => {
    if (reducedMotion || !reveal.current) return;

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    reveal.current.scale.set(
      responsiveScale * 0.82,
      responsiveScale * 0.82,
      responsiveScale * 0.82,
    );

    reveal.current.position.y = 0.35;
    reveal.current.rotation.z = -0.06;

    timeline
      .to(reveal.current.scale, {
        x: responsiveScale,
        y: responsiveScale,
        z: responsiveScale,
        duration: 1.5,
      })
      .to(
        reveal.current.position,
        {
          y: 0,
          duration: 1.5,
        },
        "<",
      )
      .to(
        reveal.current.rotation,
        {
          z: -0.025,
          duration: 1.5,
        },
        "<",
      );

    return () => timeline.kill();
  }, [reducedMotion, responsiveScale]);

  // Subtle mouse interaction and floating movement.
  useFrame(({ clock }, delta) => {
    if (!sculpture.current || reducedMotion) return;

    sculpture.current.rotation.x = MathUtils.damp(
      sculpture.current.rotation.x,
      pointer.y * 0.045,
      3,
      delta,
    );

    sculpture.current.rotation.y = MathUtils.damp(
      sculpture.current.rotation.y,
      -0.12 + pointer.x * 0.085,
      3,
      delta,
    );

    sculpture.current.position.y = MathUtils.damp(
      sculpture.current.position.y,
      Math.sin(clock.elapsedTime * 0.5) * 0.055,
      2.5,
      delta,
    );
  });

  return (
    <Float speed={0.55} rotationIntensity={0.025} floatIntensity={0.08}>
      <Center>
        <group
          ref={sculpture}
          position={[0, 0, -0.1]}
          rotation={[0.015, -0.12, -0.025]}
        >
          <group ref={reveal} scale={responsiveScale}>
            <Text3D
              font={fontData}
              size={1.55}
              height={0.34}
              curveSegments={32}
              bevelEnabled
              bevelThickness={0.075}
              bevelSize={0.045}
              bevelSegments={10}
              letterSpacing={-0.035}
              smooth={0.01}
            >
              hello
              <MeshTransmissionMaterial
                color="#315BFF"
                transmission={0.96}
                thickness={1.35}
                roughness={0.075}
                ior={1.42}
                chromaticAberration={0.045}
                anisotropicBlur={0.12}
                distortion={0.12}
                distortionScale={0.2}
                temporalDistortion={0.08}
                attenuationColor="#315BFF"
                attenuationDistance={1.4}
                samples={8}
                resolution={512}
                backside
                backsideThickness={0.55}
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
    <div className="orb-stage" aria-label="Animated glossy 3D Hello typography">
      <div className="orb-halo" />

      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        fallback={<div className="orb-fallback">Hello</div>}
      >
        <ambientLight intensity={0.65} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={3.5}
          color="#ffffff"
        />

        <spotLight
          position={[-4, 3, 4]}
          angle={0.5}
          penumbra={1}
          intensity={5}
          color="#c7d5ff"
        />

        <pointLight position={[2, -1, 3]} intensity={2.8} color="#55d9ff" />

        <pointLight position={[-3, 1, -2]} intensity={3} color="#315BFF" />

        <Suspense fallback={null}>
          <Environment preset="studio" />
          <Sculpture />
        </Suspense>

        <ContactShadows
          position={[0, -1.45, 0]}
          opacity={0.22}
          scale={7}
          blur={3}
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
