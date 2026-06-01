import { Pet } from '../types'

interface PetCardProps {
  pet: Pet
  onLike: (id: number) => void
  onPass: (id: number) => void
}

export function PetCard({ pet, onLike, onPass }: PetCardProps) {
  return (
    <div className="pet-card" data-testid="pet-card" data-pet-id={pet.id} data-pet-type={pet.type} data-pet-city={pet.city}>
      <div className="pet-card__image-wrap">
        <img src={pet.image} alt={pet.name} className="pet-card__image" />
        <div className="pet-card__gradient" />
        <div className="pet-card__info">
          <div className="pet-card__name-row">
            <h2 className="pet-card__name">{pet.name}</h2>
            <span className="pet-card__age">{pet.age}</span>
          </div>
          <p className="pet-card__breed">{pet.breed}</p>
          <p className="pet-card__location">📍 {pet.location}</p>
          <p className="pet-card__desc">{pet.description}</p>
          <div className="pet-card__traits">
            {pet.traits.map((t) => <span key={t} className="pet-card__trait">{t}</span>)}
          </div>
        </div>
      </div>
      <div className="pet-card__actions">
        <button className="btn btn--pass" onClick={() => onPass(pet.id)} aria-label={"Pass on " + pet.name} data-testid="pass-button">✕</button>
        <button className="btn btn--like" onClick={() => onLike(pet.id)} aria-label={"Like " + pet.name} data-testid="like-button">♥</button>
      </div>
    </div>
  )
}