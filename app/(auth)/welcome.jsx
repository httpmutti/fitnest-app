import { Image, SafeAreaView, Text, View } from "react-native";

import { useRouter } from "expo-router";
import Button from "../components/Button";

const Welcome = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Hero Image */}
      <View style={{ alignItems: "center", marginBottom: 10, marginTop: 50 }}>
        <Image
          source={require("../../assets/images/welcome.png")}
          resizeMode="contain"
        />
      </View>

    <View className='px-8 mt-6'>

      <Text className="text-primary text-center mt-0 text-2xl font-poppins-bold mb-4">
        Welcome, Stefani
      </Text>
      <Text className="text-secondary text-center mb-6 text-md font-poppins-regular">
        You are all set now, let’s reach your goals together with us
      </Text>
    </View>

      <View className="mt-20  px-6">
        <Button
          title="Go To Home"
          onPress={() => router.push("/(auth)/goal-selection")}
          variant="primary"
          textClassName="text-base font-poppins-bold text-white text-center"
          className="items-center justify-center rounded-full px-6 py-6"
        />
      </View>
    </SafeAreaView>
  );
};

export default Welcome;
