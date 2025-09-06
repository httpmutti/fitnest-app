import { router, useNavigation } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { CloseII, SettingsIcon, VideoSection } from "../constants";
import CustomRepetitionSelector from "./components/CustomRepetitionSelector";
import Header from "./components/Header";
import ProgressStepList from "./components/ProgressStepList";
import SectionHeader from "./components/SectionHeader ";

const steps = [
  {
    title: "Spread Your Arms",
    description:
      "To make the gestures feel more relaxed, stretch your arms as you start this movement. No bending of hands.",
  },
  {
    title: "Rest at The Toe",
    description:
      "The basis of this movement is jumping. Now, what needs to be considered is that you have to use the tips of your feet",
  },
  {
    title: "Adjust Foot Movement",
    description:
      "Jumping Jack is not just an ordinary jump. But, you also have to pay close attention to leg movements.",
  },
  {
    title: "Clapping Both Hands",
    description:
      "This cannot be taken lightly. You see, without realizing it, the clapping of your hands helps you to keep your rhythm while doing the Jumping Jack",
  },
];

const Exercise = () => {
  const navigation = useNavigation();
  const [reps, setReps] = useState(30);
  const options = [29, 30, 31];

  return (
    <View className="flex-1 bg-background px-2">
      <StatusBar style="dark" />
      <View className="mt-8">
        <Header
          variant="secondary"
          leftIcon={<CloseII />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        bounces={false}
        contentContainerStyle={{
          paddingBottom: 40,
          paddingTop: 15,
        }}
        showsVerticalScrollIndicator={false}
        className="bg-white"
      >
        <View className="px-4 w-full">
          <Image
            source={VideoSection}
            style={{
              width: "100%",
              height: 150,
              borderRadius: 18,
            }}
            resizeMode="cover"
          />
          <View className="mt-4 mb-4 px-2">
            <View className="flex-row items-center justify-between">
              <Text className="text-xl font-poppins-semibold text-primary">
                Jumping Jack
              </Text>
            </View>

            <Text className="text-sm text-gray font-poppins-medium mt-1">
              Easy | 320 Calories Burn
            </Text>
          </View>
          <View className="mt-4 mb-4 px-2">
            <View className="flex-row items-center justify-between">
              <Text className="text-xl font-poppins-semibold text-primary">
                Descriptions
              </Text>
            </View>

            <Text className="text-md text-gray font-poppins-regular  mt-3">
              A jumping jack, also known as a star jump and called a
              side-straddle hop in the US military, is a physical jumping
              exercise performed by jumping to a position with the legs spread
              wide.
            </Text>
          </View>
          <View className="mb-2">
            <SectionHeader
              title="How To Do It"
              seeMoreText={`${steps.length} Items`}
              onPress={() => router.push("workouttracker")}
            />
          </View>
          <View className="px-4">
            <ProgressStepList steps={steps} />;
          </View>
        </View>

        <CustomRepetitionSelector
          title="Choose Reps"
          data={options}
          calories={450}
          selectedValue={reps}
          onChange={setReps}
        />
      </ScrollView>
    </View>
  );
};

export default Exercise;
