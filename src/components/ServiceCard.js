import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ServiceCard = ({ service, onPress }) => {
  // Helper function to safely get numeric value
  const getNumericValue = (value, defaultValue = 0) => {
    const num = parseFloat(value);
    return isNaN(num) ? defaultValue : num;
  };

  // Safe access to properties
  const name =
    service?.short_name || service?.shortName || service?.name || "Restaurant";
  const cuisine = service?.cuisine || "Cuisine";
  const rating = getNumericValue(service?.rating, 0);
  const totalReviews = getNumericValue(
    service?.total_reviews || service?.totalReviews,
    0,
  );
  const image = service?.image || "";
  const displayPrice =
    service?.display_price || service?.displayPrice || "Price not available";
  const duration = service?.duration || "2 hours";

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholderImage]}>
          <Ionicons name="image-outline" size={40} color="#ccc" />
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#FFB800" />
            <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.cuisine} numberOfLines={1}>
          {cuisine}
        </Text>

        <View style={styles.footer}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color="#666" />
            <Text style={styles.infoText}>{duration}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="cash-outline" size={16} color="#666" />
            <Text style={styles.infoText}>{displayPrice}</Text>
          </View>
        </View>

        <View style={styles.reviewsRow}>
          <Ionicons name="people-outline" size={14} color="#999" />
          <Text style={styles.reviewsText}>
            {totalReviews > 0
              ? `${totalReviews} review${totalReviews !== 1 ? "s" : ""}`
              : "No reviews"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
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
  image: {
    width: "100%",
    height: 200,
    backgroundColor: "#f0f0f0",
  },
  placeholderImage: {
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginRight: 8,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3cd",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  cuisine: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoText: {
    fontSize: 13,
    color: "#666",
  },
  reviewsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  reviewsText: {
    fontSize: 12,
    color: "#999",
  },
});

export default ServiceCard;
