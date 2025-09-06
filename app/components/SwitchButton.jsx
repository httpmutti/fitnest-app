import { LinearGradient } from "expo-linear-gradient";
import { useRef } from "react";
import { Animated, TouchableOpacity, View } from "react-native";

const SwitchButton = ({ value, onToggle }) => {
  const offset = useRef(new Animated.Value(value ? 22 : 2)).current;

  const toggle = () => {
    Animated.timing(offset, {
      toValue: value ? 2 : 22,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onToggle(!value);
  };

  return (
    <TouchableOpacity
      onPress={toggle}
      activeOpacity={0.8}
      className="w-[58px] h-[30px] rounded-full justify-center px-[2px] overflow-hidden"
    >
      <View className="absolute w-full h-full rounded-full">
        {value ? (
          <LinearGradient
            colors={["#C58BF2", "#EEA4CE"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ width: "100%", height: "100%", borderRadius: 999 }}
          />
        ) : (
          <View
            style={{ backgroundColor: "#DAD7D7" }}
            className="w-full h-full rounded-full"
          />
        )}
      </View>

      <Animated.View
        style={{ left: offset }}
        className="w-[26px] h-[24px] bg-white rounded-full"
      />
    </TouchableOpacity>
  );
};

export default SwitchButton;
