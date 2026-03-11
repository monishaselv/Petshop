import { create } from 'zustand';

export interface PetListItem {
    id: string;
    name: string;
    breed: string;
    age: string;
    price: number;
    image: string | null;
    category: string;
    emoji: string;
    quantity?: number;
}

interface PetStore {
    pets: PetListItem[];
    addPet: (pet: PetListItem) => void;
    setPets: (pets: PetListItem[]) => void;
}

const SEED_PETS: PetListItem[] = [
    { id: '1', name: 'Max', breed: 'Golden Retriever', age: '2', price: 1200, image: null, category: 'dog', emoji: '🐶' },
    { id: '2', name: 'Luna', breed: 'Persian Cat', age: '1', price: 800, image: null, category: 'cat', emoji: '🐱' },
    { id: '3', name: 'Charlie', breed: 'Beagle', age: '3', price: 950, image: null, category: 'dog', emoji: '🐶' },
    { id: '4', name: 'Bella', breed: 'Macaw Parrot', age: '4', price: 1500, image: null, category: 'bird', emoji: '🦜' },
    { id: '5', name: 'Coco', breed: 'Holland Lop', age: '1', price: 450, image: null, category: 'rabbit', emoji: '🐰' },
    { id: '6', name: 'Milo', breed: 'Siamese Cat', age: '2', price: 700, image: null, category: 'cat', emoji: '🐱' },
];

export const usePetStore = create<PetStore>(set => ({
    pets: SEED_PETS,

    addPet: (pet) =>
        set(state => ({ pets: [pet, ...state.pets] })),
    setPets: (pets) => set({ pets }),
}));