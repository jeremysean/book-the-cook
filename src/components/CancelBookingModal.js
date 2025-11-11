import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CancelBookingModal = ({
  visible,
  onClose,
  onConfirm,
  bookingDetails,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.container}>
            <View style={styles.iconContainer}>
              <Ionicons name="alert-circle-outline" size={64} color="#e74c3c" />
            </View>

            <Text style={styles.title}>Cancel Booking?</Text>
            <Text style={styles.message}>
              Are you sure you want to cancel your reservation?
            </Text>

            {bookingDetails && (
              <View style={styles.detailsCard}>
                <View style={styles.detailRow}>
                  <Ionicons name="restaurant-outline" size={16} color="#666" />
                  <Text style={styles.detailText}>
                    {" "}
                    {bookingDetails.serviceName}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="calendar-outline" size={16} color="#666" />
                  <Text style={styles.detailText}>
                    {" "}
                    {bookingDetails.date} at {bookingDetails.time}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="people-outline" size={16} color="#666" />
                  <Text style={styles.detailText}>
                    {" "}
                    {bookingDetails.partySize} people
                  </Text>
                </View>
              </View>
            )}

            <Text style={styles.warningText}>This action cannot be undone</Text>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.keepButton} onPress={onClose}>
                <Text style={styles.keepButtonText}>Keep Booking</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton} onPress={onConfirm}>
                <Text style={styles.cancelButtonText}>Yes, Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    width: "100%",
    maxWidth: 400,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#ffebee",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 20,
  },
  detailsCard: {
    width: "100%",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: "#1a1a1a",
    flex: 1,
  },
  warningText: {
    fontSize: 13,
    color: "#e74c3c",
    fontWeight: "500",
    marginBottom: 24,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  keepButton: {
    flex: 1,
    backgroundColor: "#e74c3c",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  keepButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  cancelButtonText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CancelBookingModal;
