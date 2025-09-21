import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";

function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white overflow-hidden">
      {/* 3D Sphere Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 2, 2]} />
          <Sphere args={[1, 100, 200]} scale={2.5}>
            <MeshDistortMaterial color="#6366f1" attach="material" distort={0.4} speed={2} />
          </Sphere>
          <OrbitControls enableZoom={false} autoRotate />
        </Canvas>
      </div>

      {/* Hero Content */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-6"
      >
        <h1 className="text-5xl font-bold mb-4">Study Abroad with Confidence</h1>
        <p className="text-lg mb-6">Your trusted partner for admissions, visas, and beyond.</p>
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl shadow-md hover:scale-105 transition">
          Get Started
        </button>
      </motion.div>
    </section>
  );
}

export default Hero;
