import { useCartStore } from '../store/useCartStore';

const CartViewModel = () => {
    const items = useCartStore(state => state.items);
    const removeFromCart = useCartStore(state => state.removeFromCart);
    const increaseQty = useCartStore(state => state.increaseQty);
    const decreaseQty = useCartStore(state => state.decreaseQty);
    const clearCart = useCartStore(state => state.clearCart);
    const totalPrice = useCartStore(state => state.totalPrice());
    const totalCount = useCartStore(state => state.totalCount());

    const handleIncrease = (id: string) => increaseQty(id);
    const handleDecrease = (id: string) => decreaseQty(id);
    const handleRemove = (id: string) => removeFromCart(id);
    const handleClear = () => clearCart();

    return {
        items,
        totalPrice,
        totalCount,
        handleIncrease,
        handleDecrease,
        handleRemove,
        handleClear,
    };
};

export default CartViewModel;