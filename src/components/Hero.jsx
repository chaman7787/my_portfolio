import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, Environment } from '@react-three/drei';
import { FloatingShape, ParticleField, AnimatedTorus, FloatingCubes, DNA, OrbitalRings, WaveGrid } from './Scene3D';

export default function Hero({ onDownloadResume }) {
  return (
    <section className="hero-section">
      <div className="canvas-container">
        <Canvas>
          <color attach="background" args={['#0a0a1e']} />
          <fog attach="fog" args={['#0a0a1e', 5, 25]} />
          
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={75} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2.5}
          />
          
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#8B5CF6" />
          <pointLight position={[-10, -10, -5]} intensity={1} color="#EC4899" />
          <pointLight position={[0, 5, 5]} intensity={1} color="#60A5FA" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={2}
            castShadow
            color="#ffffff"
          />
          
          <Stars
            radius={150}
            depth={60}
            count={8000}
            factor={6}
            saturation={0}
            fade
            speed={2}
          />
          
          <Environment preset="night" />
          
          <ParticleField />
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
        </Canvas>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="gradient-text">Hi, I'm Chaman Jangid</span>
          </h1>
          <h2 className="hero-subtitle">Full Stack Devwloper</h2>
          <p className="hero-description">
            I craft immersive digital experiences with cutting-edge technologies.
            Specializing in 3D web development, interactive design, and modern web applications.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={onDownloadResume}>
              <span>Download Resume</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>
            <a href="#projects" className="btn btn-secondary">
              View My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
