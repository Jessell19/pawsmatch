import { Pet } from '../types'
import { PetCard } from './PetCard'

interface PetCatalogProps {
  pets: Pet[]
  onLike: (id: number) => void
  onPass: (id: number) => void
}

export function PetCatalog({ pets, onLike, onPass }: PetCatalogProps) {
  if (pets.length === 0) {
    return (
      <div className="catalog--empty" data-testid="empty-catalog">
        <p className="catalog--empty__emoji">🐾</p>
        <p className="catalog--empty__text">No pets found with those filters.</p>
        <p className="catalog--empty__sub">Try a different type or city!</p>
      </div>
    )
  }
  return (
    <div className="catalog" data-testid="pet-catalog">
      {pets.map((pet) => <PetCard key={pet.id} pet={pet} onLike={onLike} onPass={onPass} />)}
    </div>
  )
}