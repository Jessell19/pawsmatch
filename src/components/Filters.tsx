import { PetType } from '../types'
import { cities } from '../data/pets'

interface FiltersProps {
  selectedType: PetType
  selectedCity: string
  onTypeChange: (type: PetType) => void
  onCityChange: (city: string) => void
}

const petTypes: { value: PetType; emoji: string; label: string }[] = [
  { value: 'all', emoji: '🐾', label: 'All' },
  { value: 'dog', emoji: '🐶', label: 'Dogs' },
  { value: 'cat', emoji: '🐱', label: 'Cats' },
  { value: 'rabbit', emoji: '🐰', label: 'Rabbits' },
  { value: 'bird', emoji: '🦜', label: 'Birds' },
  { value: 'hamster', emoji: '🐹', label: 'Hamsters' },
]

export function Filters({ selectedType, selectedCity, onTypeChange, onCityChange }: FiltersProps) {
  return (
    <div className="filters" data-testid="filters">
      <div className="filters__types">
        {petTypes.map((pt) => (
          <button key={pt.value} className={"filter-chip " + (selectedType === pt.value ? 'filter-chip--active' : '')} onClick={() => onTypeChange(pt.value)} data-testid={"filter-type-" + pt.value}>
            <span className="filter-chip__emoji">{pt.emoji}</span>
            <span className="filter-chip__label">{pt.label}</span>
          </button>
        ))}
      </div>
      <div className="filters__location">
        <span className="filters__location-label">📍</span>
        <select className="filters__select" value={selectedCity} onChange={(e) => onCityChange(e.target.value)} data-testid="filter-city" aria-label="Filter by city">
          {cities.map((city) => <option key={city} value={city}>{city}</option>)}
        </select>
      </div>
    </div>
  )
}