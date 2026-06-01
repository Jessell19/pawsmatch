import { Pet } from '../types'

interface MatchModalProps {
  pet: Pet
  onClose: () => void
}

export function MatchModal({ pet, onClose }: MatchModalProps) {
  return (
    <div className="modal-overlay" data-testid="match-modal" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__confetti">🎉</div>
        <h2 className="modal__title">It's a Match!</h2>
        <p className="modal__sub">You and {pet.name} liked each other!</p>
        <img src={pet.image} alt={pet.name} className="modal__image" />
        <p className="modal__name">{pet.name} the {pet.breed}</p>
        <p className="modal__location">📍 {pet.location}</p>
        <button className="btn btn--modal" onClick={onClose} data-testid="close-match-modal">Keep Swiping 🐾</button>
      </div>
    </div>
  )
}