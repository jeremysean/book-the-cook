import AsyncStorage from "@react-native-async-storage/async-storage";

// Change this to your computer's IP address when testing on physical device
// Use 'localhost' only for iOS simulator or Android emulator
const API_URL = "http://10.41.114.49:5000/api";
// For physical device testing, use: const API_URL = 'http://YOUR_IP_ADDRESS:5000/api';
// Example: const API_URL = 'http://192.168.1.100:5000/api';

// Helper function to get auth token
const getToken = async () => {
  try {
    const token = await AsyncStorage.getItem("token");
    return token;
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
};

// Helper function to make authenticated requests
const authenticatedRequest = async (endpoint, options = {}) => {
  const token = await getToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "An error occurred");
  }

  return data;
};

// Authentication API calls
export const authAPI = {
  register: async (name, email, password) => {
    try {
      const data = await authenticatedRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      // Store token and user data
      if (data.success) {
        await AsyncStorage.setItem("token", data.data.token);
        await AsyncStorage.setItem("user", JSON.stringify(data.data.user));
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  login: async (email, password) => {
    try {
      const data = await authenticatedRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      // Store token and user data
      if (data.success) {
        await AsyncStorage.setItem("token", data.data.token);
        await AsyncStorage.setItem("user", JSON.stringify(data.data.user));
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("user");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  },

  getMe: async () => {
    try {
      const data = await authenticatedRequest("/auth/me");
      return data;
    } catch (error) {
      throw error;
    }
  },
};

// Services/Restaurants API calls
export const servicesAPI = {
  getAll: async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = queryString ? `/services?${queryString}` : "/services";
      const data = await authenticatedRequest(endpoint);
      return data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const data = await authenticatedRequest(`/services/${id}`);
      return data;
    } catch (error) {
      throw error;
    }
  },

  getCuisines: async () => {
    try {
      const data = await authenticatedRequest("/services/cuisines");
      return data;
    } catch (error) {
      throw error;
    }
  },
};

// Bookings API calls
export const bookingsAPI = {
  create: async (bookingData) => {
    try {
      const data = await authenticatedRequest("/bookings", {
        method: "POST",
        body: JSON.stringify({
          serviceId: bookingData.serviceId,
          date: bookingData.date,
          time: bookingData.time,
          partySize: bookingData.partySize,
          zone: bookingData.zone,
          seatNumber: bookingData.seatNumber,
          menuOrders: bookingData.menuOrders,
          notes: bookingData.notes,
        }),
      });
      return data;
    } catch (error) {
      throw error;
    }
  },

  getAll: async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = queryString ? `/bookings?${queryString}` : "/bookings";
      const data = await authenticatedRequest(endpoint);
      return data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const data = await authenticatedRequest(`/bookings/${id}`);
      return data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id, updateData) => {
    try {
      const data = await authenticatedRequest(`/bookings/${id}`, {
        method: "PUT",
        body: JSON.stringify(updateData),
      });
      return data;
    } catch (error) {
      throw error;
    }
  },

  cancel: async (id) => {
    try {
      const data = await authenticatedRequest(`/bookings/${id}/cancel`, {
        method: "PUT",
      });
      return data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const data = await authenticatedRequest(`/bookings/${id}`, {
        method: "DELETE",
      });
      return data;
    } catch (error) {
      throw error;
    }
  },
};

export default {
  auth: authAPI,
  services: servicesAPI,
  bookings: bookingsAPI,
};
