import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Html } from '@react-three/drei'
import { CarModel } from './CarModel'
import type { CarSpec, SelectedMods } from '../types'

interface SceneProps {
  car: CarSpec
  color: string
  mods: SelectedMods
}

function Loader() {
  return (
    <Html center>
      <div className="viewer-loading">Loading viewer…</div>
    </Html>
  )
}

export function Scene({ car, color, mods }: SceneProps) {
  return (
    <Canvas shadows camera={{ position: [4.2, 2.2, 4.6], fov: 40 }} dpr={[1, 2]}>
      <color attach="background" args={['#12151a']} />
      <hemisphereLight args={['#8fa8c4', '#0d0f13', 0.6]} />
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 8, 4]}
        intensity={1.6}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-6, 4, -4]} intensity={0.5} />
      <pointLight position={[0, 3, -3]} intensity={0.3} />
      <Suspense fallback={<Loader />}>
        <CarModel key={car.id} car={car} color={color} mods={mods} />
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.55} scale={12} blur={2.2} far={4} />
      <gridHelper args={[20, 20, '#2a2f36', '#1c2026']} />
      <OrbitControls
        makeDefault
        enablePan
        minDistance={2.5}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2 - 0.02}
        target={[0, 0.5, 0]}
      />
    </Canvas>
  )
}
