import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const IOSTimePicker = ({ selectedTime, onTimeSelect }) => {
  const hours = Array.from({ length: 12 }, (_, i) =>
    (i + 1).toString().padStart(2, "0"),
  );
  const minutes = ["00", "15", "30", "45"];
  const periods = ["AM", "PM"];

  const parseTime = (timeStr) => {
    if (!timeStr) return { hour: "11", minute: "00", period: "AM" };
    const [time, period] = timeStr.split(" ");
    const [hour, minute] = time.split(":");
    return { hour, minute, period: period || "AM" };
  };

  const { hour, minute, period } = parseTime(selectedTime);
  const [selectedHour, setSelectedHour] = useState(hour);
  const [selectedMinute, setSelectedMinute] = useState(minute);
  const [selectedPeriod, setSelectedPeriod] = useState(period);

  const updateTime = (newHour, newMinute, newPeriod) => {
    const formattedTime = `${newHour}:${newMinute} ${newPeriod}`;
    onTimeSelect(formattedTime);
  };

  const handleHourChange = (direction) => {
    const currentIndex = hours.indexOf(selectedHour);
    let newIndex =
      direction === "up"
        ? (currentIndex - 1 + hours.length) % hours.length
        : (currentIndex + 1) % hours.length;
    const newHour = hours[newIndex];
    setSelectedHour(newHour);
    updateTime(newHour, selectedMinute, selectedPeriod);
  };

  const handleMinuteChange = (direction) => {
    const currentIndex = minutes.indexOf(selectedMinute);
    let newIndex =
      direction === "up"
        ? (currentIndex - 1 + minutes.length) % minutes.length
        : (currentIndex + 1) % minutes.length;
    const newMinute = minutes[newIndex];
    setSelectedMinute(newMinute);
    updateTime(selectedHour, newMinute, selectedPeriod);
  };

  const handlePeriodChange = () => {
    const newPeriod = selectedPeriod === "AM" ? "PM" : "AM";
    setSelectedPeriod(newPeriod);
    updateTime(selectedHour, selectedMinute, newPeriod);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.selectTimeTitle}>Select Time</Text>

      <View style={styles.labelsRow}>
        <Text style={styles.labelText}>Hour</Text>
        <Text style={styles.labelText}>Minute</Text>
        <Text style={styles.labelText}>Period</Text>
      </View>

      <View style={styles.pickerRow}>
        {/* Hour Column */}
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => handleHourChange("up")}
          >
            <Ionicons name="chevron-up" size={24} color="#e74c3c" />
          </TouchableOpacity>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{selectedHour}</Text>
          </View>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => handleHourChange("down")}
          >
            <Ionicons name="chevron-down" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>

        <Text style={styles.separator}>:</Text>

        {/* Minute Column */}
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => handleMinuteChange("up")}
          >
            <Ionicons name="chevron-up" size={24} color="#e74c3c" />
          </TouchableOpacity>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{selectedMinute}</Text>
          </View>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => handleMinuteChange("down")}
          >
            <Ionicons name="chevron-down" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>

        {/* Period Column */}
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={handlePeriodChange}
          >
            <Ionicons name="chevron-up" size={24} color="#e74c3c" />
          </TouchableOpacity>
          <View style={styles.valueContainer}>
            <Text style={styles.valuePeriod}>{selectedPeriod}</Text>
          </View>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={handlePeriodChange}
          >
            <Ionicons name="chevron-down" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  selectTimeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
    textAlign: "center",
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  labelText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    width: 80,
    textAlign: "center",
  },
  pickerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  column: {
    alignItems: "center",
  },
  arrowButton: {
    padding: 8,
    width: 40,
    alignItems: "center",
  },
  valueContainer: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginVertical: 8,
    minWidth: 70,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e74c3c",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  value: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  valuePeriod: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  separator: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    marginHorizontal: 8,
    marginBottom: 20,
  },
});

export default IOSTimePicker;
