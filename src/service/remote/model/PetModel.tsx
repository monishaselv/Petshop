export interface DogImageModel {
    message: string;
    status: string;
}

export interface PetPayload {
    name: string;
    breed: string;
    age: string;
    price: string;
}

export interface SubmitPetModel {
    id: string;
    createdAt: string;
    name: string;
    breed: string;
    age: string;
    price: string;
}

export interface CartItemModel {
    id: string;
    name: string;
    breed: string;
    age: string;
    price: number;
    image: string | null;
    category: string;
    emoji?: string;
    quantity: number;
}
