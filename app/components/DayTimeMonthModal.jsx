import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Dimensions,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const SCREEN_HEIGHT = Dimensions.get("window").height;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TIMES = ["Am", "Pm", ];

const DayTimeMonthModal = ({ visible, onClose, onConfirm }) => {
  const [selectedMonth, setSelectedMonth] = useState("Jan");
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedTime, setSelectedTime] = useState("Morning");

  const handleConfirm = () => {
    onConfirm({ day: selectedDay, month: selectedMonth, time: selectedTime });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <Pressable style={styles.overlay} onPress={onClose} />
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Date & Time</Text>
          <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
            {/* Month Selector */}
            <Text style={styles.sectionTitle}>Month</Text>
            <View style={styles.grid}>
              {MONTHS.map((month) => (
                <TouchableOpacity
                  key={month}
                  onPress={() => setSelectedMonth(month)}
                  style={[
                    styles.optionButton,
                    selectedMonth === month && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedMonth === month && styles.textSelected,
                    ]}
                  >
                    {month}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Day Selector */}
            <Text style={styles.sectionTitle}>Day</Text>
            <View style={styles.grid}>
              {DAYS.map((day) => (
                <TouchableOpacity
                  key={day}
                  onPress={() => setSelectedDay(day)}
                  style={[
                    styles.optionButton,
                    selectedDay === day && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedDay === day && styles.textSelected,
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Time Selector */}
            <Text style={styles.sectionTitle}>Time</Text>
            <View style={styles.grid}>
              {TIMES.map((time) => (
                <TouchableOpacity
                  key={time}
                  onPress={() => setSelectedTime(time)}
                  style={[
                    styles.optionButton,
                    selectedTime === time && styles.optionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedTime === time && styles.textSelected,
                    ]}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmWrapper} onPress={handleConfirm}>
              <LinearGradient
                colors={["#92A3FD", "#9DCEFF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.confirmButton}
              >
                <Text style={styles.confirmText}>Set</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DayTimeMonthModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: SCREEN_HEIGHT * 0.75,
    minHeight: SCREEN_HEIGHT * 0.5,
    paddingTop: 24,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#1D1617",
    textAlign: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Poppins-Medium",
    color: "#555",
    marginTop: 10,
    marginBottom: 6,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  optionButton: {
    width: 65,
    height: 34,
    borderRadius: 12,
    backgroundColor: "#F7F8F8",
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
  },
  optionSelected: {
    backgroundColor: "#92A3FD",
  },
  optionText: {
    fontSize: 14,
    fontFamily: "Poppins-Medium",
    color: "#555",
  },
  textSelected: {
    color: "#fff",
    fontFamily: "Poppins-SemiBold",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#F0F0F0",
    borderRadius: 16,
    paddingVertical: 12,
  },
  cancelText: {
    textAlign: "center",
    fontSize: 15,
    color: "#555",
    fontFamily: "Poppins-Medium",
  },
  confirmWrapper: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  confirmButton: {
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Poppins-Medium",
    textAlign: "center",
  },
});
