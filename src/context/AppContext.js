import React, { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAPI, servicesAPI, bookingsAPI } from "../services/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  // Load user data from AsyncStorage on app start
  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem("user");
      const token = await AsyncStorage.getItem("token");

      if (userData && token) {
        setUser(JSON.parse(userData));
        // Load services and bookings for authenticated user
        await fetchServices();
        await fetchBookings();
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all services/restaurants from backend
  const fetchServices = async (searchQuery = "") => {
    try {
      const params = {};
      if (searchQuery) {
        params.search = searchQuery;
      }

      const response = await servicesAPI.getAll(params);
      if (response.success) {
        setServices(response.data);
      }
      return response;
    } catch (error) {
      console.error("Error fetching services:", error);
      throw error;
    }
  };

  // Fetch user bookings from backend
  const fetchBookings = async (status = null) => {
    try {
      const params = {};
      if (status) {
        params.status = status;
      }

      const response = await bookingsAPI.getAll(params);
      if (response.success) {
        // Transform backend data to match frontend format
        const transformedBookings = response.data.map((booking) => ({
          id: booking.id,
          serviceId: booking.service_id,
          serviceName: booking.service_name,
          date: booking.booking_date,
          time: booking.booking_time,
          partySize: booking.party_size,
          zone: booking.zone,
          seatNumber: booking.seat_number,
          menuOrders: booking.menu_orders,
          status: booking.status,
          notes: booking.notes,
          bookingDate: booking.created_at.split("T")[0],
          image: booking.service_image,
        }));

        setBookings(transformedBookings);
      }
      return response;
    } catch (error) {
      console.error("Error fetching bookings:", error);
      throw error;
    }
  };

  // Register new user
  const register = async (name, email, password) => {
    try {
      const response = await authAPI.register(name, email, password);

      if (response.success) {
        setUser(response.data.user);
        await fetchServices();
        await fetchBookings();
        return { success: true };
      }

      return { success: false, error: response.error };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Login user
  const login = async (email, password) => {
    try {
      const response = await authAPI.login(email, password);

      if (response.success) {
        setUser(response.data.user);
        await fetchServices();
        await fetchBookings();
        return { success: true };
      }

      return { success: false, error: response.error };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Logout user
  const logout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      setBookings([]);
      setServices([]);
    } catch (error) {
      console.error("Error logging out:", error);
      setUser(null);
      setBookings([]);
      setServices([]);
    }
  };

  // Add new booking
  const addBooking = async (bookingData) => {
    try {
      const response = await bookingsAPI.create(bookingData);

      if (response.success) {
        // Transform backend response to frontend format
        const newBooking = {
          id: response.data.id,
          serviceId: response.data.service_id,
          serviceName: response.data.service_name,
          date: response.data.booking_date,
          time: response.data.booking_time,
          partySize: response.data.party_size,
          zone: response.data.zone,
          seatNumber: response.data.seat_number,
          menuOrders: response.data.menu_orders,
          status: response.data.status,
          notes: response.data.notes,
          bookingDate: response.data.created_at.split("T")[0],
          image: response.data.service_image,
        };

        // Add to local state
        setBookings((prevBookings) => [newBooking, ...prevBookings]);

        return newBooking;
      }

      throw new Error(response.error || "Failed to create booking");
    } catch (error) {
      console.error("Error creating booking:", error);
      throw error;
    }
  };

  // Cancel booking
  const cancelBooking = async (bookingId) => {
    try {
      const response = await bookingsAPI.cancel(bookingId);

      if (response.success) {
        // Update local state
        setBookings((prevBookings) =>
          prevBookings.map((booking) =>
            booking.id === bookingId
              ? { ...booking, status: "cancelled" }
              : booking,
          ),
        );
      }

      return response;
    } catch (error) {
      console.error("Error cancelling booking:", error);
      throw error;
    }
  };

  // Delete booking
  const deleteBooking = async (bookingId) => {
    try {
      const response = await bookingsAPI.delete(bookingId);

      if (response.success) {
        // Remove from local state
        setBookings((prevBookings) =>
          prevBookings.filter((booking) => booking.id !== bookingId),
        );
      }

      return response;
    } catch (error) {
      console.error("Error deleting booking:", error);
      throw error;
    }
  };

  // Get service by ID (with fresh data from backend)
  const getServiceById = async (id) => {
    try {
      const response = await servicesAPI.getById(id);
      if (response.success) {
        return response.data;
      }
      throw new Error(response.error || "Service not found");
    } catch (error) {
      console.error("Error getting service:", error);
      throw error;
    }
  };

  const value = {
    user,
    services,
    bookings,
    loading,
    register,
    login,
    logout,
    addBooking,
    cancelBooking,
    deleteBooking,
    fetchServices,
    fetchBookings,
    getServiceById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
