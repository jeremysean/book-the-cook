import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";
import MultiStepBookingModal from "../components/MultiStepBookingModal";
import ConfirmationModal from "../components/ConfirmationModal";

const ServiceDetailScreen = ({ route, navigation }) => {
  const { service: initialService } = route.params;
  const { addBooking, getServiceById } = useApp();
  const [service, setService] = useState(initialService);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  useEffect(() => {
    loadServiceDetails();
  }, []);

  const loadServiceDetails = async () => {
    try {
      setLoading(true);
      const fullService = await getServiceById(initialService.id);
      setService(fullService);
    } catch (error) {
      console.error("Error loading service details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (bookingData) => {
    try {
      const newBooking = await addBooking(bookingData);
      setModalVisible(false);
      setBookingDetails(bookingData);
      setConfirmModalVisible(true);
    } catch (error) {
      console.error("Error creating booking:", error);
      alert("Failed to create booking. Please try again.");
    }
  };

  const handleViewBookings = () => {
    setConfirmModalVisible(false);
    navigation.navigate("My Bookings");
  };

  const getNumericValue = (value, defaultValue = 0) => {
    const num = parseFloat(value);
    return isNaN(num) ? defaultValue : num;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const serviceName =
    service?.short_name || service?.shortName || service?.name || "Restaurant";
  const cuisine = service?.cuisine || "Cuisine";
  const rating = getNumericValue(service?.rating, 0);
  const image = service?.image || "";
  const description = service?.description || "No description available";
  const duration = service?.duration || "2 hours";
  const displayPrice =
    service?.display_price || service?.displayPrice || "Price not available";
  const address = service?.address || "Address not available";
  const operatingHours =
    service?.operating_hours ||
    service?.operatingHours ||
    "Hours not available";
  const totalReviews = getNumericValue(
    service?.total_reviews || service?.totalReviews,
    0,
  );
  const features = Array.isArray(service?.features) ? service.features : [];
  const testimonials = Array.isArray(service?.testimonials)
    ? service.testimonials
    : [];

  const getFeatureIcon = (feature) => {
    const featureLower = feature.toLowerCase();
    if (featureLower.includes("wifi") || featureLower.includes("internet"))
      return "wifi";
    if (featureLower.includes("parking") || featureLower.includes("park"))
      return "car";
    if (featureLower.includes("music") || featureLower.includes("live"))
      return "musical-notes";
    if (featureLower.includes("outdoor") || featureLower.includes("garden"))
      return "leaf";
    if (featureLower.includes("ac") || featureLower.includes("air"))
      return "snow";
    if (featureLower.includes("card") || featureLower.includes("payment"))
      return "card";
    if (
      featureLower.includes("reservation") ||
      featureLower.includes("booking")
    )
      return "calendar";
    if (featureLower.includes("kid") || featureLower.includes("child"))
      return "people";
    return "checkmark-circle";
  };

  if (loading && !service) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e74c3c" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {image ? (
          <Image source={{ uri: image }} style={styles.heroImage} />
        ) : (
          <View style={[styles.heroImage, styles.placeholderImage]}>
            <Ionicons name="image-outline" size={64} color="#ccc" />
          </View>
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.name}>{serviceName}</Text>
              <Text style={styles.cuisine}>{cuisine}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color="#FFB800" />
              <Text style={styles.ratingText}> {rating.toFixed(1)}</Text>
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
              <Text style={styles.infoValue}>{duration}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons
                name="cash-outline"
                size={24}
                color="#e74c3c"
                style={styles.infoIcon}
              />
              <Text style={styles.infoLabel}>Price Range</Text>
              <Text style={styles.infoValue}>{displayPrice}</Text>
            </View>
            <View style={styles.infoCard}>
              <Ionicons
                name="calendar-outline"
                size={24}
                color="#e74c3c"
                style={styles.infoIcon}
              />
              <Text style={styles.infoLabel}>Hours</Text>
              <Text style={styles.infoValue}>{operatingHours}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{description}</Text>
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
              <Text style={styles.locationText}>{address}</Text>
            </View>
          </View>

          {features.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Features & Amenities</Text>
              <View style={styles.featuresContainer}>
                {features.map((feature, index) => (
                  <View key={index} style={styles.featureTag}>
                    <Ionicons
                      name={getFeatureIcon(feature)}
                      size={16}
                      color="#0066cc"
                      style={styles.featureIcon}
                    />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Customer Reviews</Text>
            <View style={styles.reviewsHeader}>
              <Ionicons name="star" size={24} color="#FFB800" />
              <Text style={styles.reviewsRating}> {rating.toFixed(1)}</Text>
              <Text style={styles.reviewsCount}>
                {totalReviews > 0
                  ? `Based on ${totalReviews} review${totalReviews !== 1 ? "s" : ""}`
                  : "No reviews yet"}
              </Text>
            </View>

            {testimonials.length > 0 ? (
              testimonials.map((testimonial, index) => {
                const testimonialRating = getNumericValue(
                  testimonial?.rating,
                  5,
                );
                return (
                  <View
                    key={testimonial.id || index}
                    style={styles.testimonialCard}
                  >
                    <View style={styles.testimonialHeader}>
                      <Text style={styles.testimonialName}>
                        {testimonial.customer_name ||
                          testimonial.customerName ||
                          "Anonymous"}
                      </Text>
                      <View style={styles.starsContainer}>
                        {[...Array(Math.round(testimonialRating))].map(
                          (_, i) => (
                            <Ionicons
                              key={i}
                              name="star"
                              size={14}
                              color="#FFB800"
                            />
                          ),
                        )}
                      </View>
                    </View>
                    <Text style={styles.testimonialComment}>
                      {testimonial.comment || "No comment"}
                    </Text>
                    <Text style={styles.testimonialDate}>
                      {formatDate(
                        testimonial.review_date ||
                          testimonial.reviewDate ||
                          testimonial.date,
                      )}
                    </Text>
                  </View>
                );
              })
            ) : (
              <View style={styles.noReviewsContainer}>
                <Text style={styles.noReviewsText}>
                  No reviews yet. Be the first to review!
                </Text>
              </View>
            )}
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
            ? `Your reservation at ${serviceName} has been confirmed for ${bookingDetails.date} at ${bookingDetails.time}.`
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
  heroImage: {
    width: "100%",
    height: 300,
    backgroundColor: "#f0f0f0",
  },
  placeholderImage: {
    justifyContent: "center",
    alignItems: "center",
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
    gap: 12,
  },
  featureTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e7f5ff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  featureIcon: {
    marginRight: 2,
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
  noReviewsContainer: {
    padding: 20,
    alignItems: "center",
  },
  noReviewsText: {
    fontSize: 14,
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
