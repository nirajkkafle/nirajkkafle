import carsJson from './cars.json'
import modsJson from './mods.json'
import type { CarSpec, ModOption } from '../types'

export const cars = carsJson as CarSpec[]
export const mods = modsJson as ModOption[]

export function getCar(carId: string): CarSpec | undefined {
  return cars.find((c) => c.id === carId)
}

export function isModCompatible(mod: ModOption, carId: string): boolean {
  return mod.compatibleCars === 'all' || mod.compatibleCars.includes(carId)
}

export function compatibleModsForCar(carId: string): ModOption[] {
  return mods.filter((m) => isModCompatible(m, carId))
}

export const MOD_CATEGORY_LABELS: Record<ModOption['category'], string> = {
  wheels: 'Wheels',
  spoiler: 'Spoiler',
  bodyKit: 'Body Kit',
  exhaust: 'Exhaust',
  roof: 'Roof',
}
