import { useEffect, useState } from 'react'
import { Scene } from './three/Scene'
import { CarSelector } from './components/CarSelector'
import { ModSidebar } from './components/ModSidebar'
import { SaveSharePanel } from './components/SaveSharePanel'
import { DesignGallery } from './components/DesignGallery'
import { cars, getCar, compatibleModsForCar } from './data/catalog'
import { useDesigns } from './hooks/useDesigns'
import { buildShareUrl, clearDesignFromUrl, readDesignFromUrl } from './utils/share'
import type { CarDesign, ModCategory, SelectedMods } from './types'
import './App.css'

function sanitizeMods(carId: string, mods: SelectedMods): SelectedMods {
  const compatibleIds = new Set(compatibleModsForCar(carId).map((m) => m.id))
  const next: SelectedMods = {}
  for (const [category, modId] of Object.entries(mods) as [ModCategory, string][]) {
    if (modId && compatibleIds.has(modId)) next[category] = modId
  }
  return next
}

export default function App() {
  const [initialDesign] = useState(() => readDesignFromUrl())
  const initialCar = (initialDesign && getCar(initialDesign.carId)) || cars[0]

  const [carId, setCarId] = useState(initialCar.id)
  const [color, setColor] = useState(initialDesign?.color ?? initialCar.defaultColor)
  const [mods, setMods] = useState<SelectedMods>(initialDesign ? sanitizeMods(initialCar.id, initialDesign.mods) : {})
  const [notice, setNotice] = useState<string | null>(
    initialDesign ? `Loaded shared design "${initialDesign.name}"` : null,
  )

  const { designs, saveDesign, deleteDesign } = useDesigns()

  useEffect(() => {
    if (initialDesign) clearDesignFromUrl()
  }, [initialDesign])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const car = getCar(carId) ?? cars[0]

  const handleCarChange = (nextCarId: string) => {
    const nextCar = getCar(nextCarId)
    if (!nextCar) return
    setCarId(nextCarId)
    setColor(nextCar.defaultColor)
    setMods((prev) => sanitizeMods(nextCarId, prev))
  }

  const handleModToggle = (category: ModCategory, modId: string) => {
    setMods((prev) => {
      const next = { ...prev }
      if (next[category] === modId) {
        delete next[category]
      } else {
        next[category] = modId
      }
      return next
    })
  }

  const handleSave = (name: string, description: string): CarDesign => {
    const design: CarDesign = {
      id: crypto.randomUUID(),
      name,
      description,
      carId,
      color,
      mods,
      createdAt: Date.now(),
    }
    saveDesign(design)
    return design
  }

  const handleLoadDesign = (design: CarDesign) => {
    const targetCar = getCar(design.carId)
    if (!targetCar) return
    setCarId(design.carId)
    setColor(design.color)
    setMods(sanitizeMods(design.carId, design.mods))
    setNotice(`Loaded "${design.name}"`)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Garage Studio</h1>
        <p>Design and modify cars in real time.</p>
      </header>

      {notice && <div className="notice">{notice}</div>}

      <main className="app-main">
        <section className="viewer-panel">
          <Scene car={car} color={color} mods={mods} />
          <div className="viewer-controls">
            <CarSelector carId={carId} color={color} onCarChange={handleCarChange} onColorChange={setColor} />
          </div>
        </section>

        <ModSidebar carId={carId} selectedMods={mods} onToggle={handleModToggle} />

        <section className="side-panel">
          <SaveSharePanel onSave={handleSave} onGetShareUrl={buildShareUrl} />
          <DesignGallery designs={designs} onLoad={handleLoadDesign} onDelete={deleteDesign} />
        </section>
      </main>
    </div>
  )
}
