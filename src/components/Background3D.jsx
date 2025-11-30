import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const Earth = () => {
    const earthRef = useRef();

    useFrame(({ clock }) => {
        if (earthRef.current) {
            earthRef.current.rotation.y = clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <Sphere ref={earthRef} args={[1.5, 64, 64]} position={[0, 0, 0]}>
            <MeshDistortMaterial
                color="#1E88E5"
                attach="material"
                distort={0.3}
                speed={1.5}
                roughness={0.5}
                metalness={0.8}
            />
        </Sphere>
    );
};

const Satellite = ({ radius, speed, color, size, offset = 0 }) => {
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            const t = clock.getElapsedTime() * speed + offset;
            ref.current.position.x = Math.cos(t) * radius;
            ref.current.position.z = Math.sin(t) * radius;
        }
    });

    return (
        <Sphere ref={ref} args={[size, 32, 32]}>
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </Sphere>
    );
};

const Background3D = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <color attach="background" args={['#050505']} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <Earth />

                {/* Satellites representing different skills/technologies */}
                <Satellite radius={2.5} speed={0.5} color="#FFD700" size={0.2} offset={0} /> {/* JS/Web */}
                <Satellite radius={3.2} speed={0.3} color="#4CAF50" size={0.15} offset={2} /> {/* Node/Data */}
                <Satellite radius={3.8} speed={0.2} color="#FF5722" size={0.1} offset={4} /> {/* Python/ML */}

                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
};

export default Background3D;
