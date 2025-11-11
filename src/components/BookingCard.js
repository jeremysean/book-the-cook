import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";
import CancelBookingModal from "./CancelBookingModal";

const BookingCard = ({ booking }) => {
  const { cancelBooking } = useApp();
  const [cancelModalVisible, setCancelModalVisible] = useState(false);

  const handleCancelBooking = () => {
    setCancelModalVisible(true);
  };

  const confirmCancelBooking = () => {
    cancelBooking(booking.id);
    setCancelModalVisible(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "upcoming":
        return "#27ae60";
      case "completed":
        return "#95a5a6";
      case "cancelled":
        return "#e74c3c";
      default:
        return "#95a5a6";
    }
  };

  const getStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getProgressWidth = (status) => {
    switch (status) {
      case "upcoming":
        return "33%";
      case "completed":
        return "100%";
      case "cancelled":
        return "100%";
      default:
        return "0%";
    }
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: booking.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.serviceName} numberOfLines={1}>
            {booking.serviceName}
          </Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(booking.status) + "20" },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: getStatusColor(booking.status) },
              ]}
            >
              {getStatusText(booking.status)}
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <Ionicons
            name="calendar-outline"
            size={16}
            color="#e74c3c"
            style={styles.icon}
          />
          <Text style={styles.detailText}>{booking.date}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons
            name="time-outline"
            size={16}
            color="#e74c3c"
            style={styles.icon}
          />
          <Text style={styles.detailText}>{booking.time}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons
            name="people-outline"
            size={16}
            color="#e74c3c"
            style={styles.icon}
          />
          <Text style={styles.detailText}>{booking.partySize} people</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons
            name="location-outline"
            size={16}
            color="#e74c3c"
            style={styles.icon}
          />
          <Text style={styles.detailText}>{booking.zone}</Text>
        </View>

        {booking.seatNumber && (
          <View style={styles.detailRow}>
            <Ionicons
              name="restaurant-outline"
              size={16}
              color="#e74c3c"
              style={styles.icon}
            />
            <Text style={styles.detailText}>Table {booking.seatNumber}</Text>
          </View>
        )}

        {booking.menuOrders && booking.menuOrders.length > 0 && (
          <View style={styles.menuOrdersContainer}>
            <Text style={styles.menuOrdersLabel}>Pre-ordered Menu:</Text>
            {booking.menuOrders.map((order, index) => (
              <Text key={index} style={styles.menuOrderText}>
                • {order.name} x{order.quantity}
              </Text>
            ))}
          </View>
        )}

        {booking.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.notesLabel}>Notes:</Text>
            <Text style={styles.notesText}>{booking.notes}</Text>
          </View>
        )}

        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressBar,
                {
                  width: getProgressWidth(booking.status),
                  backgroundColor: getStatusColor(booking.status),
                },
              ]}
            />
          </View>
          <Text style={styles.progressLabel}>
            {booking.status === "upcoming" && "Reservation Confirmed"}
            {booking.status === "completed" && "Completed"}
            {booking.status === "cancelled" && "Cancelled"}
          </Text>
        </View>

        {booking.status === "upcoming" && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelBooking}
          >
            <Text style={styles.cancelButtonText}>Cancel Booking</Text>
          </TouchableOpacity>
        )}
      </View>

      <CancelBookingModal
        visible={cancelModalVisible}
        onClose={() => setCancelModalVisible(false)}
        onConfirm={confirmCancelBooking}
        bookingDetails={booking}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 140,
    backgroundColor: "#f0f0f0",
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    marginRight: 8,
    width: 20,
  },
  detailText: {
    fontSize: 14,
    color: "#666",
  },
  notesContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: "#1a1a1a",
    lineHeight: 20,
  },
  progressContainer: {
    marginTop: 16,
  },
  progressBackground: {
    height: 6,
    backgroundColor: "#f0f0f0",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 3,
  },
  progressLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 6,
    textAlign: "center",
  },
  menuOrdersContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#f0f7ff",
    borderRadius: 8,
  },
  menuOrdersLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0066cc",
    marginBottom: 6,
  },
  menuOrderText: {
    fontSize: 13,
    color: "#1a1a1a",
    marginBottom: 3,
  },
  cancelButton: {
    marginTop: 12,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e74c3c",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e74c3c",
  },
});

export default BookingCard;
