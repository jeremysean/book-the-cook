import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  Alert,
} from "react-native";
import Modal from "react-native-modal";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  zones,
  timeSlots,
  partySizes,
  dummySeats,
  menuItems,
} from "../data/dummyData";

const BookingModal = ({ visible, onClose, service, onSubmit }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPartySize, setSelectedPartySize] = useState(null);
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [menuOrders, setMenuOrders] = useState({});
  const [notes, setNotes] = useState("");

  const handleDateChange = (event, date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (date) {
      setSelectedDate(date);
    }
  };

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const handleSubmit = () => {
    if (!selectedTime) {
      Alert.alert("Error", "Please select a time slot");
      return;
    }
    if (!selectedPartySize) {
      Alert.alert("Error", "Please select party size");
      return;
    }
    if (!selectedZone) {
      Alert.alert("Error", "Please select a zone");
      return;
    }
    if (!selectedSeat) {
      Alert.alert("Error", "Please select a seat");
      return;
    }

    const orderedMenu = Object.entries(menuOrders)
      .filter(([_, qty]) => qty > 0)
      .map(([menuId, quantity]) => {
        const item = menuItems.find((m) => m.id === parseInt(menuId));
        return { ...item, quantity };
      });

    const bookingData = {
      serviceId: service.id,
      date: formatDate(selectedDate),
      time: selectedTime,
      partySize: selectedPartySize,
      zone: selectedZone,
      seatNumber: selectedSeat,
      menuOrders: orderedMenu,
      notes: notes.trim(),
    };

    onSubmit(bookingData);
    resetForm();
  };

  const resetForm = () => {
    setSelectedDate(new Date());
    setSelectedTime("");
    setSelectedPartySize(null);
    setSelectedZone(null);
    setSelectedSeat(null);
    setMenuOrders({});
    setNotes("");
  };

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      style={styles.modal}
      propagateSwipe
    >
      <View style={styles.container}>
        <View style={styles.handle} />

        <Text style={styles.title}>Book a Table</Text>
        <Text style={styles.subtitle}>{service?.shortName}</Text>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.label}>Select Date</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.dateButtonText}>
                📅 {formatDate(selectedDate)}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="default"
                onChange={handleDateChange}
                minimumDate={new Date()}
              />
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Select Time</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.timeSlotContainer}>
                {timeSlots.map((slot) => (
                  <TouchableOpacity
                    key={slot}
                    style={[
                      styles.timeSlot,
                      selectedTime === slot && styles.timeSlotSelected,
                    ]}
                    onPress={() => setSelectedTime(slot)}
                  >
                    <Text
                      style={[
                        styles.timeSlotText,
                        selectedTime === slot && styles.timeSlotTextSelected,
                      ]}
                    >
                      {slot}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Party Size</Text>
            <View style={styles.partySizeContainer}>
              {partySizes.map((size) => (
                <TouchableOpacity
                  key={size.value}
                  style={[
                    styles.partySize,
                    selectedPartySize === size.value &&
                      styles.partySizeSelected,
                  ]}
                  onPress={() => setSelectedPartySize(size.value)}
                >
                  <Text
                    style={[
                      styles.partySizeText,
                      selectedPartySize === size.value &&
                        styles.partySizeTextSelected,
                    ]}
                  >
                    {size.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Select Zone</Text>
            <View style={styles.zoneContainer}>
              {zones.map((zone) => (
                <TouchableOpacity
                  key={zone.id}
                  style={[
                    styles.zone,
                    selectedZone === zone.name && styles.zoneSelected,
                  ]}
                  onPress={() => {
                    setSelectedZone(zone.name);
                    setSelectedSeat(null);
                  }}
                >
                  <Text style={styles.zoneIcon}>{zone.icon}</Text>
                  <Text
                    style={[
                      styles.zoneName,
                      selectedZone === zone.name && styles.zoneNameSelected,
                    ]}
                  >
                    {zone.name}
                  </Text>
                  <Text style={styles.zoneDescription}>{zone.description}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {selectedZone && selectedPartySize && (
            <View style={styles.section}>
              <Text style={styles.label}>Select Seat</Text>
              <View style={styles.seatContainer}>
                {dummySeats
                  .filter(
                    (seat) =>
                      seat.zone === selectedZone &&
                      seat.capacity >= selectedPartySize
                  )
                  .map((seat) => (
                    <TouchableOpacity
                      key={seat.id}
                      style={[
                        styles.seatButton,
                        !seat.available && styles.seatUnavailable,
                        selectedSeat === seat.number && styles.seatSelected,
                      ]}
                      onPress={() =>
                        seat.available && setSelectedSeat(seat.number)
                      }
                      disabled={!seat.available}
                    >
                      <Text
                        style={[
                          styles.seatNumber,
                          !seat.available && styles.seatNumberUnavailable,
                          selectedSeat === seat.number &&
                            styles.seatNumberSelected,
                        ]}
                      >
                        {seat.number}
                      </Text>
                      <Text style={styles.seatCapacity}>
                        {seat.capacity} pax
                      </Text>
                    </TouchableOpacity>
                  ))}
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.label}>Pre-order Menu (Optional)</Text>
            <Text style={styles.sublabel}>Order for each guest attending</Text>
            <View style={styles.menuContainer}>
              {menuItems.map((item) => (
                <View key={item.id} style={styles.menuItem}>
                  <View style={styles.menuInfo}>
                    <Text style={styles.menuName}>{item.name}</Text>
                    <Text style={styles.menuCategory}>{item.category}</Text>
                    <Text style={styles.menuPrice}>
                      Rp {item.price.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.quantityControl}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => {
                        const current = menuOrders[item.id] || 0;
                        if (current > 0) {
                          setMenuOrders({
                            ...menuOrders,
                            [item.id]: current - 1,
                          });
                        }
                      }}
                    >
                      <Text style={styles.quantityButtonText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>
                      {menuOrders[item.id] || 0}
                    </Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => {
                        const current = menuOrders[item.id] || 0;
                        if (selectedPartySize && current < selectedPartySize) {
                          setMenuOrders({
                            ...menuOrders,
                            [item.id]: current + 1,
                          });
                        } else if (!selectedPartySize) {
                          Alert.alert(
                            "Notice",
                            "Please select party size first"
                          );
                        } else {
                          Alert.alert(
                            "Notice",
                            `Maximum ${selectedPartySize} items per menu`
                          );
                        }
                      }}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Special Notes (Optional)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Any special requests or dietary restrictions..."
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.submitButtonText}>Confirm Booking</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    maxHeight: "90%",
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#ddd",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  scrollView: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  dateButton: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  dateButtonText: {
    fontSize: 16,
    color: "#1a1a1a",
    textAlign: "center",
  },
  timeSlotContainer: {
    flexDirection: "row",
    gap: 8,
  },
  timeSlot: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  timeSlotSelected: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  timeSlotText: {
    fontSize: 14,
    color: "#666",
  },
  timeSlotTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  partySizeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  partySize: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  partySizeSelected: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  partySizeText: {
    fontSize: 14,
    color: "#666",
  },
  partySizeTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  zoneContainer: {
    gap: 12,
  },
  zone: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  zoneSelected: {
    backgroundColor: "#e74c3c20",
    borderColor: "#e74c3c",
  },
  zoneIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  zoneName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  zoneNameSelected: {
    color: "#e74c3c",
  },
  zoneDescription: {
    fontSize: 13,
    color: "#666",
  },
  notesInput: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: "#1a1a1a",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    minHeight: 100,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
    marginBottom: 32,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    textAlign: "center",
  },
  submitButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#e74c3c",
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
  seatContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  seatButton: {
    width: 70,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    alignItems: "center",
  },
  seatUnavailable: {
    backgroundColor: "#f5f5f5",
    borderColor: "#ddd",
    opacity: 0.5,
  },
  seatSelected: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  seatNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  seatNumberUnavailable: {
    color: "#999",
  },
  seatNumberSelected: {
    color: "#fff",
  },
  seatCapacity: {
    fontSize: 11,
    color: "#666",
  },
  sublabel: {
    fontSize: 13,
    color: "#666",
    marginBottom: 12,
  },
  menuContainer: {
    gap: 12,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  menuInfo: {
    flex: 1,
  },
  menuName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  menuCategory: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  menuPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e74c3c",
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e74c3c",
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    minWidth: 24,
    textAlign: "center",
  },
});

export default BookingModal;
