import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import Button from "../components/Button";
import {
  DatePickerInput,
  GenderPicker,
  HeightInput,
  WeightInput,
} from "../components/FormInput";

const SignUpPhase = () => {
  const [gender, setGender] = useState(null);
  const [dob, setDob] = useState(new Date());
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 5 : 0}
      >
        <ScrollView
          contentContainerStyle={{ padding: 10, paddingTop: 0 }}
          className="bg-background flex-1"
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Image */}
          <View
            style={{ alignItems: "center", marginBottom: 10, marginTop: -10 }}
          >
            <Image
              source={require("../../assets/images/sign-up-section.png")}
              resizeMode="contain"
            />
          </View>

          <Text className="text-primary text-center mt-0 text-2xl font-poppins-bold mb-4">
            Let's complete your profile
          </Text>
          <Text className="text-secondary text-center mb-6 text-md font-poppins-regular">
            It will help us to know more about you!
          </Text>
          <View className="px-4">
            <GenderPicker selectedGender={gender} onSelectGender={setGender} />
            <DatePickerInput date={dob} onChange={setDob} />
            <WeightInput value={weight} onChangeText={setWeight} />
            <HeightInput value={height} onChangeText={setHeight} />

            <View className="mt-6 mb-2">
              <Button
                title="Next"
                onPress={() => router.push("/(auth)/goal-selection")}
                variant="primary"
                textClassName="text-base font-poppins-bold text-white text-center"
                className="items-center justify-center rounded-full px-6 py-6"
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpPhase;
