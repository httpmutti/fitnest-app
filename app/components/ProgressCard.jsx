import { Text, View } from "react-native";
import { CalendarTwo } from "../../constants";
import GradientButton from "./GradientButton";

const ProgressCard = ({ onPressLearnMore }) => {
  return (
    <View
      className="rounded-2xl flex-row justify-between items-center p-4"
      style={{
        backgroundColor: "#EAF0FF",
        width: "100%",
        minHeight: 165,
      }}
    >
      {/* Text Section */}
      <View className="flex-1 pr-3">
        <Text className="text-md font-poppins-medium text-black">
          Track Your Progress Each Month With{" "}
          <Text style={{ color: "#92A3FD", fontFamily: "Poppins-SemiBold" }}>
            Photo
          </Text>
        </Text>

        <View className="mt-4 w-40">
          <GradientButton
            title="Learn More"
            variant="secondary"
            onPress={onPressLearnMore}
            style={{ width: 100, height: 40 }}
            textStyle={{ fontSize: 12, fontFamily: "Poppins-Medium" }}
          />
        </View>
      </View>

      {/* Image Section */}
      <View className="items-end justify-end">
        <CalendarTwo />
      </View>
    </View>
  );
};

export default ProgressCard;
