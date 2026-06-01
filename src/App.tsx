import { useState, useMemo } from 'react'
import { Pet, PetType } from './types'
import { pets as initialPets } from './data/pets'
import { Filters } from './components/Filters'
import { PetCatalog } from './components/PetCatalog'
import { MatchModal } from './components/MatchModal'
import './App.css'

function App() {
  const [pets, setPets] = useState<Pet[]>(initialPets)
  const [selectedType, setSelectedType] = useState<PetType>('all')
  const [selectedCity, setSelectedCity] = useState<string>('All Cities')
  const [matchedPet, setMatchedPet] = useState<Pet | null>(null)
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set())
  const [passedIds, setPassedIds] = useState<Set<number>>(new Set())

  const visiblePets = useMemo(() => {
    return pets.filter((pet) => {
      if (passedIds.has(pet.id)) return false
      if (selectedType !== 'all' && pet.type !== selectedType) return false
      if (selectedCity !== 'All Cities' && pet.city !== selectedCity) return false
      return true
    })
  }, [pets, selectedType, selectedCity, passedIds])

  const likedCount = likedIds.size

  function handleLike(id: number) {
    setLikedIds((prev) => new Set([...prev, id]))
    const isMatch = Math.random() < 0.6
    if (isMatch) {
      const pet = pets.find((p) => p.id === id)
      if (pet) {
        setPets((prev) => prev.map((p) => (p.id === id ? { ...p, matched: true } : p)))
        setMatchedPet(pet)
      }
    }
  }

  function handlePass(id: number) {
    setPassedIds((prev) => new Set([...prev, id]))
  }

  function handleCloseModal() {
    setMatchedPet(null)
  }

  return (
    <div className="app" data-testid="app">
      <header className="header">
        <div className="header__inner">
          <div className="header__logo">
            <span className="header__paw">🐾</span>
            <span className="header__title">PawsMatch</span>
          </div>
          <div className="header__stats">
            <span className="header__stat" data-testid="liked-count">
              ♥ {likedCount} liked
            </span>
          </div>
        </div>
      </header>
      <main className="main">
        <div className="main__inner">
          <div className="main__headline">
            <h1>Find your perfect <em>furever</em> friend</h1>
            <p>Like or pass on your new best pal 🐶🐱🐰</p>
          </div>
          <Filters selectedType={selectedType} selectedCity={selectedCity} onTypeChange={setSelectedType} onCityChange={setSelectedCity} />
          <PetCatalog pets={visiblePets} onLike={handleLike} onPass={handlePass} />
        </div>
      </main>
      {matchedPet && <MatchModal pet={matchedPet} onClose={handleCloseModal} />}
    </div>
  )
}

export default App