import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const VisualTableMap = ({
  restaurantId,
  selectedSeat,
  onSeatSelect,
  partySize,
  availableSeats,
}) => {
  const [selectedFloor, setSelectedFloor] = useState("ground");
  const [selectedTables, setSelectedTables] = useState([]);

  const floorLayouts = {
    1: {
      floors: ["ground", "bar"],
      floorNames: { ground: "Ground Floor", bar: "Bar Area" },
      tables: {
        ground: [
          {
            id: 101,
            number: "A1",
            x: 30,
            y: 30,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 102,
            number: "A2",
            x: 30,
            y: 160,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 103,
            number: "A3",
            x: 180,
            y: 30,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 104,
            number: "A4",
            x: 180,
            y: 160,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 105,
            number: "B1",
            x: 330,
            y: 30,
            zone: "Window",
            capacity: 2,
            zoneColor: "#50c878",
          },
          {
            id: 106,
            number: "B2",
            x: 330,
            y: 160,
            zone: "Window",
            capacity: 2,
            zoneColor: "#50c878",
          },
        ],
        bar: [
          {
            id: 108,
            number: "C1",
            x: 80,
            y: 70,
            zone: "Bar",
            capacity: 2,
            zoneColor: "#ff6b6b",
          },
          {
            id: 109,
            number: "C2",
            x: 230,
            y: 70,
            zone: "Bar",
            capacity: 2,
            zoneColor: "#ff6b6b",
          },
          {
            id: 110,
            number: "C3",
            x: 380,
            y: 70,
            zone: "Bar",
            capacity: 4,
            zoneColor: "#ff6b6b",
          },
        ],
      },
    },
    2: {
      floors: ["ground", "outdoor"],
      floorNames: { ground: "Ground Floor", outdoor: "Outdoor Area" },
      tables: {
        ground: [
          {
            id: 201,
            number: "T1",
            x: 50,
            y: 40,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 202,
            number: "T2",
            x: 200,
            y: 40,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 203,
            number: "T3",
            x: 350,
            y: 40,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 208,
            number: "W1",
            x: 50,
            y: 180,
            zone: "Window",
            capacity: 2,
            zoneColor: "#50c878",
          },
          {
            id: 209,
            number: "W2",
            x: 200,
            y: 180,
            zone: "Window",
            capacity: 2,
            zoneColor: "#50c878",
          },
        ],
        outdoor: [
          {
            id: 205,
            number: "O1",
            x: 80,
            y: 60,
            zone: "Outdoor",
            capacity: 2,
            zoneColor: "#95e1d3",
          },
          {
            id: 206,
            number: "O2",
            x: 230,
            y: 60,
            zone: "Outdoor",
            capacity: 4,
            zoneColor: "#95e1d3",
          },
          {
            id: 207,
            number: "O3",
            x: 380,
            y: 60,
            zone: "Outdoor",
            capacity: 4,
            zoneColor: "#95e1d3",
          },
        ],
      },
    },
    3: {
      floors: ["ground", "outdoor"],
      floorNames: { ground: "Ground Floor", outdoor: "Garden Area" },
      tables: {
        ground: [
          {
            id: 301,
            number: "I1",
            x: 60,
            y: 50,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 302,
            number: "I2",
            x: 210,
            y: 50,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 303,
            number: "I3",
            x: 360,
            y: 50,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 304,
            number: "I4",
            x: 60,
            y: 170,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 305,
            number: "I5",
            x: 210,
            y: 170,
            zone: "Indoor",
            capacity: 6,
            zoneColor: "#4a90e2",
          },
        ],
        outdoor: [
          {
            id: 306,
            number: "O1",
            x: 70,
            y: 70,
            zone: "Outdoor",
            capacity: 2,
            zoneColor: "#95e1d3",
          },
          {
            id: 307,
            number: "O2",
            x: 250,
            y: 70,
            zone: "Outdoor",
            capacity: 4,
            zoneColor: "#95e1d3",
          },
          {
            id: 308,
            number: "O3",
            x: 70,
            y: 180,
            zone: "Outdoor",
            capacity: 6,
            zoneColor: "#95e1d3",
          },
        ],
      },
    },
    4: {
      floors: ["ground", "outdoor"],
      floorNames: { ground: "Main Floor", outdoor: "Garden" },
      tables: {
        ground: [
          {
            id: 401,
            number: "M1",
            x: 50,
            y: 40,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 402,
            number: "M2",
            x: 200,
            y: 40,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 403,
            number: "M3",
            x: 350,
            y: 40,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 408,
            number: "W1",
            x: 50,
            y: 180,
            zone: "Window",
            capacity: 2,
            zoneColor: "#50c878",
          },
          {
            id: 409,
            number: "W2",
            x: 350,
            y: 180,
            zone: "Window",
            capacity: 4,
            zoneColor: "#50c878",
          },
        ],
        outdoor: [
          {
            id: 405,
            number: "G1",
            x: 80,
            y: 80,
            zone: "Garden",
            capacity: 2,
            zoneColor: "#95e1d3",
          },
          {
            id: 406,
            number: "G2",
            x: 250,
            y: 80,
            zone: "Garden",
            capacity: 4,
            zoneColor: "#95e1d3",
          },
          {
            id: 407,
            number: "G3",
            x: 165,
            y: 180,
            zone: "Garden",
            capacity: 6,
            zoneColor: "#95e1d3",
          },
        ],
      },
    },
    5: {
      floors: ["ground", "bar"],
      floorNames: { ground: "Main Floor", bar: "Bar Lounge" },
      tables: {
        ground: [
          {
            id: 501,
            number: "B1",
            x: 60,
            y: 50,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 502,
            number: "B2",
            x: 210,
            y: 50,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 503,
            number: "B3",
            x: 360,
            y: 50,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 508,
            number: "W1",
            x: 210,
            y: 170,
            zone: "Window",
            capacity: 2,
            zoneColor: "#50c878",
          },
        ],
        bar: [
          {
            id: 504,
            number: "BA1",
            x: 70,
            y: 70,
            zone: "Bar",
            capacity: 2,
            zoneColor: "#ff6b6b",
          },
          {
            id: 505,
            number: "BA2",
            x: 210,
            y: 70,
            zone: "Bar",
            capacity: 2,
            zoneColor: "#ff6b6b",
          },
          {
            id: 506,
            number: "BA3",
            x: 350,
            y: 70,
            zone: "Bar",
            capacity: 2,
            zoneColor: "#ff6b6b",
          },
          {
            id: 507,
            number: "BA4",
            x: 210,
            y: 170,
            zone: "Bar",
            capacity: 4,
            zoneColor: "#ff6b6b",
          },
        ],
      },
    },
    6: {
      floors: ["ground", "outdoor"],
      floorNames: { ground: "Indoor", outdoor: "Terrace" },
      tables: {
        ground: [
          {
            id: 601,
            number: "G1",
            x: 50,
            y: 50,
            zone: "Indoor",
            capacity: 2,
            zoneColor: "#4a90e2",
          },
          {
            id: 602,
            number: "G2",
            x: 200,
            y: 50,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 603,
            number: "G3",
            x: 350,
            y: 50,
            zone: "Indoor",
            capacity: 4,
            zoneColor: "#4a90e2",
          },
          {
            id: 604,
            number: "G4",
            x: 200,
            y: 170,
            zone: "Indoor",
            capacity: 6,
            zoneColor: "#4a90e2",
          },
        ],
        outdoor: [
          {
            id: 605,
            number: "OD1",
            x: 60,
            y: 70,
            zone: "Outdoor",
            capacity: 2,
            zoneColor: "#95e1d3",
          },
          {
            id: 606,
            number: "OD2",
            x: 210,
            y: 70,
            zone: "Outdoor",
            capacity: 4,
            zoneColor: "#95e1d3",
          },
          {
            id: 607,
            number: "OD3",
            x: 360,
            y: 70,
            zone: "Outdoor",
            capacity: 6,
            zoneColor: "#95e1d3",
          },
          {
            id: 608,
            number: "OD4",
            x: 210,
            y: 180,
            zone: "Outdoor",
            capacity: 8,
            zoneColor: "#95e1d3",
          },
        ],
      },
    },
  };

  const layout = floorLayouts[restaurantId] || floorLayouts[1];
  const currentTables = layout.tables[selectedFloor] || [];

  const isSeatAvailable = (tableId) => {
    const seat = availableSeats.find((s) => s.id === tableId);
    return seat ? seat.available : false;
  };

  const isSeatSuitable = (table) => {
    return table.capacity >= partySize;
  };

  const getTotalCapacity = (tables) => {
    return tables.reduce((sum, t) => sum + t.capacity, 0);
  };

  const handleTablePress = (table) => {
    if (!isSeatAvailable(table.id)) {
      Alert.alert("Table Unavailable", "This table is already occupied.");
      return;
    }

    if (!isSeatSuitable(table)) {
      Alert.alert(
        "Table Too Small",
        `This table seats ${table.capacity} people, but your party size is ${partySize}. Please select a larger table or multiple tables.`,
      );
      return;
    }

    // Check if party size needs multiple tables
    if (partySize > 8 && table.capacity < partySize) {
      Alert.alert(
        "Large Party",
        `Your party of ${partySize} may require multiple tables. You can select additional tables after booking this one.`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Continue", onPress: () => onSeatSelect(table.number) },
        ],
      );
    } else {
      onSeatSelect(table.number);
    }
  };

  const getTableStyle = (table) => {
    const available = isSeatAvailable(table.id);
    const suitable = isSeatSuitable(table);
    const selected = selectedSeat === table.number;

    if (selected) return styles.tableSelected;
    if (!available) return styles.tableUnavailable;
    if (!suitable) return styles.tableUnsuitable;
    return { ...styles.table, backgroundColor: table.zoneColor };
  };

  const renderZoneLegend = () => {
    const zones = new Set(currentTables.map((t) => t.zone));
    return (
      <View style={styles.legendContainer}>
        {Array.from(zones).map((zone) => {
          const table = currentTables.find((t) => t.zone === zone);
          return (
            <View key={zone} style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: table.zoneColor }]}
              />
              <Text style={styles.legendText}>{zone}</Text>
            </View>
          );
        })}
      </View>
    );
  };

  const renderChair = (position, isOccupied, isSelected) => {
    const chairStyle = isSelected
      ? styles.chairSelected
      : isOccupied
        ? styles.chairOccupied
        : styles.chair;

    return <View style={[chairStyle, position]} />;
  };

  const renderTableWithChairs = (table) => {
    const available = isSeatAvailable(table.id);
    const suitable = isSeatSuitable(table);
    const selected = selectedSeat === table.number;
    const isOccupied = !available;

    const tableSize = table.capacity <= 2 ? 70 : table.capacity <= 4 ? 90 : 110;
    const chairSize = { width: 18, height: 11 };
    const chairOffset = 18;

    return (
      <View
        key={table.id}
        style={[
          styles.tableContainer,
          { position: "absolute", left: table.x, top: table.y },
        ]}
      >
        {/* Top Chair */}
        {renderChair(
          { top: -chairOffset, left: tableSize / 2 - chairSize.width / 2 },
          isOccupied,
          selected,
        )}

        {/* Bottom Chair */}
        {table.capacity >= 2 &&
          renderChair(
            { bottom: -chairOffset, left: tableSize / 2 - chairSize.width / 2 },
            isOccupied,
            selected,
          )}

        {/* Left Chair */}
        {table.capacity >= 4 &&
          renderChair(
            {
              left: -chairOffset - 6,
              top: tableSize / 2 - chairSize.width / 2,
              transform: [{ rotate: "90deg" }],
            },
            isOccupied,
            selected,
          )}

        {/* Right Chair */}
        {table.capacity >= 4 &&
          renderChair(
            {
              right: -chairOffset - 6,
              top: tableSize / 2 - chairSize.width / 2,
              transform: [{ rotate: "90deg" }],
            },
            isOccupied,
            selected,
          )}

        {/* Additional Top Chairs for 6+ capacity */}
        {table.capacity >= 6 && (
          <>
            {renderChair(
              { top: -chairOffset, left: tableSize / 4 - chairSize.width / 2 },
              isOccupied,
              selected,
            )}
            {renderChair(
              { top: -chairOffset, right: tableSize / 4 - chairSize.width / 2 },
              isOccupied,
              selected,
            )}
          </>
        )}

        {/* Additional Bottom Chairs for 8+ capacity */}
        {table.capacity >= 8 && (
          <>
            {renderChair(
              {
                bottom: -chairOffset,
                left: tableSize / 4 - chairSize.width / 2,
              },
              isOccupied,
              selected,
            )}
            {renderChair(
              {
                bottom: -chairOffset,
                right: tableSize / 4 - chairSize.width / 2,
              },
              isOccupied,
              selected,
            )}
          </>
        )}

        <TouchableOpacity
          style={[
            getTableStyle(table),
            { width: tableSize, height: tableSize },
          ]}
          onPress={() => handleTablePress(table)}
          disabled={!available}
        >
          <Text
            style={[
              styles.tableNumber,
              selected && styles.tableNumberSelected,
              !available && styles.tableNumberUnavailable,
            ]}
          >
            {table.number}
          </Text>
          <Text
            style={[
              styles.tableCapacity,
              selected && styles.tableCapacitySelected,
              !available && styles.tableCapacityUnavailable,
            ]}
          >
            {table.capacity}p
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.floorTabs}
      >
        {layout.floors.map((floor) => (
          <TouchableOpacity
            key={floor}
            style={[
              styles.floorTab,
              selectedFloor === floor && styles.floorTabActive,
            ]}
            onPress={() => setSelectedFloor(floor)}
          >
            <Text
              style={[
                styles.floorTabText,
                selectedFloor === floor && styles.floorTabTextActive,
              ]}
            >
              {layout.floorNames[floor]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {renderZoneLegend()}

      {partySize > 8 && (
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            ⚠️ Large party ({partySize} people): You may need multiple tables
          </Text>
        </View>
      )}

      <View style={styles.mapWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={true}
          contentContainerStyle={styles.mapScrollContent}
        >
          <ScrollView
            showsVerticalScrollIndicator={true}
            contentContainerStyle={styles.mapScrollContent}
          >
            <View style={styles.mapContainer}>
              <View style={styles.map}>
                {currentTables.map((table) => renderTableWithChairs(table))}
              </View>
            </View>
          </ScrollView>
        </ScrollView>
      </View>

      <View style={styles.statusLegend}>
        <View style={styles.statusItem}>
          <View style={[styles.statusDot, { backgroundColor: "#4a90e2" }]} />
          <Text style={styles.statusText}>Available</Text>
        </View>
        <View style={styles.statusItem}>
          <View style={[styles.statusDot, { backgroundColor: "#f0f0f0" }]} />
          <Text style={styles.statusText}>Too Small</Text>
        </View>
        <View style={styles.statusItem}>
          <View style={[styles.statusDot, { backgroundColor: "#ddd" }]} />
          <Text style={styles.statusText}>Occupied</Text>
        </View>
        <View style={styles.statusItem}>
          <View style={[styles.statusDot, { backgroundColor: "#e74c3c" }]} />
          <Text style={styles.statusText}>Selected</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floorTabs: {
    flexDirection: "row",
    marginBottom: 16,
  },
  floorTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#f8f9fa",
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  floorTabActive: {
    backgroundColor: "#1a1a1a",
    borderColor: "#1a1a1a",
  },
  floorTabText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  floorTabTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  legendContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
    gap: 12,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: "#666",
  },
  warningBox: {
    backgroundColor: "#fff3cd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#ff9800",
  },
  warningText: {
    fontSize: 13,
    color: "#856404",
    fontWeight: "500",
  },
  mapWrapper: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    height: 350,
  },
  mapScrollContent: {
    padding: 20,
  },
  mapContainer: {
    minWidth: 500,
    minHeight: 300,
  },
  map: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  tableContainer: {
    position: "absolute",
  },
  table: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tableSelected: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e74c3c",
    borderWidth: 3,
    borderColor: "#c0392b",
    shadowColor: "#e74c3c",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  tableUnavailable: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ddd",
    opacity: 0.5,
  },
  tableUnsuitable: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#ccc",
    opacity: 0.6,
  },
  tableNumber: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 2,
  },
  tableNumberSelected: {
    color: "#fff",
  },
  tableNumberUnavailable: {
    color: "#999",
  },
  tableCapacity: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "500",
  },
  tableCapacitySelected: {
    color: "#fff",
  },
  tableCapacityUnavailable: {
    color: "#999",
  },
  chair: {
    position: "absolute",
    width: 18,
    height: 11,
    backgroundColor: "#95a5a6",
    borderRadius: 3,
  },
  chairOccupied: {
    position: "absolute",
    width: 18,
    height: 11,
    backgroundColor: "#7f8c8d",
    borderRadius: 3,
    opacity: 0.5,
  },
  chairSelected: {
    position: "absolute",
    width: 18,
    height: 11,
    backgroundColor: "#c0392b",
    borderRadius: 3,
  },
  statusLegend: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
    gap: 16,
    flexWrap: "wrap",
  },
  statusItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: "#666",
  },
});

export default VisualTableMap;
