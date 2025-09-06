import WheelPicker from "@quidone/react-native-wheel-picker";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { FireIcon } from "../../constants";

const repetitions = [29, 30, 31];

export default function RepetitionWheel() {
  const [value, setValue] = useState(repetitions[1]); 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Repetitions</Text>

      <View style={styles.pickerBorderWrapper}>
        <View style={styles.borderLineTop} />
        <View style={styles.borderLineBottom} />

        <WheelPicker
          style={styles.picker}
          data={repetitions.map((v) => ({ label: v, value: v }))}
          value={value}
          itemHeight={60}
          visibleItemCount={3}
          onValueChanged={({ item }) => setValue(item.value)}
          renderItem={({ item, isSelected }) => (
            <View style={styles.itemRow}>
              <FireIcon
               
                color={isSelected ? "#FF6C44" : "#F8C9B1"}
              />
              <View style={styles.textBlock}>
                <View style={styles.caloriesRow}>
                  <Text
                    style={[
                      styles.calText,
                      isSelected ? styles.on : styles.off,
                    ]}
                  >
                    450 Calories Burn
                  </Text>
                  <Text
                    style={[
                      styles.numText,
                      isSelected ? styles.onNumber : styles.offNumber,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
                {isSelected && <Text style={styles.unitText}>times</Text>}
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#000",
    paddingLeft: 16,
  },
  pickerBorderWrapper: {
    width: 360,
    height: 180,
    alignSelf: "center",
    justifyContent: "center",
  },
  borderLineTop: {
    position: "absolute",
    top: 60,
    left: 15,
    right: 15,
    height: 1,
    backgroundColor: "#DDDADA",
    zIndex: 1,
  },
  borderLineBottom: {
    position: "absolute",
    bottom: 60,
    left: 15,
    right: 15,
    height: 1,
    backgroundColor: "#DDDADA",
    zIndex: 1,
  },
  picker: {
    width: 360,
    height: 180,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  textBlock: {
    marginLeft: 16,
    alignItems: "flex-start",
  },
  caloriesRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  calText: {
    fontSize: 14,
  },
  numText: {
    fontSize: 18,
  },
  unitText: {
    fontSize: 12,
    marginTop: 4,
    color: "#ADA4A5",
  },
  on: {
    color: "#ADA4A5",
    fontWeight: "500",
  },
  onNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ADA4A5",
  },
  off: {
    color: "#ADA4A5",
  },
  offNumber: {
    fontSize: 20,
    color: "#ADA4A5",
  },
});
