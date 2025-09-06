import { LinearGradient } from "expo-linear-gradient";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Dimensions, Keyboard, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const SCREEN_HEIGHT = Dimensions.get("window").height;

const SleepDurationModal = ({
  visible,
  onClose,
  onConfirm,
  initialDuration = { hours: 8, minutes: 0 },
}) => {
  const [hours, setHours] = useState(initialDuration.hours);
  const [minutes, setMinutes] = useState(initialDuration.minutes);

  useEffect(() => {
    if (visible) Keyboard.dismiss();
  }, [visible]);

  const handleConfirm = () => {
    onConfirm({ hours, minutes });
    onClose();
  };

  const increase = (type) => {
    if (type === "hours") setHours((prev) => (prev + 1) % 24);
    if (type === "minutes") setMinutes((prev) => (prev + 15) % 60);
  };

  const decrease = (type) => {
    if (type === "hours") setHours((prev) => (prev - 1 + 24) % 24);
    if (type === "minutes") setMinutes((prev) => (prev - 15 + 60) % 60);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <Pressable style={styles.overlay} onPress={onClose} />

        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Set Sleep Duration</Text>

          {/* Custom Duration Picker */}
          <View style={styles.durationContainer}>
            <View style={styles.timeBlock}>
              <TouchableOpacity onPress={() => increase("hours")} style={styles.iconWrapper}>
                <ChevronUp size={24} color="#555" />
              </TouchableOpacity>
              <Text style={styles.timeValue}>{hours}h</Text>
              <TouchableOpacity onPress={() => decrease("hours")} style={styles.iconWrapper}>
                <ChevronDown size={24} color="#555" />
              </TouchableOpacity>
            </View>

            <View style={styles.timeBlock}>
              <TouchableOpacity onPress={() => increase("minutes")} style={styles.iconWrapper}>
                <ChevronUp size={24} color="#555" />
              </TouchableOpacity>
              <Text style={styles.timeValue}>{minutes}m</Text>
              <TouchableOpacity onPress={() => decrease("minutes")} style={styles.iconWrapper}>
                <ChevronDown size={24} color="#555" />
              </TouchableOpacity>
            </View>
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
                <Text style={styles.confirmText}>Set Duration</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SleepDurationModal;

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
  durationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 28,
    backgroundColor: "#F7F8F8",
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
    gap: 32,
  },
  timeBlock: {
    alignItems: "center",
    minWidth: 80,
  },
  iconWrapper: {
    padding: 4,
    borderRadius: 8,
  },
  timeValue: {
    fontSize: 18,
    marginVertical: 8,
    color: "#1D1617",
    fontFamily: "Poppins-SemiBold",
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
