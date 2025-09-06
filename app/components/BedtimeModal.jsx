import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Dimensions,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

const SCREEN_HEIGHT = Dimensions.get("window").height;


const BedtimeModal = ({ visible, onClose, initialTime = new Date(), onConfirm }) => {
  const [time, setTime] = useState(initialTime);
  const [showPicker, setShowPicker] = useState(Platform.OS === "ios");

  const handleTimeChange = (event, selectedTime) => {
    const currentTime = selectedTime || time;
    if (Platform.OS !== "ios") setShowPicker(false);
    setTime(currentTime);
  };

  const handleConfirm = () => {
    onConfirm(time);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <Pressable style={styles.overlay} onPress={onClose} />

        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Bedtime</Text>

          {/* Time Picker Section */}
          <View style={styles.pickerWrapper}>
            {(showPicker || Platform.OS === "ios") && (
              <DateTimePicker
                value={time}
                mode="time"
                display={Platform.OS === "ios" ? "spinner" : "clock"}
                onChange={handleTimeChange}
                style={{ width: 260, height: 150 }}
                textColor={Platform.OS === "ios" ? "#1D1617" : undefined} 
              />
            )}

            {Platform.OS === "android" && !showPicker && (
              <TouchableOpacity
                onPress={() => setShowPicker(true)}
                activeOpacity={0.85}
                style={styles.androidButton}
              >
                <Text style={styles.androidButtonText}>Pick Time</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={onClose}
              activeOpacity={0.8}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleConfirm}
              activeOpacity={0.85}
              style={styles.confirmWrapper}
            >
              <LinearGradient
                colors={["#92A3FD", "#9DCEFF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.confirmButton}
              >
                <Text style={styles.confirmText}>Set Time</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default BedtimeModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 24,
    paddingBottom: 32,
    paddingHorizontal: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
    minHeight: SCREEN_HEIGHT * 0.4,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#1D1617",
    textAlign: "center",
    marginBottom: 20,
  },
  pickerWrapper: {
  alignItems: "center",
  marginBottom: 28,
  backgroundColor: "#F7F8F8",
  borderRadius: 20,
  paddingVertical: 12,
  paddingHorizontal: 16,
  shadowColor: "#000",
  shadowOpacity: 0.05,
  shadowOffset: { width: 0, height: 4 },
  shadowRadius: 6,
  elevation: 4,
},

  androidButton: {
    backgroundColor: "#F7F8F8",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 14,
  },
  androidButtonText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#1D1617",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#F0F0F0",
    borderRadius: 16,
    paddingVertical: 14,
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
    paddingVertical: 14,
    borderRadius: 16,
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
