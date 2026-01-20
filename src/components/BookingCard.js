import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const BookingCard = ({ booking, onCancel, onDelete }) => {
  // Safe access to properties with fallbacks
  const serviceName =
    booking?.service_name || booking?.serviceName || "Restaurant";
  const bookingDate =
    booking?.booking_date || booking?.bookingDate || booking?.date || "";
  const bookingTime =
    booking?.booking_time || booking?.bookingTime || booking?.time || "";
  const partySize = booking?.party_size || booking?.partySize || 1;
  const status = booking?.status || "upcoming";

  const handleCancel = () => {
    Alert.alert(
      "Cancel Booking",
      `Are you sure you want to cancel your booking at ${serviceName}?`,
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes, Cancel",
          style: "destructive",
          onPress: () => onCancel(booking.id),
        },
      ],
    );
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Booking",
      "Are you sure you want to delete this booking? This action cannot be undone.",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes, Delete",
          style: "destructive",
          onPress: () => onDelete(booking.id),
        },
      ],
    );
  };

  const getStatusColor = () => {
    switch (status) {
      case "upcoming":
        return "#4CAF50";
      case "completed":
        return "#2196F3";
      case "cancelled":
        return "#f44336";
      default:
        return "#999";
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "upcoming":
        return "time-outline";
      case "completed":
        return "checkmark-circle-outline";
      case "cancelled":
        return "close-circle-outline";
      default:
        return "information-circle-outline";
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.restaurantName} numberOfLines={1}>
            {serviceName}
          </Text>
          <View
            style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}
          >
            <Ionicons
              name={getStatusIcon()}
              size={14}
              color="#fff"
              style={styles.statusIcon}
            />
            <Text style={styles.statusText}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={18} color="#666" />
          <Text style={styles.detailText}>{bookingDate}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="time-outline" size={18} color="#666" />
          <Text style={styles.detailText}>{bookingTime}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="people-outline" size={18} color="#666" />
          <Text style={styles.detailText}>
            {partySize} {partySize === 1 ? "person" : "people"}
          </Text>
        </View>
      </View>

      {status === "upcoming" && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancel Booking</Text>
          </TouchableOpacity>
        </View>
      )}

      {(status === "cancelled" || status === "completed") && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={16} color="#f44336" />
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusIcon: {
    marginRight: 4,
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
  },
  details: {
    padding: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  detailText: {
    fontSize: 15,
    color: "#1a1a1a",
  },
  actions: {
    padding: 16,
    paddingTop: 0,
  },
  cancelButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e74c3c",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#e74c3c",
    fontSize: 15,
    fontWeight: "600",
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
  },
  deleteButtonText: {
    color: "#f44336",
    fontSize: 15,
    fontWeight: "500",
  },
});

export default BookingCard;
