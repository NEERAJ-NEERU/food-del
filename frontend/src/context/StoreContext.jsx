import { createContext, useEffect, useState } from "react";
import { foodApi, cartApi, userApi } from "../api/apiClient";

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {
    const [food_list, setFoodList] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [userId, setUserId] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(false);

    // Load token from localStorage on mount
    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        const savedUserId = localStorage.getItem('userId');
        if (savedToken && savedUserId) {
            setToken(savedToken);
            setUserId(savedUserId);
            loadUserCart(savedUserId);
        }
    }, []);

    // Fetch food items from backend
    useEffect(() => {
        fetchFoodItems();
    }, []);

    const fetchFoodItems = async () => {
        try {
            setLoading(true);
            const response = await foodApi.getAll();
            if (response.data.success) {
                setFoodList(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching food items:', err);
        } finally {
            setLoading(false);
        }
    };

    const loadUserCart = async (uid) => {
        try {
            const response = await cartApi.getCart(uid);
            if (response.data.success) {
                const cartData = {};
                response.data.data.forEach(item => {
                    cartData[item.food_id] = item.quantity;
                });
                setCartItems(cartData);
            }
        } catch (err) {
            console.error('Error loading cart:', err);
        }
    };

    const addToCart = async (itemId) => {
        if (!userId) {
            console.error('User not logged in');
            return;
        }

        try {
            const currentQty = cartItems[itemId] || 0;
            await cartApi.addItem({
                userId,
                foodId: itemId,
                quantity: 1
            });
            
            setCartItems((prev) => ({
                ...prev,
                [itemId]: (prev[itemId] || 0) + 1
            }));
        } catch (err) {
            console.error('Error adding to cart:', err);
        }
    };

    const removeFromCart = async (itemId) => {
        if (!userId) return;

        try {
            const newQty = (cartItems[itemId] || 1) - 1;
            
            if (newQty > 0) {
                await cartApi.updateItem(itemId, newQty);
            } else {
                await cartApi.removeItem(itemId);
            }

            setCartItems((prev) => {
                const updated = { ...prev };
                if (updated[itemId] > 1) {
                    updated[itemId]--;
                } else {
                    delete updated[itemId];
                }
                return updated;
            });
        } catch (err) {
            console.error('Error removing from cart:', err);
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product.id === parseInt(item));
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const loginUser = async (email, password) => {
        try {
            const response = await userApi.login({ email, password });
            if (response.data.success) {
                const { token, userId } = response.data;
                localStorage.setItem('token', token);
                localStorage.setItem('userId', userId);
                setToken(token);
                setUserId(userId);
                await loadUserCart(userId);
                return response.data;
            }
        } catch (err) {
            console.error('Login error:', err);
            throw err;
        }
    };

    const registerUser = async (name, email, password, phone = '', address = '') => {
        try {
            const response = await userApi.register({
                name,
                email,
                password,
                phone,
                address
            });
            if (response.data.success) {
                const { token, userId } = response.data;
                localStorage.setItem('token', token);
                localStorage.setItem('userId', userId);
                setToken(token);
                setUserId(userId);
                await loadUserCart(userId);
                return response.data;
            }
        } catch (err) {
            console.error('Registration error:', err);
            throw err;
        }
    };

    const logoutUser = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setToken(null);
        setUserId(null);
        setCartItems({});
    };

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        userId,
        token,
        loading,
        loginUser,
        registerUser,
        logoutUser
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;