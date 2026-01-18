import { useState, useCallback } from 'react';
import { orderApi, userApi } from '../api/apiClient';

export const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getUserOrders = useCallback(async (userId) => {
    try {
      setLoading(true);
      const response = await orderApi.getUserOrders(userId);
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const placeOrder = useCallback(async (orderData) => {
    try {
      setLoading(true);
      const response = await orderApi.placeOrder(orderData);
      if (response.data.success) {
        return response.data;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { orders, loading, error, getUserOrders, placeOrder };
};

export const useUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getProfile = useCallback(async (userId) => {
    try {
      setLoading(true);
      const response = await userApi.getProfile(userId);
      if (response.data.success) {
        setUser(response.data.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (userId, userData) => {
    try {
      setLoading(true);
      const response = await userApi.updateProfile(userId, userData);
      if (response.data.success) {
        // Refresh user data
        const updatedResponse = await userApi.getProfile(userId);
        if (updatedResponse.data.success) {
          setUser(updatedResponse.data.data);
        }
        return response.data;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { user, loading, error, getProfile, updateProfile };
};
