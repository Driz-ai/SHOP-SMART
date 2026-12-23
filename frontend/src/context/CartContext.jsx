
import {createContext,useEffect,useMemo,useReducer } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "shopmart_cart";

const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    if (!savedCart) return [];
    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) return [];
    return parsedCart.filter(
      (item) =>
        item &&
        item.id !== undefined &&
        Number.isFinite(Number(item.price)) &&
        Number.isFinite(Number(item.stock)) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= Number(item.stock)
    );
  } catch {
    return [];
  }
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const stock = Number(product.stock);
      const price = Number(product.price);
      if (!Number.isFinite(stock) || stock <= 0) {
        return state;
      }
      if (!Number.isFinite(price) || price < 0) {
        return state;
      }
      const existingItem = state.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existingItem) {
        return state.map((item) => {
          if (String(item.id) !== String(product.id)) {
            return item;
          }
          return {...item, quantity: Math.min(item.quantity + 1, stock),stock, price,};
        });
      }

      return [
        ...state,
        {
          ...product, price, stock, quantity: 1,
        },
      ];
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      return state.map((item) => {
        if (String(item.id) !== String(productId)) {
          return item;
        }
        const newQuantity = Number(quantity);
        if (!Number.isFinite(newQuantity)) {
          return item;
        }

        return {
          ...item,
          quantity: Math.max(1, Math.min(Math.floor(newQuantity),Number(item.stock))),
        };
      });
    }

    case "REMOVE_FROM_CART":
      return state.filter(
        (item) => String(item.id) !== String(action.payload)
      );

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
};
export const CartProvider = ({ children }) => {
  const [cartItems, dispatch] = useReducer(cartReducer, undefined, getInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem( STORAGE_KEY,JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save shopping cart:", error);
    }
  }, [cartItems]);
  const addToCart = (product) => {
    dispatch({type: "ADD_TO_CART",payload: product});
  };
  const updateQuantity = (productId, quantity) => {
    dispatch({type: "UPDATE_QUANTITY", payload: { productId, quantity }});
  };
  const removeFromCart = (productId) => {
    dispatch({type: "REMOVE_FROM_CART", payload: productId});
  };
  const clearCart = () => {dispatch({ type: "CLEAR_CART" })};
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const total = subtotal;
  const value = useMemo(() => ({cartItems, cartCount, subtotal, total, addToCart, updateQuantity, removeFromCart, clearCart,}),
    [cartItems, cartCount, subtotal, total]
  );
  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
