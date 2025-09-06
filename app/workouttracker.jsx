import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import {
  BackIcon,
  LinearGradientBG,
  SettingsIcon,
  workout,
  workoutIcons,
} from "../constants";
import AnimatedModal from "./components/AnimatedModal";
import BannerCard from "./components/BannerCard";
import GradientButton from "./components/GradientButton";
import Header from "./components/Header";
import SectionHeader from "./components/SectionHeader ";
import WorkoutCardHorizontal from "./components/WorkoutCardHorizontal";
import WorkoutCards from "./components/WorkoutCards";
import WorkoutProgressGraph from "./components/WorkoutProgressGraph";

const WorkOutTracker = () => {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      showsVerticalScrollIndicator={false}
    >
      <View style={StyleSheet.absoluteFill}>
        <LinearGradientBG width="100%" height="100%" />
      </View>

      <StatusBar style="light" />
      <View className="mt-8">
        <Header
          variant="secondary"
          title="Workout Tracker"
          titleColor="#fff"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => router.back()}
        />
      </View>

      <WorkoutProgressGraph variant="secondary" />

      <View className="items-center mt-6">
        <AnimatedModal>
          <View className=" mt-2 mb-4">
            <BannerCard
              text="Daily Workout Schedule"
              width={340}
              height={60}
              textColor="#000"
              backgroundColor={["#EAF0FF", "#9DCEFF"]}
              GradientButton={
                <GradientButton
                  title="Check"
                  onPress={() => router.push("../workouttrackerdetails")}
                  style={{ width: 90, height: 30 }}
                  textStyle={{ fontSize: 14, fontFamily: "Poppins-SemiBold" }}
                />
              }
            />
          </View>
          <SectionHeader
            title="Upcoming Workout"
            onPress={() => router.push("workouttracker")}
          />

          <View className="mt-4">
            <WorkoutCards
              Icon={workoutIcons.fullBody}
              title="Fullbody Workout"
              duration="Today, 03:00 pm"
              variant="secondary"
            />
            <WorkoutCards
              Icon={workoutIcons.lowerBody}
              title="Lowerbody Workout"
              duration="June 05, 02:30 pm"
              variant="secondary"
            />
          </View>

          <View className="flex-row items-center justify-between mt-6 px-4 mb-4">
            <Text className="text-lg font-poppins-semibold text-primary">
              What Do You Want To Train
            </Text>
          </View>

          <WorkoutCardHorizontal
            title="Fullbody Workout"
            exercises="11 Exercises"
            duration="32mins"
            Illustration={workout.Fullbody}
            onPress={() => console.log("View more pressed")}
          />
          <WorkoutCardHorizontal
            title="Lowerbody Workout"
            exercises="7 Exercises"
            duration="21mins"
            Illustration={workout.Lowerbody}
            onPress={() => console.log("View more pressed")}
          />
        </AnimatedModal>
      </View>
    </ScrollView>
  );
};

export default WorkOutTracker;
