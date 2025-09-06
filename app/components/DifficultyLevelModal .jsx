import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const SCREEN_HEIGHT = Dimensions.get("window").height;

const DIFFICULTY_LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];

const DifficultyLevelModal = ({ visible, onClose, onConfirm }) => {
  const [selectedLevel, setSelectedLevel] = useState("Beginner");

  const handleConfirm = () => {
    onConfirm(selectedLevel);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <Pressable style={styles.overlay} onPress={onClose} />
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Difficulty Level</Text>

          <View style={styles.grid}>
            {DIFFICULTY_LEVELS.map((level) => (
              <TouchableOpacity
                key={level}
                onPress={() => setSelectedLevel(level)}
                style={[
                  styles.optionButton,
                  selectedLevel === level && styles.optionSelected,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedLevel === level && styles.textSelected,
                  ]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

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

export default DifficultyLevelModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: SCREEN_HEIGHT * 0.5,
    paddingTop: 24,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#1D1617",
    textAlign: "center",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: "#F7F8F8",
    margin: 6,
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
