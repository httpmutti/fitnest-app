import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

import { useRouter } from "expo-router";
import { icons } from "../../constants/index";
import Button from "../components/Button";
import CustomCheckbox from "../components/CustomCheckbox";
import FormInput from "../components/FormInput";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const router = useRouter();

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName.trim() || !lastName.trim()) {
      Toast.show({
        type: "error",
        text1: "Name is required",
        text2: "Please enter your full name",
      });
      return false;
    }

    if (!emailRegex.test(email)) {
      Toast.show({
        type: "error",
        text1: "Invalid Email",
        text2: "Please enter a valid email address",
      });
      return false;
    }

    if (password.length < 6) {
      Toast.show({
        type: "error",
        text1: "Weak Password",
        text2: "Password must be at least 6 characters",
      });
      return false;
    }

    if (!agree) {
      Toast.show({
        type: "error",
        text1: "Terms Not Accepted",
        text2: "Please accept the Terms of Use",
      });
      return false;
    }

    return true;
  };

  const handleRegister = () => {
    if (validateForm()) {
      Toast.show({
        type: "success",
        text1: "Account created",
        text2: "Welcome aboard!",
      });
      // Proceed with registration logic (e.g., API call)
    }
  };

  const handleGooglePress = () => {
    console.log("Icon One Pressed");
  };

  const handleFacebookPress = () => {
    console.log("Icon Two Pressed");
  };
  return (
    <ScrollView
      contentContainerStyle={{ padding: 22 }}
      className="bg-background flex-1"
      keyboardShouldPersistTaps="handled"

    >
      <Text className="text-primary text-center mt-6 text-xl font-poppins-medium">
        Hey there,
      </Text>
      <Text className="text-primary text-center mt-2 text-2xl font-poppins-bold mb-10">
        Create an Account
      </Text>

      <FormInput
        icon={icons.UserIcon}
        label="First Name"
        value={firstName}
        onChangeText={setFirstName}
      />
      <FormInput
        icon={icons.UserIcon}
        label="Last Name"
        value={lastName}
        onChangeText={setLastName}
      />
      <FormInput
        icon={icons.EmailIcon}
        label="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <FormInput
        icon={icons.PasswordIcon}
        label="Password"
        secure
        eyeOpenIcon={icons.EyeOpenIcon}
        eyeClosedIcon={icons.EyeClosedIcon}
        value={password}
        onChangeText={setPassword}
      />

      <View className="flex-row items-start mb-5 mt-3">
        <CustomCheckbox
          value={agree}
          onChange={setAgree}
          label={
            <>
              <Text className="text-secondary font-poppins-light text-sm ml-4">
                By continuing you accept our Privacy Policy and{" "}
              </Text>
              <Text className="text-secondary font-poppins-light underline text-sm">
                Term of Use.
              </Text>
            </>
          }
        />
      </View>

      <Button
        title="Register"
        variant="primary"
        textClassName="text-base font-poppins-bold text-white text-center"
        className="items-center justify-center rounded-full px-6 py-6"
        onPress={() => {
          router.push("/sign-up-phase");
        }}
      />

      <View className="flex-row items-center justify-center mt-6 mb-2">
        <View style={{ flex: 1, height: 1, backgroundColor: "#ccc" }} />
        <Text className="mx-4 text-primary font-poppins-medium">Or</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: "#ccc" }} />
      </View>

      <View className="flex-row items-center justify-center mt-6">
        <TouchableOpacity
          onPress={handleGooglePress}
          style={{ marginRight: 24 }}
        >
          <Image
            source={icons.Google}
            style={{ width: 60, height: 60 }}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleFacebookPress}>
          <Image
            source={icons.Facebook}
            style={{ width: 60, height: 60 }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View className="mt-10 flex-row justify-center">
        <Text className="text-primary font-poppins-medium">
          Already have an account?{" "}
        </Text>
        <TouchableOpacity onPress={() => router.push("/sign-in")}>
          <Text className="text-purple-300 font-poppins-medium">Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SignUp;
