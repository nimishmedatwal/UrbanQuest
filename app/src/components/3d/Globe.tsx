import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Earth sphere component
function Earth({ rotationSpeed = 0.001 }: { rotationSpeed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create procedural earth texture using canvas
  const earthTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    
    // Dark ocean background
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#0a1628');
    gradient.addColorStop(0.5, '#0d1f35');
    gradient.addColorStop(1, '#0a1628');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1024, 512);
    
    // Add continents (simplified shapes)
    ctx.fillStyle = '#1a3a52';
    
    // North America
    ctx.beginPath();
    ctx.ellipse(200, 150, 80, 60, -0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // South America
    ctx.beginPath();
    ctx.ellipse(280, 320, 50, 90, 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    // Europe/Asia
    ctx.beginPath();
    ctx.ellipse(550, 140, 150, 70, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Africa
    ctx.beginPath();
    ctx.ellipse(520, 280, 70, 90, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Australia
    ctx.beginPath();
    ctx.ellipse(800, 350, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Add city lights (glowing dots)
    const cities = [
      [220, 140], [180, 160], [240, 130], // North America
      [300, 300], [270, 340], // South America
      [540, 130], [580, 120], [620, 140], [700, 150], // Europe/Asia
      [530, 270], [510, 290], // Africa
      [790, 340], [810, 350], // Australia
    ];
    
    cities.forEach(([x, y]) => {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 15);
      glow.addColorStop(0, 'rgba(57, 255, 20, 0.8)');
      glow.addColorStop(0.5, 'rgba(57, 255, 20, 0.3)');
      glow.addColorStop(1, 'rgba(57, 255, 20, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fill();
    });
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
  });
  
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial 
        map={earthTexture}
        emissive="#0a1628"
        emissiveIntensity={0.2}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}

// Atmosphere glow
function Atmosphere() {
  return (
    <mesh scale={[2.15, 2.15, 2.15]}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshBasicMaterial 
        color="#39FF14"
        transparent
        opacity={0.05}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

// Orbital rings
function OrbitalRings() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.x += 0.0005;
      groupRef.current.rotation.y += 0.001;
    }
  });
  
  return (
    <group ref={groupRef}>
      {/* Ring 1 */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.8, 2.85, 128]} />
        <meshBasicMaterial color="#39FF14" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Ring 2 */}
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <ringGeometry args={[3.2, 3.22, 128]} />
        <meshBasicMaterial color="#00D4AA" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Ring 3 */}
      <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
        <ringGeometry args={[3.6, 3.62, 128]} />
        <meshBasicMaterial color="#39FF14" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Floating particles around the globe
function Particles({ count = 100 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const [positions] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const radius = 3.5 + Math.random() * 2;
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    
    return [positions];
  }, [count]);
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
    }
  });
  
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#39FF14"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Main Globe Scene
export function GlobeScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#39FF14" />
        
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
        
        <Earth rotationSpeed={0.001} />
        <Atmosphere />
        <OrbitalRings />
        <Particles count={150} />
        
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}

// Simpler globe for smaller displays
export function GlobeMini() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        
        <Earth rotationSpeed={0.002} />
        <Atmosphere />
        
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  );
}

export default GlobeScene;
