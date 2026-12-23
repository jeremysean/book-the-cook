import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Platform,
  BackHandler,
  Animated,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const MultiStepBookingModal = ({ visible, onClose, service, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    partySize: "2",
    zone: "indoor",
    seatNumber: "",
    menuOrders: "",
    notes: "",
  });

  const slideAnim = useRef(new Animated.Value(0)).current;
  const backHandlerRef = useRef(null);

  useEffect(() => {
    if (visible) {
      setCurrentStep(1);
      Animated.spring(slideAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  useEffect(() => {
    if (visible && Platform.OS === 'android') {
      const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
        handleClose();
        return true;
      });
      backHandlerRef.current = backHandler;

      return () => {
        if (backHandlerRef.current) {
          backHandlerRef.current.remove();
        }
      };
    }
  }, [visible]);

  const handleClose = () => {
    setBookingData({
      date: "",
      time: "",
      partySize: "2",
      zone: "indoor",
      seatNumber: "",
      menuOrders: "",
      notes: "",
    });
    setCurrentStep(1);
    onClose();
  };

  const parseOperatingHours = () => {
    const hours = service?.operating_hours || service?.operatingHours || "10:00 - 22:00";
    const match = hours.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
    
    if (match) {
      const [, startHour, startMin, endHour, endMin] = match;
      return {
        start: parseInt(startHour) * 60 + parseInt(startMin),
        end: parseInt(endHour) * 60 + parseInt(endMin),
        display: hours
      };
    }
    
    return { start: 10 * 60, end: 22 * 60, display: "10:00 - 22:00" };
  };

  const validateDateTime = () => {
    if (!bookingData.date || !bookingData.time) {
      return { valid: false, message: "Please select date and time" };
    }

    // Parse date and time
    const selectedDate = new Date(bookingData.date + 'T00:00:00');
    const [hours, minutes] = bookingData.time.split(':').map(Number);
    const selectedDateTime = new Date(bookingData.date + 'T' + bookingData.time + ':00');
    
    const now = new Date();
    
    // Check if date is in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      return { valid: false, message: "Cannot book for past dates" };
    }

    // Check if same day and time is in the past
    if (selectedDate.getTime() === today.getTime()) {
      if (selectedDateTime <= now) {
        return { valid: false, message: "Cannot book for past time today" };
      }
    }

    // Validate against operating hours
    const operatingHours = parseOperatingHours();
    const selectedMinutes = hours * 60 + minutes;

    if (selectedMinutes < operatingHours.start || selectedMinutes > operatingHours.end) {
      return { 
        valid: false, 
        message: `Restaurant operates from ${operatingHours.display}. Please select a time within operating hours.` 
      };
    }

    return { valid: true, message: "" };
  };

  const handleNext = () => {
    if (currentStep === 1) {
      const validation = validateDateTime();
      if (!validation.valid) {
        Alert.alert("Invalid Date/Time", validation.message);
        return;
      }
    }

    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      Animated.spring(slideAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const validation = validateDateTime();
    if (!validation.valid) {
      Alert.alert("Invalid Date/Time", validation.message);
      return;
    }

    const finalBookingData = {
      serviceId: service.id,
      serviceName: service.short_name || service.shortName || service.name,
      ...bookingData,
    };
    onSubmit(finalBookingData);
    handleClose();
  };

  const updateField = (field, value) => {
    setBookingData({ ...bookingData, [field]: value });
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return bookingData.date && bookingData.time && bookingData.partySize;
      case 2:
        return bookingData.zone;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[1, 2, 3].map((step) => (
        <View key={step} style={styles.stepContainer}>
          <View
            style={[
              styles.stepCircle,
              currentStep >= step && styles.stepCircleActive,
            ]}
          >
            <Text
              style={[
                styles.stepNumber,
                currentStep >= step && styles.stepNumberActive,
              ]}
            >
              {step}
            </Text>
          </View>
          {step < 3 && (
            <View
              style={[
                styles.stepLine,
                currentStep > step && styles.stepLineActive,
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );

  const renderOperatingHoursInfo = () => {
    const hours = parseOperatingHours();
    return (
      <View style={styles.infoCard}>
        <Ionicons name="time-outline" size={16} color="#e74c3c" />
        <Text style={styles.infoText}>
          Operating Hours: {hours.display}
        </Text>
      </View>
    );
  };

  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Basic Information</Text>
      
      {renderOperatingHoursInfo()}

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Date</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          value={bookingData.date}
          onChangeText={(value) => updateField("date", value)}
        />
        <Text style={styles.helperText}>
          Select a date from today onwards
        </Text>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Time</Text>
        <TextInput
          style={styles.input}
          placeholder="HH:MM (e.g., 19:00)"
          value={bookingData.time}
          onChangeText={(value) => updateField("time", value)}
        />
        <Text style={styles.helperText}>
          Must be within operating hours
        </Text>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Party Size</Text>
        <TextInput
          style={styles.input}
          placeholder="Number of guests"
          keyboardType="numeric"
          value={bookingData.partySize}
          onChangeText={(value) => updateField("partySize", value)}
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Seating Preferences</Text>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Zone</Text>
        <View style={styles.optionsRow}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              bookingData.zone === "indoor" && styles.optionButtonActive,
            ]}
            onPress={() => updateField("zone", "indoor")}
          >
            <Text
              style={[
                styles.optionButtonText,
                bookingData.zone === "indoor" && styles.optionButtonTextActive,
              ]}
            >
              Indoor
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.optionButton,
              bookingData.zone === "outdoor" && styles.optionButtonActive,
            ]}
            onPress={() => updateField("zone", "outdoor")}
          >
            <Text
              style={[
                styles.optionButtonText,
                bookingData.zone === "outdoor" && styles.optionButtonTextActive,
              ]}
            >
              Outdoor
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Seat Number (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., A12"
          value={bookingData.seatNumber}
          onChangeText={(value) => updateField("seatNumber", value)}
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Additional Details</Text>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Menu Orders (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Any specific dishes you'd like to pre-order?"
          value={bookingData.menuOrders}
          onChangeText={(value) => updateField("menuOrders", value)}
          multiline
          numberOfLines={3}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Special Notes (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Any special requests or dietary requirements?"
          value={bookingData.notes}
          onChangeText={(value) => updateField("notes", value)}
          multiline
          numberOfLines={3}
        />
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Book a Table</Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#1a1a1a" />
            </TouchableOpacity>
          </View>

          {renderStepIndicator()}

          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
          </ScrollView>

          <View style={styles.modalFooter}>
            {currentStep > 1 && (
              <TouchableOpacity
                style={styles.backButton}
                onPress={handleBack}
              >
                <Text style={styles.backButtonText}>Back</Text>
              </TouchableOpacity>
            )}
            {currentStep < 3 ? (
              <TouchableOpacity
                style={[
                  styles.nextButton,
                  !isStepValid() && styles.nextButtonDisabled,
                ]}
                onPress={handleNext}
                disabled={!isStepValid()}
              >
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit}
              >
                <Text style={styles.submitButtonText}>Confirm Booking</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  closeButton: {
    padding: 4,
  },
  stepIndicator: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  stepContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  stepCircleActive: {
    backgroundColor: "#e74c3c",
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#999",
  },
  stepNumberActive: {
    color: "#fff",
  },
  stepLine: {
    width: 60,
    height: 2,
    backgroundColor: "#f0f0f0",
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: "#e74c3c",
  },
  scrollView: {
    maxHeight: 400,
  },
  stepContent: {
    padding: 20,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 20,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3cd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: "#856404",
    fontWeight: "500",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: "#1a1a1a",
  },
  helperText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  optionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  optionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    alignItems: "center",
  },
  optionButtonActive: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  optionButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#666",
  },
  optionButtonTextActive: {
    color: "#fff",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  backButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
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
    flex: 2,
    backgroundColor: "#e74c3c",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  nextButtonDisabled: {
    backgroundColor: "#ccc",
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  submitButton: {
    flex: 1,
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default MultiStepBookingModal;