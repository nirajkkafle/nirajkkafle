import { useMemo } from 'react'
import type { CarSpec, SelectedMods } from '../types'

interface CarModelProps {
  car: CarSpec
  color: string
  mods: SelectedMods
}

interface WheelProps {
  x: number
  z: number
  radius: number
  width: number
  style: string
}

const DARK = '#161a1d'
const CHROME_METAL = { metalness: 1, roughness: 0.08 }

function Wheel({ x, z, radius, width, style }: WheelProps) {
  const tireRadius = style === 'wheels-offroad' ? radius * 1.12 : radius
  const tireWidth = style === 'wheels-offroad' ? width * 1.25 : width
  const rimRadius = tireRadius * 0.58

  let rimColor = '#c9ccd1'
  let rimProps: { metalness: number; roughness: number } = { metalness: 0.6, roughness: 0.4 }
  if (style === 'wheels-chrome') {
    rimColor = '#f4f6f8'
    rimProps = CHROME_METAL
  } else if (style === 'wheels-offroad') {
    rimColor = '#3a3f44'
    rimProps = { metalness: 0.3, roughness: 0.7 }
  } else if (style === 'wheels-sport') {
    rimColor = '#e5e7eb'
    rimProps = { metalness: 0.8, roughness: 0.2 }
  }

  return (
    <group position={[x, tireRadius, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[tireRadius, tireRadius, tireWidth, 24]} />
        <meshStandardMaterial color={DARK} roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[rimRadius, rimRadius, tireWidth * 1.02, 20]} />
        <meshStandardMaterial color={rimColor} {...rimProps} />
      </mesh>
      {style === 'wheels-sport' &&
        Array.from({ length: 5 }).map((_, i) => (
          <mesh
            key={i}
            rotation={[0, 0, (i * Math.PI * 2) / 5]}
            position={[0, 0, 0]}
          >
            <boxGeometry args={[tireWidth * 1.03, rimRadius * 1.7, rimRadius * 0.14]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
    </group>
  )
}

function Spoiler({ id, length }: { id: string; length: number }) {
  if (id === 'spoiler-lip') {
    return (
      <mesh position={[0, 0, -length * 0.48]} castShadow>
        <boxGeometry args={[0.02 + length * 0.32, 0.05, 0.14]} />
        <meshStandardMaterial color={DARK} roughness={0.5} metalness={0.3} />
      </mesh>
    )
  }
  if (id === 'spoiler-wing') {
    return (
      <group position={[0, 0, -length * 0.5]}>
        <mesh position={[-length * 0.14, 0.14, 0]} castShadow>
          <boxGeometry args={[0.04, 0.28, 0.06]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
        <mesh position={[length * 0.14, 0.14, 0]} castShadow>
          <boxGeometry args={[0.04, 0.28, 0.06]} />
          <meshStandardMaterial color={DARK} />
        </mesh>
        <mesh position={[0, 0.28, 0]} castShadow>
          <boxGeometry args={[length * 0.42, 0.04, 0.16]} />
          <meshStandardMaterial color={DARK} roughness={0.4} metalness={0.3} />
        </mesh>
      </group>
    )
  }
  return null
}

function BodyKit({ id, length, width, height }: { id: string; length: number; width: number; height: number }) {
  if (id === 'bodykit-street') {
    return (
      <group>
        <mesh position={[width / 2 - 0.01, height * 0.16, 0]} castShadow>
          <boxGeometry args={[0.03, height * 0.12, length * 0.82]} />
          <meshStandardMaterial color={DARK} roughness={0.6} />
        </mesh>
        <mesh position={[-(width / 2 - 0.01), height * 0.16, 0]} castShadow>
          <boxGeometry args={[0.03, height * 0.12, length * 0.82]} />
          <meshStandardMaterial color={DARK} roughness={0.6} />
        </mesh>
        <mesh position={[0, height * 0.08, length / 2 + 0.08]} castShadow>
          <boxGeometry args={[width * 0.9, 0.04, 0.14]} />
          <meshStandardMaterial color={DARK} roughness={0.5} />
        </mesh>
        <mesh position={[0, height * 0.1, -(length / 2 + 0.07)]} castShadow>
          <boxGeometry args={[width * 0.85, 0.08, 0.12]} />
          <meshStandardMaterial color={DARK} roughness={0.5} />
        </mesh>
      </group>
    )
  }
  if (id === 'bodykit-offroad') {
    return (
      <group>
        <mesh position={[0, height * 0.22, length / 2 + 0.06]} castShadow>
          <boxGeometry args={[width * 0.7, 0.08, 0.08]} />
          <meshStandardMaterial color={DARK} roughness={0.8} />
        </mesh>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[s * (width / 2 - 0.02), height * 0.32, length * 0.28]} castShadow>
              <boxGeometry args={[0.05, 0.1, 0.3]} />
              <meshStandardMaterial color={DARK} roughness={0.9} />
            </mesh>
            <mesh position={[s * (width / 2 - 0.02), height * 0.32, -length * 0.28]} castShadow>
              <boxGeometry args={[0.05, 0.1, 0.3]} />
              <meshStandardMaterial color={DARK} roughness={0.9} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.03, length / 2 - 0.1]} castShadow>
          <boxGeometry args={[width * 0.75, 0.03, 0.4]} />
          <meshStandardMaterial color="#4a4f54" roughness={0.7} metalness={0.4} />
        </mesh>
      </group>
    )
  }
  return null
}

function Exhaust({ id, width, length }: { id: string; width: number; length: number }) {
  const tips = id === 'exhaust-quad' ? 4 : 2
  const spacing = width * 0.18
  const positions = Array.from({ length: tips }).map((_, i) => {
    const group = Math.floor(i / (tips / 2))
    const side = group === 0 ? -1 : 1
    const offset = tips === 4 ? (i % 2) * 0.08 : 0
    return side * (width * 0.28 + offset * spacing)
  })
  return (
    <group>
      {positions.map((x, i) => (
        <mesh key={i} position={[x, 0.09, -(length / 2 + 0.05)]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
          <meshStandardMaterial color="#d8dadd" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
    </group>
  )
}

function RoofAccessory({ id, width, length, height }: { id: string; width: number; length: number; height: number }) {
  if (id === 'roof-rack') {
    return (
      <group position={[0, height, 0]}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0, 0.05, s * length * 0.22]} castShadow>
            <boxGeometry args={[width * 0.86, 0.03, 0.04]} />
            <meshStandardMaterial color={DARK} roughness={0.6} metalness={0.3} />
          </mesh>
        ))}
        {[-1, 1].flatMap((s) =>
          [-1, 1].map((t) => (
            <mesh key={`${s}-${t}`} position={[t * width * 0.4, 0.02, s * length * 0.22]} castShadow>
              <boxGeometry args={[0.03, 0.05, 0.03]} />
              <meshStandardMaterial color={DARK} />
            </mesh>
          )),
        )}
      </group>
    )
  }
  if (id === 'roof-sunroof') {
    return (
      <mesh position={[0, height + 0.01, length * 0.02]}>
        <boxGeometry args={[width * 0.55, 0.015, length * 0.32]} />
        <meshStandardMaterial color="#0f1a24" transparent opacity={0.75} roughness={0.1} metalness={0.6} />
      </mesh>
    )
  }
  return null
}

export function CarModel({ car, color, mods }: CarModelProps) {
  const { length, width, height, wheelbase, groundClearance } = car.dimensions

  const wheelRadius = useMemo(() => height * 0.24, [height])
  const wheelWidth = 0.22

  const lowerHeight = height * 0.52
  const lowerY = groundClearance + lowerHeight / 2
  const cabinHeight = height * (car.bodyType === 'coupe' ? 0.38 : car.bodyType === 'suv' ? 0.56 : 0.42)
  const cabinLengthFrac = car.bodyType === 'suv' ? 0.66 : car.bodyType === 'coupe' ? 0.42 : 0.5
  const cabinZOffset = car.bodyType === 'suv' ? 0 : -length * 0.06
  const cabinY = groundClearance + lowerHeight + cabinHeight / 2
  const cabinWidth = width * 0.84

  const wheelsMod = mods.wheels ?? 'wheels-stock'
  const spoilerMod = mods.spoiler
  const bodyKitMod = mods.bodyKit
  const exhaustMod = mods.exhaust
  const roofMod = mods.roof

  const glassColor = '#1b2733'

  return (
    <group>
      {/* Lower body */}
      <mesh position={[0, lowerY, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, lowerHeight, length]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.55} />
      </mesh>

      {/* Cabin / greenhouse */}
      <mesh position={[0, cabinY, cabinZOffset]} castShadow receiveShadow>
        <boxGeometry args={[cabinWidth, cabinHeight, length * cabinLengthFrac]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.55} />
      </mesh>
      {/* Windows */}
      <mesh position={[cabinWidth / 2 + 0.005, cabinY, cabinZOffset]} castShadow>
        <boxGeometry args={[0.01, cabinHeight * 0.7, length * cabinLengthFrac * 0.9]} />
        <meshStandardMaterial color={glassColor} roughness={0.1} metalness={0.4} />
      </mesh>
      <mesh position={[-(cabinWidth / 2 + 0.005), cabinY, cabinZOffset]} castShadow>
        <boxGeometry args={[0.01, cabinHeight * 0.7, length * cabinLengthFrac * 0.9]} />
        <meshStandardMaterial color={glassColor} roughness={0.1} metalness={0.4} />
      </mesh>
      <mesh position={[0, cabinY, cabinZOffset + (length * cabinLengthFrac) / 2 + 0.005]} castShadow>
        <boxGeometry args={[cabinWidth * 0.85, cabinHeight * 0.65, 0.01]} />
        <meshStandardMaterial color={glassColor} roughness={0.1} metalness={0.4} />
      </mesh>

      {/* Bumpers */}
      <mesh position={[0, lowerY - lowerHeight * 0.1, length / 2 + 0.03]} castShadow>
        <boxGeometry args={[width * 0.96, lowerHeight * 0.55, 0.08]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>
      <mesh position={[0, lowerY - lowerHeight * 0.1, -(length / 2 + 0.03)]} castShadow>
        <boxGeometry args={[width * 0.96, lowerHeight * 0.5, 0.08]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>

      {/* Headlights */}
      {[-1, 1].map((s) => (
        <mesh key={`hl-${s}`} position={[s * width * 0.32, lowerY + lowerHeight * 0.15, length / 2 + 0.06]}>
          <boxGeometry args={[0.14, 0.08, 0.03]} />
          <meshStandardMaterial color="#fdfefe" emissive="#fdfefe" emissiveIntensity={0.6} />
        </mesh>
      ))}
      {/* Taillights */}
      {[-1, 1].map((s) => (
        <mesh key={`tl-${s}`} position={[s * width * 0.32, lowerY + lowerHeight * 0.15, -(length / 2 + 0.06)]}>
          <boxGeometry args={[0.14, 0.08, 0.03]} />
          <meshStandardMaterial color="#c0392b" emissive="#c0392b" emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* Wheels */}
      <Wheel x={width / 2 - 0.04} z={wheelbase / 2} radius={wheelRadius} width={wheelWidth} style={wheelsMod} />
      <Wheel x={-(width / 2 - 0.04)} z={wheelbase / 2} radius={wheelRadius} width={wheelWidth} style={wheelsMod} />
      <Wheel x={width / 2 - 0.04} z={-wheelbase / 2} radius={wheelRadius} width={wheelWidth} style={wheelsMod} />
      <Wheel x={-(width / 2 - 0.04)} z={-wheelbase / 2} radius={wheelRadius} width={wheelWidth} style={wheelsMod} />

      {/* Mods */}
      <group position={[0, groundClearance + lowerHeight, 0]}>
        {spoilerMod && <Spoiler id={spoilerMod} length={length} />}
      </group>
      <group position={[0, groundClearance, 0]}>
        {bodyKitMod && <BodyKit id={bodyKitMod} length={length} width={width} height={lowerHeight} />}
        {exhaustMod && <Exhaust id={exhaustMod} width={width} length={length} />}
      </group>
      <group position={[0, groundClearance + lowerHeight, 0]}>
        {roofMod && <RoofAccessory id={roofMod} width={width} length={length} height={cabinHeight} />}
      </group>
    </group>
  )
}
