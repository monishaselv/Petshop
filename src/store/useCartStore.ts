import { create } from 'zustand';
import { CartItemModel } from '../service/remote/model/PetModel';


interface CartStore {
    items: CartItemModel[];
    addToCart: (item: CartItemModel) => void;
    removeFromCart: (id: string) => void;
    increaseQty: (id: string) => void;
    decreaseQty: (id: string) => void;
    clearCart: () => void;
    totalPrice: () => number;
    totalCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
    items: [],

    addToCart: (item) => {
        const existing = get().items.find(i => i.id === item.id);
        if (existing) {
            set(state => ({
                items: state.items.map(i =>
                    i.id === item.id
                        ? { ...i, quantity: i.quantity + 1 }
                        : i,
                ),
            }));
        } else {
            set(state => ({
                items: [...state.items, { ...item, quantity: 1 }],
            }));
        }
    },

    removeFromCart: (id) =>
        set(state => ({
            items: state.items.filter(i => i.id !== id),
        })),
    increaseQty: (id) =>
        set(state => ({
            items: state.items.map(i =>
                i.id === id ? { ...i, quantity: i.quantity + 1 } : i,
            ),
        })),

    decreaseQty: (id) =>
        set(state => ({
            items: state.items
                .map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i)
                .filter(i => i.quantity > 0),
        })),

    clearCart: () => set({ items: [] }),

    totalPrice: () =>
        get().items.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        ),

    totalCount: () =>
        get().items.reduce(
            (sum, item) => sum + item.quantity, 0
        ),
}));