import { createContext, useContext, useReducer, useEffect } from 'react';

// Cart Context
const CartContext = createContext<any>(null);

// Initial state
const initialState = {
  items: [],
  isOpen: false,
};

// Action types
const ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  TOGGLE_CART: 'TOGGLE_CART',
  OPEN_CART: 'OPEN_CART',
  CLOSE_CART: 'CLOSE_CART',
  LOAD_CART: 'LOAD_CART',
};

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
      const existingItemIndex = state.items.findIndex(
        item => item.id === action.payload.id
      );

      if (existingItemIndex > -1) {
        // Item exists, update quantity
        const updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
            : item
        );
        return { ...state, items: updatedItems, isOpen: true };
      }

      // New item
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }],
        isOpen: true,
      };
    }

    case ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };

    case ACTIONS.UPDATE_QUANTITY: {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== action.payload.id),
        };
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }

    case ACTIONS.CLEAR_CART:
      return { ...state, items: [] };

    case ACTIONS.TOGGLE_CART:
      return { ...state, isOpen: !state.isOpen };

    case ACTIONS.OPEN_CART:
      return { ...state, isOpen: true };

    case ACTIONS.CLOSE_CART:
      return { ...state, isOpen: false };

    case ACTIONS.LOAD_CART:
      return { ...state, items: action.payload };

    default:
      return state;
  }
}

// Cart Provider Component
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('souvenirEditionsCart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: ACTIONS.LOAD_CART, payload: parsedCart });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    localStorage.setItem('souvenirEditionsCart', JSON.stringify(state.items));
  }, [state.items]);

  // Calculate totals
  const subtotal = state.items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 0),
    0
  );
  const itemCount = state.items.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const shipping = subtotal >= 150 ? 0 : (itemCount > 0 ? 15 : 0);
  const total = subtotal + shipping;

  // Actions
  const addItem = (product, quantity = 1) => {
    const safePrice = Number(product.price) || 0;
    dispatch({ type: ACTIONS.ADD_ITEM, payload: { ...product, price: safePrice, quantity } });
  };

  const removeItem = (productId) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  };

  const toggleCart = () => {
    dispatch({ type: ACTIONS.TOGGLE_CART });
  };

  const openCart = () => {
    dispatch({ type: ACTIONS.OPEN_CART });
  };

  const closeCart = () => {
    dispatch({ type: ACTIONS.CLOSE_CART });
  };

  const value = {
    items: state.items,
    isOpen: state.isOpen,
    subtotal,
    shipping,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook to use cart
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
