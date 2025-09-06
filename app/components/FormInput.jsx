import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import moment from "moment";
import { useState } from "react";
import {
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Main reusable input component
const FormInput = ({
  icon,
  label,
  value,
  onChangeText,
  secure = false,
  eyeOpenIcon,
  eyeClosedIcon,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = secure;

  return (
    <View style={styles.inputContainer}>
      <Image source={icon} style={styles.icon} resizeMode="contain" />
      <TextInput
        placeholder={label}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={isPassword && !showPassword}
        style={styles.input}
      />
      {isPassword && (
        <Pressable onPress={() => setShowPassword((prev) => !prev)}>
          <Image
            source={showPassword ? eyeOpenIcon : eyeClosedIcon}
            style={styles.eyeIcon}
            resizeMode="contain"
          />
        </Pressable>
      )}
    </View>
  );
};

export const GenderPicker = ({ selectedGender, onSelectGender }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleGenderSelect = (gender) => {
    onSelectGender(gender);
    setModalVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#F7F8F8",
          borderRadius: 12,
          padding: 14,
          marginBottom: 20,
        }}
      >
        <Image
          source={require("../../assets/icons/2 User.png")}
          style={{ width: 22, height: 22, marginRight: 10 }}
        />
        <Text
          style={{
            fontSize: 14,
            color: selectedGender ? "#1D1617" : "#ADA4A5",
            fontFamily: "Poppins-Medium",
         
          }}
        >
          {selectedGender || "Choose Gender"}
        </Text>
      </TouchableOpacity>

      <Modal transparent animationType="fade" visible={modalVisible}>
        <Pressable
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
          onPress={() => setModalVisible(false)}
        >
          <View
            style={{
              width: "85%",
              backgroundColor: "#fff",
              borderRadius: 20,
              paddingVertical: 24,
              paddingHorizontal: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                marginBottom: 16,
                textAlign: "center",
                color: "#4B5563",
              }}
            >
              Select Gender
            </Text>

            {["Male", "Female"].map((gender) => (
              <TouchableOpacity
                key={gender}
                onPress={() => handleGenderSelect(gender)}
                style={{
                  backgroundColor:
                    selectedGender === gender ? "#92A3FD" : "#F3F4F6",
                  paddingVertical: 12,
                  borderRadius: 12,
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{
                    textAlign: "center",
                    fontSize: 16,
                    color:
                      selectedGender === gender ? "#fff" : "#374151",
                    fontWeight: "600",
                  }}
                >
                  {gender}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

export const DatePickerInput = ({ date, onChange }) => {
  const [showModal, setShowModal] = useState(false);
  const [tempDate, setTempDate] = useState(date || new Date());

  const displayDate = date ? moment(date).format("DD MMM, YYYY") : "Date of Birth";

  return (
    <>
      <TouchableOpacity
        onPress={() => setShowModal(true)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#F7F8F8",
          borderRadius: 12,
          padding: 14,
          marginBottom: 20,
        }}
      >
        <Image
          source={require("../../assets/icons/Calendar.png")}
          style={{ width: 22, height: 22, marginRight: 10 }}
        />
        <Text
          style={{
            fontSize: 16,
            color: date ? "#111827" : "#9CA3AF",
            fontWeight: "500",
          }}
        >
          {displayDate}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "rgba(0, 0, 0, 0.1)",
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
              Select Date of Birth
            </Text>

            <DateTimePicker
              value={tempDate}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "calendar"}
              onChange={(event, selectedDate) => {
                if (selectedDate) setTempDate(selectedDate);
              }}
              maximumDate={new Date()}
              style={{ backgroundColor: "#fff" }}
            />

            <Pressable
              onPress={() => {
                setShowModal(false);
                onChange(tempDate);
              }}
              style={{
                backgroundColor: "#92A3FD",
                marginTop: 15,
                paddingVertical: 12,
                borderRadius: 10,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
                Confirm
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

// Weight Input with KG box outside input
export const WeightInput = ({ value, onChangeText }) => {
  return (
    <View style={styles.rowContainer}>
      <View style={styles.shrunkInputContainer}>
        <Image
          source={require("../../assets/icons/weight-scale 1.png")}
          style={styles.icon}
        />
        <TextInput
          placeholder="Weight"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
        />
      </View>
      <LinearGradient
        colors={["#C58BF2", "#EEA4CE"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.unitBox}
      >
        <Text style={styles.unitText}>KG</Text>
      </LinearGradient>
    </View>
  );
};

// Height Input with CM box outside input
export const HeightInput = ({ value, onChangeText }) => {
  return (
    <View style={styles.rowContainer}>
      <View style={styles.shrunkInputContainer}>
        <Image
          source={require("../../assets/icons/Swap.png")}
          style={styles.icon}
        />
        <TextInput
          placeholder="Height"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
        />
      </View>
      <LinearGradient
        colors={["#C58BF2", "#EEA4CE"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.unitBox}
      >
        <Text style={styles.unitText}>CM</Text>
      </LinearGradient>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F7F7",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 22,
    marginBottom: 20,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 12,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#000",
    fontFamily: "Poppins-Medium",
  },
  placeholder: {
    flex: 1,
    fontSize: 16,
    color: "#999",
  },
  eyeIcon: {
    width: 20,
    height: 20,
    opacity: 0.6,
  },

  unitBox: {
    backgroundColor: "#E1BEE7",
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 16,
    minWidth: 60,
    alignItems: "center",
    justifyContent: "center",
  },

  unitText: {
    fontSize: 14,
    color: "#fff",
    fontFamily: "Poppins-Medium",
  },

  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  shrunkInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F7F7",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 22,
    flex: 1,
    marginRight: 10,
  },
});

export default FormInput;
