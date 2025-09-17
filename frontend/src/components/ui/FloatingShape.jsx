import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

const FloatingShape = () => {
  const containerStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -10,
    overflow: 'hidden',
  };

  return (
    <div style={containerStyle}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Float
          speed={2}
          rotationIntensity={1}
          floatIntensity={2}
        >
          <Sphere args={[1, 100, 200]} scale={2}>
            <MeshDistortMaterial
              color="#3b82f6"
              attach="material"
              distort={0.3}
              speed={2}
              opacity={0.1}
              transparent
            />
          </Sphere>
        </Float>
        <Float
          speed={1.5}
          rotationIntensity={0.5}
          floatIntensity={1}
          position={[3, -2, -2]}
        >
          <Sphere args={[0.5, 100, 200]} scale={1.5}>
            <MeshDistortMaterial
              color="#8b5cf6"
              attach="material"
              distort={0.4}
              speed={1.5}
              opacity={0.08}
              transparent
            />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
};

export default FloatingShape;