import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const ITEM_HEIGHT = 54;

const CustomDateTimePicker = ({
  selectedDate,
  onDateSelect,
  mode = "date",
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState({
    hour: selectedDate ? selectedDate.getHours() % 12 || 12 : 12,
    minute: selectedDate ? selectedDate.getMinutes() : 0,
    period: selectedDate && selectedDate.getHours() >= 12 ? "PM" : "AM",
  });

  const hourScrollRef = useRef(null);
  const minuteScrollRef = useRef(null);

  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = [0, 15, 30, 45];

  useEffect(() => {
    if (mode === "time") {
      setTimeout(() => {
        const hourIndex = hours.indexOf(selectedTime.hour);
        const minuteIndex = minutes.indexOf(selectedTime.minute);

        if (hourScrollRef.current && hourIndex >= 0) {
          hourScrollRef.current.scrollTo({
            y: hourIndex * ITEM_HEIGHT,
            animated: false,
          });
        }
        if (minuteScrollRef.current && minuteIndex >= 0) {
          minuteScrollRef.current.scrollTo({
            y: minuteIndex * ITEM_HEIGHT,
            animated: false,
          });
        }
      }, 100);
    }
  }, [mode]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const { daysInMonth, startingDayOfWeek, year, month } =
    getDaysInMonth(currentMonth);

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  const handleDateSelect = (day) => {
    const selected = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selected >= today) {
      onDateSelect(selected);
    }
  };

  const handleTimeChange = (type, value) => {
    const newTime = { ...selectedTime, [type]: value };
    setSelectedTime(newTime);

    const date = selectedDate || new Date();
    let hour = newTime.hour;
    if (newTime.period === "PM" && hour !== 12) hour += 12;
    if (newTime.period === "AM" && hour === 12) hour = 0;

    date.setHours(hour, newTime.minute, 0, 0);
    onDateSelect(date);
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const isSelected = (day) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    );
  };

  const isPast = (day) => {
    const date = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const renderDays = () => {
    const days = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<View key={`empty-${i}`} style={styles.dayCell} />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const past = isPast(day);
      const selected = isSelected(day);
      const today = isToday(day);

      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.dayCell,
            selected && styles.selectedDay,
            today && !selected && styles.todayDay,
            past && styles.pastDay,
          ]}
          onPress={() => handleDateSelect(day)}
          disabled={past}
        >
          <Text
            style={[
              styles.dayText,
              selected && styles.selectedDayText,
              today && !selected && styles.todayDayText,
              past && styles.pastDayText,
            ]}
          >
            {day}
          </Text>
        </TouchableOpacity>
      );
    }

    return days;
  };

  const renderScrollPicker = (data, selected, onSelect, scrollRef, unit) => {
    return (
      <View style={styles.pickerColumn}>
        <View style={styles.pickerOverlay}>
          <View style={styles.pickerOverlayTop} />
          <View style={styles.pickerHighlight} />
          <View style={styles.pickerOverlayBottom} />
        </View>
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          onMomentumScrollEnd={(e) => {
            const index = Math.round(
              e.nativeEvent.contentOffset.y / ITEM_HEIGHT
            );
            if (data[index] !== undefined) {
              onSelect(data[index]);
            }
          }}
          contentContainerStyle={{ paddingVertical: ITEM_HEIGHT * 2 }}
        >
          {data.map((item, index) => {
            const isSelected = item === selected;
            return (
              <TouchableOpacity
                key={index}
                style={styles.pickerItem}
                onPress={() => {
                  scrollRef.current?.scrollTo({
                    y: index * ITEM_HEIGHT,
                    animated: true,
                  });
                  onSelect(item);
                }}
              >
                <Text
                  style={[
                    styles.pickerText,
                    isSelected && styles.pickerTextSelected,
                  ]}
                >
                  {String(item).padStart(2, "0")}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  if (mode === "time") {
    return (
      <View style={styles.timePickerContainer}>
        <Text style={styles.timePickerLabel}>Select Time</Text>

        <View style={styles.scrollPickersRow}>
          <View style={styles.pickerWrapper}>
            <Text style={styles.pickerUnit}>Hour</Text>
            {renderScrollPicker(
              hours,
              selectedTime.hour,
              (h) => handleTimeChange("hour", h),
              hourScrollRef,
              "hour"
            )}
          </View>

          <Text style={styles.timeSeparator}>:</Text>

          <View style={styles.pickerWrapper}>
            <Text style={styles.pickerUnit}>Minute</Text>
            {renderScrollPicker(
              minutes,
              selectedTime.minute,
              (m) => handleTimeChange("minute", m),
              minuteScrollRef,
              "minute"
            )}
          </View>

          <View style={styles.periodWrapper}>
            <TouchableOpacity
              style={[
                styles.periodButton,
                selectedTime.period === "AM" && styles.periodButtonActive,
              ]}
              onPress={() => handleTimeChange("period", "AM")}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedTime.period === "AM" && styles.periodTextActive,
                ]}
              >
                AM
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.periodButton,
                selectedTime.period === "PM" && styles.periodButtonActive,
              ]}
              onPress={() => handleTimeChange("period", "PM")}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedTime.period === "PM" && styles.periodTextActive,
                ]}
              >
                PM
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.selectedTimeDisplay}>
          <Ionicons name="time-outline" size={20} color="#e74c3c" />
          <Text style={styles.selectedTimeText}>
            {String(selectedTime.hour).padStart(2, "0")}:
            {String(selectedTime.minute).padStart(2, "0")} {selectedTime.period}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.calendarContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handlePrevMonth} style={styles.arrowButton}>
          <Ionicons name="chevron-back" size={24} color="#e74c3c" />
        </TouchableOpacity>
        <Text style={styles.monthYear}>
          {monthNames[month]} {year}
        </Text>
        <TouchableOpacity onPress={handleNextMonth} style={styles.arrowButton}>
          <Ionicons name="chevron-forward" size={24} color="#e74c3c" />
        </TouchableOpacity>
      </View>

      <View style={styles.dayNamesRow}>
        {dayNames.map((name) => (
          <View key={name} style={styles.dayNameCell}>
            <Text style={styles.dayNameText}>{name}</Text>
          </View>
        ))}
      </View>

      <View style={styles.daysGrid}>{renderDays()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  calendarContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  arrowButton: {
    padding: 8,
    width: 40,
    alignItems: "center",
  },
  monthYear: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  dayNamesRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  dayNameCell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  dayNameText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#999",
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayCell: {
    width: "14.28%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  dayText: {
    fontSize: 15,
    color: "#1a1a1a",
  },
  selectedDay: {
    backgroundColor: "#e74c3c",
    borderRadius: 20,
  },
  selectedDayText: {
    color: "#fff",
    fontWeight: "600",
  },
  todayDay: {
    borderWidth: 2,
    borderColor: "#e74c3c",
    borderRadius: 20,
  },
  todayDayText: {
    color: "#e74c3c",
    fontWeight: "600",
  },
  pastDay: {
    opacity: 0.3,
  },
  pastDayText: {
    color: "#999",
  },
  timePickerContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  timePickerLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
    textAlign: "center",
  },
  scrollPickersRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: ITEM_HEIGHT * 5,
    marginBottom: 16,
  },
  pickerWrapper: {
    alignItems: "center",
  },
  pickerUnit: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    marginBottom: 8,
  },
  pickerColumn: {
    height: ITEM_HEIGHT * 5,
    width: 70,
    position: "relative",
  },
  pickerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    pointerEvents: "none",
  },
  pickerOverlayTop: {
    height: ITEM_HEIGHT * 2,
    backgroundColor: "rgba(255, 255, 255, 0.85)",
  },
  pickerHighlight: {
    height: ITEM_HEIGHT,
    backgroundColor: "transparent",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: "#e74c3c",
  },
  pickerOverlayBottom: {
    height: ITEM_HEIGHT * 2,
    backgroundColor: "rgba(255, 255, 255, 0.85)",
  },
  pickerItem: {
    height: ITEM_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
  },
  pickerText: {
    fontSize: 20,
    color: "#ccc",
    fontWeight: "400",
  },
  pickerTextSelected: {
    fontSize: 28,
    fontWeight: "700",
    color: "#e74c3c",
  },
  timeSeparator: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    marginHorizontal: 12,
    marginTop: 20,
  },
  periodWrapper: {
    marginLeft: 16,
    marginTop: 20,
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 2,
    borderColor: "#e0e0e0",
    minWidth: 60,
    alignItems: "center",
  },
  periodButtonActive: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  periodText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  periodTextActive: {
    color: "#fff",
  },
  selectedTimeDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  selectedTimeText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
});

export default CustomDateTimePicker;
