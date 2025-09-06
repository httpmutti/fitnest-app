import { Image, Text, View } from 'react-native';

const FacingComparison = ({ label, leftImage, rightImage }) => {
  return (
    <View className="mb-6 px-2">
      <Text className="text-center text-base font-medium text-gray-700 mb-2">{label}</Text>
      <View className="flex-row justify-between space-x-2">
        <Image
          source={leftImage}
          className="w-40 h-40 rounded-xl"
          resizeMode="cover"
        />
        <Image
          source={rightImage}
          className="w-40 h-40 rounded-xl"
          resizeMode="cover"
        />
      </View>
    </View>
  );
};

export default FacingComparison;
