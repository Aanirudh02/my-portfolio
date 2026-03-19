"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";

function AnimatedSphere() {
  return (
    <mesh rotation={[0.4, 0.2, 0]}>
      <Sphere args={[1.5, 64, 64]}>
        <meshStandardMaterial
          color="#00ffff"
          wireframe
          emissive="#00ffff"
          emissiveIntensity={0.5}
        />
      </Sphere>
    </mesh>
  );
}

export default function ProfileOrb() {
  return (
    <div className="w-full h-[300px] md:h-[400px]">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 2, 2]} />

        <AnimatedSphere />

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1.5}
        />
      </Canvas>
    </div>
  );
}