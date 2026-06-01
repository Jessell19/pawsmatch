export type PetType = 'dog' | 'cat' | 'rabbit' | 'bird' | 'hamster' | 'all'

export interface Pet {
  id: number
  name: string
  type: Exclude<PetType, 'all'>
  breed: string
  age: string
  location: string
  city: string
  description: string
  image: string
  traits: string[]
  liked?: boolean
  matched?: boolean
}