import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronDown } from "lucide-react-native";
import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const options = ["Today", "Weekly", "Monthly", "All Time"];

const SectionHeader = ({
  title,
  onPress,
  showSeeAll = true,
  variant = "primary",
  seeMoreText = "See More", 
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options[0]);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setModalVisible(false);
    onPress?.(option);
  };

  return (
    <View className="flex-row items-center justify-between mt-6 px-4">
      <Text className="text-lg font-poppins-semibold text-primary">
        {title}
      </Text>

      {showSeeAll &&
        (variant === "primary" ? (
          <TouchableOpacity onPress={onPress} activeOpacity={0.10}>
            <Text className="text-sm font-poppins-regular text-secondary font-medium">
              {seeMoreText}
            </Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              activeOpacity={0.85}
              style={styles.buttonWrapper}
            >
              <LinearGradient
                colors={["#92A3FD", "#9DCEFF"]}
                start={[0, 0]}
                end={[1, 1]}
                style={styles.gradientButton}
              >
                <Text style={styles.buttonText}>{selectedOption}</Text>
                <ChevronDown
                  color="white"
                  size={16}
                  style={{ marginLeft: 6 }}
                />
              </LinearGradient>
            </TouchableOpacity>

            {/* Modal */}
            <Modal
              animationType="fade"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => setModalVisible(false)}
            >
              <Pressable
                style={styles.modalOverlay}
                onPress={() => setModalVisible(false)}
              >
                <View style={styles.modalContainer}>
                  <MaskedView
                    maskElement={
                      <Text style={styles.modalTitle}>Select Time Range</Text>
                    }
                  >
                    <LinearGradient
                      colors={["#92A3FD", "#9DCEFF"]}
                      start={[0, 0]}
                      end={[1, 1]}
                    >
                      <Text style={[styles.modalTitle, { opacity: 0 }]}>
                        Select Time Range
                      </Text>
                    </LinearGradient>
                  </MaskedView>

                  <FlatList
                    data={options}
                    keyExtractor={(item) => item}
                    ItemSeparatorComponent={() => (
                      <View style={styles.separator} />
                    )}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => handleSelect(item)}
                        activeOpacity={0.8}
                        style={styles.optionItem}
                      >
                        {item === selectedOption ? (
                          <MaskedView
                            maskElement={
                              <Text
                                style={[
                                  styles.optionText,
                                  styles.optionTextSelected,
                                ]}
                              >
                                {item}
                              </Text>
                            }
                          >
                            <LinearGradient
                              colors={["#C58BF2", "#EEA4CE"]}
                              start={[0, 0]}
                              end={[1, 1]}
                            >
                              <Text style={[styles.optionText, { opacity: 0 }]}>
                                {item}
                              </Text>
                            </LinearGradient>
                          </MaskedView>
                        ) : (
                          <Text style={styles.optionText}>{item}</Text>
                        )}
                      </TouchableOpacity>
                    )}
                  />

                  <TouchableOpacity
                    onPress={() => setModalVisible(false)}
                    activeOpacity={0.8}
                    style={styles.cancelButton}
                  >
                    <Text style={styles.cancelText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>
            </Modal>
          </>
        ))}
    </View>
  );
};

export default SectionHeader;

const styles = StyleSheet.create({
  buttonWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    marginLeft: 8,
  },
  gradientButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
  },
  buttonText: {
    color: "white",
    fontSize: 14,
    fontFamily: "Poppins-Medium",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "white",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#1F41BB",
    textAlign: "center",
    marginBottom: 16,
  },
  optionItem: {
    paddingVertical: 14,
    borderRadius: 10,
  },
  optionText: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "Poppins-Regular",
    color: "#333",
  },
  optionTextSelected: {
    color: "#1F41BB",
    fontFamily: "Poppins-SemiBold",
  },
  separator: {
    height: 1,
    backgroundColor: "#E4E4E4",
  },
  cancelButton: {
    marginTop: 24,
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
});
