import { EyeOff, Trash2 } from "lucide-react-native";
import { useState } from "react";
import {
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

const NotificationItem = ({
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  title,
  subtitle,
  variant = "default", // "default" or "card"
  selected = false,
  onPress = () => {},
  onDelete = () => {},
  onHide = () => {},
}) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const isCard = variant === "card";

  const containerClass = isCard
    ? "bg-white rounded-2xl px-4 py-3 shadow-sm my-2"
    : "px-4 py-3";

  const containerStyle = isCard
    ? {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: selected ? 0.1 : 0.05,
        shadowRadius: selected ? 8 : 4,
        elevation: selected ? 6 : 2,
      }
    : {};

  return (
    <View className={`relative ${containerClass}`} style={containerStyle}>
      {/* Transparent overlay to dismiss menu */}
      {menuVisible && !isCard && (
        <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
          <View className="absolute inset-0 z-40" />
        </TouchableWithoutFeedback>
      )}

      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        className="flex-row justify-between items-start"
      >
        {/* Left Icon */}
        <View className="justify-center items-center mr-3">
          <LeftIcon />
        </View>

        {/* Text Content */}
        <View className="flex-1">
          <Text
            numberOfLines={1}
            className="text-base font-poppins-medium text-primary"
          >
            {title}
          </Text>
          <Text className="text-sm font-poppins mt-2 text-[#7B6F72]">
            {subtitle}
          </Text>
        </View>

        {/* Right Icon */}
        <View className="relative">
          <TouchableOpacity
            onPress={() => setMenuVisible((prev) => !prev)}
            className="ml-2 mt-1"
          >
            <RightIcon />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {/* Divider (only in default variant) */}
      {!isCard && <View className="h-px bg-[#DDDADA] mt-4 w-full" />}

      {/* Dropdown Menu (only in default variant) */}
      {menuVisible && !isCard && (
        <View className="absolute top-12 right-4 bg-white border border-gray-200 rounded-lg z-50 w-36">
          <TouchableOpacity
            className="flex-row items-center gap-2 px-4 py-3 border-b border-gray-100"
            onPress={() => {
              setMenuVisible(false);
              onDelete();
            }}
          >
            <Trash2 size={18} color="#EF4444" />
            <Text className="text-red-500 text-sm font-poppins">Delete</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-row items-center gap-2 px-4 py-3"
            onPress={() => {
              setMenuVisible(false);
              onHide();
            }}
          >
            <EyeOff size={18} color="#6B7280" />
            <Text className="text-gray-600 text-sm font-poppins">Hide</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default NotificationItem;
