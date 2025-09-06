import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

const CustomCheckbox = ({ value, onChange, label }) => {
  return (
    <TouchableOpacity
      onPress={() => onChange(!value)}
      className="flex-row items-center mb-5"
    >
      <View className="w-6 h-6 border-2 border-primary rounded justify-center items-center">
        {value ? (
          <Ionicons name="checkmark" size={16} color="#007BFF" />
        ) : (
          <Ionicons name="square-outline" size={20} color="#ccc" />
        )}
      </View>
      <Text className="text-primary ml-4 flex-1 text-sm">{label}</Text>
    </TouchableOpacity>
  );
};

export default CustomCheckbox;
