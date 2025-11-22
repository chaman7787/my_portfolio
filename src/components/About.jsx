import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { SkillsCube, CodeParticles } from './SkillsScene';

export default function About() {
  const skills = [
    { name: 'React', level: 90, color: '#61DAFB' },
    { name: 'Three.js', level: 85, color: '#000000' },
    { name: 'JavaScript', level: 95, color: '#F7DF1E' },
    { name: 'TypeScript', level: 80, color: '#3178C6' },
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'CSS/Tailwind', level: 90, color: '#06B6D4' },
  ];

  const skillCubes = [
    { position: [-2, 0, 0], color: '#61DAFB', label: 'React' },
    { position: [0, 0, 0], color: '#8B5CF6', label: 'Three.js' },
    { position: [2, 0, 0], color: '#F7DF1E', label: 'JavaScript' },
    { position: [-1, -1.5, 0], color: '#3178C6', label: 'TypeScript' },
    { position: [1, -1.5, 0], color: '#339933', label: 'Node.js' },
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="about-content">
          <div className="about-left">
            <div className="about-text">
              <p className="about-paragraph">
                I'm a passionate developer with a love for creating beautiful, interactive
                experiences on the web. With expertise in modern web technologies and 3D graphics,
                I bring ideas to life through code.
              </p>
              <p className="about-paragraph">
                My journey in web development started with a curiosity about how things work,
                and has evolved into a career focused on pushing the boundaries of what's possible
                in the browser.
              </p>
            </div>
            
            <div className="skills-container">
              <h3 className="skills-title">Technical Skills</h3>
              <div className="skills-grid">
                {skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{
                          width: `${skill.level}%`,
                          backgroundColor: skill.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="skills-3d-container">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 6]} />
              <OrbitControls
                enableZoom={false}
                autoRotate
                autoRotateSpeed={1}
              />
              <ambientLight intensity={0.5} />
              <pointLight position={[5, 5, 5]} intensity={1} />
              <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8B5CF6" />
              
              {skillCubes.map((cube, i) => (
                <SkillsCube
                  key={i}
                  position={cube.position}
                  color={cube.color}
                  label={cube.label}
                />
              ))}
              <CodeParticles />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}
