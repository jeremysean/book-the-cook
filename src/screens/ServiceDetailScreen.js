import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";
import MultiStepBookingModal from "../components/MultiStepBookingModal";
import ConfirmationModal from "../components/ConfirmationModal";

const ServiceDetailScreen = ({ route, navigation }) => {
  const { service } = route.params;
  const { addBooking } = useApp();
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleBooking = (bookingData) => {
    const newBooking = addBooking(bookingData);
    setModalVisible(false);
    setBookingDetails(bookingData);
    setConfirmModalVisible(true);
  };

  const handleViewBookings = () => {
    setConfirmModalVisible(false);
    navigation.navigate("My Bookings");
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: service.image }} style={styles.heroImage} />

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.name}>{service.shortName}</Text>
              <Text style={styles.cuisine}>{service.cuisine}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color="#FFB800" />
              <Text style={styles.ratingText}> {service.rating}</Text>
            </View>
          </View>

          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Ionicons
                name="time-outline"
                size={24}
                color="#e74c3c"
                style={styles.infoIcon}
              />
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>{service.duration}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons
                name="cash-outline"
                size={24}
                color="#e74c3c"
                style={styles.infoIcon}
              />
              <Text style={styles.infoLabel}>Price Range</Text>
              <Text style={styles.infoValue}>{service.displayPrice}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons
                name="time-outline"
                size={24}
                color="#e74c3c"
                style={styles.infoIcon}
              />
              <Text style={styles.infoLabel}>Hours</Text>
              <Text style={styles.infoValue}>{service.operatingHours}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{service.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.locationCard}>
              <Ionicons
                name="location-outline"
                size={20}
                color="#e74c3c"
                style={styles.locationIcon}
              />
              <Text style={styles.locationText}>{service.address}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.featuresContainer}>
              {service.features.map((feature, index) => (
                <View key={index} style={styles.featureTag}>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Customer Reviews</Text>
            <View style={styles.reviewsHeader}>
              <Ionicons name="star" size={24} color="#FFB800" />
              <Text style={styles.reviewsRating}> {service.rating}</Text>
              <Text style={styles.reviewsCount}>
                Based on {service.totalReviews} reviews
              </Text>
            </View>

            {service.testimonials.map((testimonial) => (
              <View key={testimonial.id} style={styles.testimonialCard}>
                <View style={styles.testimonialHeader}>
                  <Text style={styles.testimonialName}>
                    {testimonial.customerName}
                  </Text>
                  <View style={styles.starsContainer}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Ionicons key={i} name="star" size={14} color="#FFB800" />
                    ))}
                  </View>
                </View>
                <Text style={styles.testimonialComment}>
                  {testimonial.comment}
                </Text>
                <Text style={styles.testimonialDate}>{testimonial.date}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.bookButtonText}>Book a Table</Text>
        </TouchableOpacity>
      </View>

      <MultiStepBookingModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        service={service}
        onSubmit={handleBooking}
      />

      <ConfirmationModal
        visible={confirmModalVisible}
        onClose={() => setConfirmModalVisible(false)}
        title="Booking Confirmed!"
        message={
          bookingDetails
            ? `Your reservation at ${service.shortName} has been confirmed for ${bookingDetails.date} at ${bookingDetails.time}.`
            : ""
        }
        onConfirm={handleViewBookings}
        confirmText="View My Bookings"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  heroImage: {
    width: "100%",
    height: 300,
    backgroundColor: "#f0f0f0",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 6,
  },
  cuisine: {
    fontSize: 16,
    color: "#666",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3cd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  infoCards: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  infoIcon: {
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    textAlign: "center",
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: "#666",
    lineHeight: 24,
  },
  locationCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
  },
  locationIcon: {
    marginRight: 12,
  },
  locationText: {
    flex: 1,
    fontSize: 15,
    color: "#1a1a1a",
  },
  featuresContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  featureTag: {
    backgroundColor: "#e7f5ff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  featureText: {
    fontSize: 13,
    color: "#0066cc",
    fontWeight: "500",
  },
  reviewsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  reviewsRating: {
    fontSize: 24,
    fontWeight: "700",
    marginRight: 12,
  },
  reviewsCount: {
    fontSize: 14,
    color: "#666",
  },
  testimonialCard: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  testimonialHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  testimonialName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  starsContainer: {
    flexDirection: "row",
    gap: 2,
  },
  testimonialComment: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 8,
  },
  testimonialDate: {
    fontSize: 12,
    color: "#999",
  },
  footer: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 5,
  },
  bookButton: {
    backgroundColor: "#e74c3c",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  bookButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default ServiceDetailScreen;
