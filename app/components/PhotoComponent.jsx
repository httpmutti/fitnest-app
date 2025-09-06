import { Text, View } from "react-native";
import { ecerciseImg } from "../../constants";
import FacingComparison from "./FacingComparison";
import ProgressBar from "./ProgressBar";

const PhotoComponent = () => (
  <View style={{ marginTop: 24, marginBottom: 32 }}>
    <View style={{ marginBottom: 16 }}>
      <ProgressBar percent={62} status="Good" />
    </View>

    <View className="flex-row justify-between px-8 mb-4">
      <Text className="text-base font-semibold text-gray-500">May</Text>
      <Text className="text-base font-semibold text-gray-500">June</Text>
    </View>

    <FacingComparison
      label="Front Facing"
      leftImage={ecerciseImg.exercise1}
      rightImage={ecerciseImg.exercise4}
    />
    <FacingComparison
      label="Back Facing"
      leftImage={ecerciseImg.exercise2}
      rightImage={ecerciseImg.exercise5}
    />
    <FacingComparison
      label="Left Facing"
      leftImage={ecerciseImg.exercise3}
      rightImage={ecerciseImg.exercise6}
    />
    <FacingComparison
      label="Right Facing"
      leftImage={ecerciseImg.exercise7}
      rightImage={ecerciseImg.exercise8}
    />
  </View>
);

export default PhotoComponent;
