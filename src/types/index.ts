export interface Pet {
    id: string;
    name: string;
    breed: string;
    age: string;
    price: number;
    image: string | null;
}
export interface CartItem extends Pet {
    quantity: number;
}
export interface PetFormValues {
    name: string;
    breed: string;
    age: string;
    price: string;
}

export interface CreatePetResponse {
    id: string;
    createdAt: string;
    name: string;
    breed: string;
    age: string;
    price: string;
}

export interface DogImageResponse {
    message: string;
    status: string;
}

export interface ApiError {
    message: string;
    status?: number;
}