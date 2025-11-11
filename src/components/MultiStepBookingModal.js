import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
} from "react-native";
import Modal from "react-native-modal";
import { menuItems } from "../data/dummyData";
import CustomCalendar from "./CustomCalendar";
import VisualTableMap from "./VisualTableMap";

const { height } = Dimensions.get("window");

const MultiStepBookingModal = ({ visible, onClose, service, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPartySize, setSelectedPartySize] = useState(2);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [menuOrders, setMenuOrders] = useState({});
  const [notes, setNotes] = useState("");

  const totalSteps = 4;
  const availableSeats = restaurantSeats[service?.id] || [];

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 11; hour <= 21; hour++) {
      slots.push(`${hour.toString().padStart(2, "0")}:00`);
      if (hour < 21) {
        slots.push(`${hour.toString().padStart(2, "0")}:30`);
      }
    }
    return slots;
  };

  const allTimeSlots = generateTimeSlots();

  const handleNext = () => {
    if (currentStep === 1) {
      if (!selectedDate || !selectedTime || !selectedPartySize) {
        Alert.alert("Error", "Please select date, time, and party size");
        return;
      }
      const suitable = availableSeats.filter(
        (s) => s.capacity >= selectedPartySize && s.available
      );
      if (suitable.length === 0) {
        Alert.alert(
          "Sorry",
          "No available tables for this date/time and party size combination. Please try different options."
        );
        return;
      }
    } else if (currentStep === 2) {
      if (!selectedSeat) {
        Alert.alert("Error", "Please select a table");
        return;
      }
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const orderedMenu = Object.entries(menuOrders)
      .filter(([_, qty]) => qty > 0)
      .map(([menuId, quantity]) => {
        const item = menuItems.find((m) => m.id === parseInt(menuId));
        return { ...item, quantity };
      });

    const selectedSeatObj = availableSeats.find(
      (s) => s.number === selectedSeat
    );

    const bookingData = {
      serviceId: service.id,
      date: formatDate(selectedDate),
      time: selectedTime,
      partySize: selectedPartySize,
      zone: selectedSeatObj?.zone || "Indoor",
      seatNumber: selectedSeat,
      menuOrders: orderedMenu,
      notes: notes.trim(),
    };

    onSubmit(bookingData);
    resetForm();
  };

  const resetForm = () => {
    setCurrentStep(1);
    setSelectedDate(new Date());
    setSelectedTime("");
    setSelectedPartySize(2);
    setSelectedSeat(null);
    setMenuOrders({});
    setNotes("");
  };

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      {[1, 2, 3, 4].map((step) => (
        <View key={step} style={styles.progressItem}>
          <View
            style={[
              styles.progressDot,
              step <= currentStep && styles.progressDotActive,
            ]}
          >
            {step < currentStep ? (
              <Text style={styles.progressCheck}>✓</Text>
            ) : (
              <Text
                style={[
                  styles.progressNumber,
                  step <= currentStep && styles.progressNumberActive,
                ]}
              >
                {step}
              </Text>
            )}
          </View>
          {step < 4 && (
            <View
              style={[
                styles.progressLine,
                step < currentStep && styles.progressLineActive,
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );

  const renderStepTitle = () => {
    const titles = ["Date & Time", "Select Table", "Pre-order Menu", "Review"];
    return (
      <View style={styles.stepHeader}>
        <Text style={styles.stepTitle}>{titles[currentStep - 1]}</Text>
        <Text style={styles.stepSubtitle}>
          Step {currentStep} of {totalSteps}
        </Text>
      </View>
    );
  };

  const renderStep1 = () => (
    <ScrollView style={styles.stepContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.label}>Select Date</Text>
        <CustomCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Select Time</Text>
        <View style={styles.timeGrid}>
          {allTimeSlots.map((slot) => (
            <TouchableOpacity
              key={slot}
              style={[
                styles.timeSlotCompact,
                selectedTime === slot && styles.timeSlotCompactSelected,
              ]}
              onPress={() => setSelectedTime(slot)}
            >
              <Text
                style={[
                  styles.timeSlotTextCompact,
                  selectedTime === slot && styles.timeSlotTextCompactSelected,
                ]}
              >
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Party Size</Text>
        <View style={styles.partySizeCounter}>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() =>
              selectedPartySize > 1 &&
              setSelectedPartySize(selectedPartySize - 1)
            }
            disabled={selectedPartySize <= 1}
          >
            <Text style={styles.counterButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.counterValue}>
            {selectedPartySize} {selectedPartySize === 1 ? "Guest" : "Guests"}
          </Text>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() =>
              selectedPartySize < 10 &&
              setSelectedPartySize(selectedPartySize + 1)
            }
            disabled={selectedPartySize >= 10}
          >
            <Text style={styles.counterButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );

  const renderStep2 = () => (
    <ScrollView style={styles.stepContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.label}>Select Your Table</Text>
        <Text style={styles.sublabel}>
          Choose a table that fits your party of {selectedPartySize}
        </Text>
        <VisualTableMap
          restaurantId={service?.id}
          selectedSeat={selectedSeat}
          onSeatSelect={setSelectedSeat}
          partySize={selectedPartySize}
          availableSeats={availableSeats}
        />
      </View>
    </ScrollView>
  );

  const renderStep3 = () => (
    <ScrollView style={styles.stepContent} showsVerticalScrollIndicator={false}>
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
                      setMenuOrders({ ...menuOrders, [item.id]: current - 1 });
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
                      setMenuOrders({ ...menuOrders, [item.id]: current + 1 });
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
    </ScrollView>
  );

  const renderStep4 = () => {
    const selectedSeatObj = availableSeats.find(
      (s) => s.number === selectedSeat
    );

    return (
      <ScrollView
        style={styles.stepContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.label}>Booking Summary</Text>

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Restaurant</Text>
              <Text style={styles.summaryValue}>{service?.shortName}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Date</Text>
              <Text style={styles.summaryValue}>
                {formatDate(selectedDate)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Time</Text>
              <Text style={styles.summaryValue}>{selectedTime}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Party Size</Text>
              <Text style={styles.summaryValue}>
                {selectedPartySize}{" "}
                {selectedPartySize === 1 ? "guest" : "guests"}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Zone</Text>
              <Text style={styles.summaryValue}>
                {selectedSeatObj?.zone || "Indoor"}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Table</Text>
              <Text style={styles.summaryValue}>{selectedSeat}</Text>
            </View>
          </View>

          {Object.values(menuOrders).some((qty) => qty > 0) && (
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Pre-ordered Menu</Text>
              {menuItems
                .filter((item) => menuOrders[item.id] > 0)
                .map((item) => (
                  <View key={item.id} style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>
                      {item.name} x{menuOrders[item.id]}
                    </Text>
                    <Text style={styles.summaryValue}>
                      Rp {(item.price * menuOrders[item.id]).toLocaleString()}
                    </Text>
                  </View>
                ))}
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.label}>Special Notes (Optional)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Any special requests..."
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Book a Table</Text>
          <View style={styles.placeholder} />
        </View>

        {renderProgressBar()}
        {renderStepTitle()}

        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}

        <View style={styles.footer}>
          {currentStep > 1 && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.nextButton,
              currentStep === 1 && styles.nextButtonFull,
            ]}
            onPress={currentStep === totalSteps ? handleSubmit : handleNext}
          >
            <Text style={styles.nextButtonText}>
              {currentStep === totalSteps ? "Confirm Booking" : "Next"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const restaurantSeats = {
  1: [
    { id: 101, number: "A1", zone: "Indoor", capacity: 2, available: true },
    { id: 102, number: "A2", zone: "Indoor", capacity: 2, available: false },
    { id: 103, number: "A3", zone: "Indoor", capacity: 4, available: true },
    { id: 104, number: "A4", zone: "Indoor", capacity: 4, available: true },
    { id: 105, number: "B1", zone: "Window", capacity: 2, available: true },
    { id: 106, number: "B2", zone: "Window", capacity: 2, available: true },
    { id: 107, number: "B3", zone: "Window", capacity: 4, available: false },
    { id: 108, number: "C1", zone: "Bar", capacity: 2, available: true },
    { id: 109, number: "C2", zone: "Bar", capacity: 2, available: false },
    { id: 110, number: "C3", zone: "Bar", capacity: 4, available: true },
  ],
  2: [
    { id: 201, number: "T1", zone: "Indoor", capacity: 2, available: true },
    { id: 202, number: "T2", zone: "Indoor", capacity: 4, available: true },
    { id: 203, number: "T3", zone: "Indoor", capacity: 4, available: false },
    { id: 204, number: "T4", zone: "Indoor", capacity: 6, available: true },
    { id: 205, number: "O1", zone: "Outdoor", capacity: 2, available: true },
    { id: 206, number: "O2", zone: "Outdoor", capacity: 4, available: true },
    { id: 207, number: "O3", zone: "Outdoor", capacity: 4, available: false },
    { id: 208, number: "W1", zone: "Window", capacity: 2, available: true },
    { id: 209, number: "W2", zone: "Window", capacity: 2, available: true },
  ],
  3: [
    { id: 301, number: "I1", zone: "Indoor", capacity: 2, available: true },
    { id: 302, number: "I2", zone: "Indoor", capacity: 2, available: true },
    { id: 303, number: "I3", zone: "Indoor", capacity: 4, available: false },
    { id: 304, number: "I4", zone: "Indoor", capacity: 4, available: true },
    { id: 305, number: "I5", zone: "Indoor", capacity: 6, available: true },
    { id: 306, number: "O1", zone: "Outdoor", capacity: 2, available: true },
    { id: 307, number: "O2", zone: "Outdoor", capacity: 4, available: true },
    { id: 308, number: "O3", zone: "Outdoor", capacity: 6, available: false },
  ],
  4: [
    { id: 401, number: "M1", zone: "Indoor", capacity: 2, available: true },
    { id: 402, number: "M2", zone: "Indoor", capacity: 4, available: true },
    { id: 403, number: "M3", zone: "Indoor", capacity: 4, available: false },
    { id: 404, number: "M4", zone: "Indoor", capacity: 6, available: true },
    { id: 405, number: "G1", zone: "Outdoor", capacity: 2, available: true },
    { id: 406, number: "G2", zone: "Outdoor", capacity: 4, available: true },
    { id: 407, number: "G3", zone: "Outdoor", capacity: 6, available: false },
    { id: 408, number: "W1", zone: "Window", capacity: 2, available: true },
    { id: 409, number: "W2", zone: "Window", capacity: 4, available: true },
  ],
  5: [
    { id: 501, number: "B1", zone: "Indoor", capacity: 2, available: true },
    { id: 502, number: "B2", zone: "Indoor", capacity: 2, available: false },
    { id: 503, number: "B3", zone: "Indoor", capacity: 4, available: true },
    { id: 504, number: "BA1", zone: "Bar", capacity: 2, available: true },
    { id: 505, number: "BA2", zone: "Bar", capacity: 2, available: true },
    { id: 506, number: "BA3", zone: "Bar", capacity: 2, available: false },
    { id: 507, number: "BA4", zone: "Bar", capacity: 4, available: true },
    { id: 508, number: "W1", zone: "Window", capacity: 2, available: true },
  ],
  6: [
    { id: 601, number: "G1", zone: "Indoor", capacity: 2, available: true },
    { id: 602, number: "G2", zone: "Indoor", capacity: 4, available: true },
    { id: 603, number: "G3", zone: "Indoor", capacity: 4, available: false },
    { id: 604, number: "G4", zone: "Indoor", capacity: 6, available: true },
    { id: 605, number: "OD1", zone: "Outdoor", capacity: 2, available: true },
    { id: 606, number: "OD2", zone: "Outdoor", capacity: 4, available: true },
    { id: 607, number: "OD3", zone: "Outdoor", capacity: 6, available: true },
    { id: 608, number: "OD4", zone: "Outdoor", capacity: 8, available: false },
  ],
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: height * 0.9,
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: {
    fontSize: 20,
    color: "#666",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  placeholder: {
    width: 32,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  progressItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  progressDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  progressDotActive: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  progressNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#999",
  },
  progressNumberActive: {
    color: "#fff",
  },
  progressCheck: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "700",
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#e0e0e0",
    marginHorizontal: 8,
  },
  progressLineActive: {
    backgroundColor: "#e74c3c",
  },
  stepHeader: {
    alignItems: "center",
    marginBottom: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  stepContent: {
    flex: 1,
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
  sublabel: {
    fontSize: 13,
    color: "#666",
    marginBottom: 12,
  },
  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  timeSlotCompact: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    minWidth: 70,
    alignItems: "center",
  },
  timeSlotCompactSelected: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  timeSlotTextCompact: {
    fontSize: 14,
    color: "#666",
  },
  timeSlotTextCompactSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  partySizeCounter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  counterButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#e74c3c",
    alignItems: "center",
    justifyContent: "center",
  },
  counterButtonText: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "600",
  },
  counterValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginHorizontal: 40,
    minWidth: 120,
    textAlign: "center",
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
  summaryCard: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#666",
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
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
  footer: {
    flexDirection: "row",
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  backButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
  },
  nextButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#e74c3c",
    alignItems: "center",
  },
  nextButtonFull: {
    flex: 2,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default MultiStepBookingModal;
