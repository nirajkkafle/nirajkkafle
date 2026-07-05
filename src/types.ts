export type BodyType = 'sedan' | 'coupe' | 'suv'

export interface CarSpec {
  id: string
  make: string
  model: string
  year: number
  bodyType: BodyType
  defaultColor: string
  /** Relative body dimensions used to build the procedural mesh. */
  dimensions: {
    length: number
    width: number
    height: number
    wheelbase: number
    groundClearance: number
  }
  compatibleMods: string[]
}

export type ModCategory = 'wheels' | 'spoiler' | 'bodyKit' | 'exhaust' | 'roof'

export interface ModOption {
  id: string
  category: ModCategory
  name: string
  description: string
  /** Car ids this mod can be applied to, or "all". */
  compatibleCars: string[] | 'all'
}

export type SelectedMods = Partial<Record<ModCategory, string>>

export interface CarDesign {
  id: string
  name: string
  description: string
  carId: string
  color: string
  mods: SelectedMods
  createdAt: number
}
