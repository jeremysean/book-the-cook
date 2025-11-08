import React, { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { services, sampleBookings } from "../data/dummyData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState(sampleBookings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem("user");
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      const existingUsers = await AsyncStorage.getItem("users");
      const users = existingUsers ? JSON.parse(existingUsers) : [];

      const userExists = users.find((u) => u.email === email);
      if (userExists) {
        throw new Error("Email already registered");
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      await AsyncStorage.setItem("users", JSON.stringify(users));

      const userSession = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      };
      await AsyncStorage.setItem("user", JSON.stringify(userSession));
      setUser(userSession);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const login = async (email, password) => {
    try {
      const existingUsers = await AsyncStorage.getItem("users");
      const users = existingUsers ? JSON.parse(existingUsers) : [];

      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        throw new Error("Invalid email or password");
      }

      const userSession = { id: user.id, name: user.name, email: user.email };
      await AsyncStorage.setItem("user", JSON.stringify(userSession));
      setUser(userSession);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("user");
      setUser(null);
    } catch (error) {
      console.error("Error logging out:", error);
      setUser(null);
    }
  };

  const addBooking = (bookingData) => {
    const service = services.find((s) => s.id === bookingData.serviceId);

    const newBooking = {
      id: Date.now(),
      serviceId: bookingData.serviceId,
      serviceName: service.shortName,
      date: bookingData.date,
      time: bookingData.time,
      partySize: bookingData.partySize,
      zone: bookingData.zone,
      seatNumber: bookingData.seatNumber,
      menuOrders: bookingData.menuOrders || [],
      status: "upcoming",
      notes: bookingData.notes || "",
      bookingDate: new Date().toISOString().split("T")[0],
      image: service.image,
    };

    setBookings((prevBookings) => [newBooking, ...prevBookings]);
    return newBooking;
  };

  const cancelBooking = (bookingId) => {
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: "cancelled" } : booking
      )
    );
  };

  const value = {
    user,
    bookings,
    loading,
    register,
    login,
    logout,
    addBooking,
    cancelBooking,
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
