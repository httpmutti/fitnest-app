import { useRouter } from 'expo-router';
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { workoutIcons } from "../../constants";
import BannerCard from "../components/BannerCard";
import BMIIndicator from "../components/BMIIndicator";
import CaloriesCard from "../components/Caloriescard";
import GradientButton from "../components/GradientButton";
import Header from "../components/Header";
import HeartRateCard from "../components/HeartRateCard";
import SectionHeader from "../components/SectionHeader ";
import SleepCard from "../components/Sleepcard";
import WaterIntakeTracker from "../components/WaterIntake";
import WorkoutCards from "../components/WorkoutCards";
import WorkoutProgressGraph from "../components/WorkoutProgressGraph";

const Home = () => {
  const router = useRouter();
  const [selectedCard, setSelectedCard] = useState(null);
  return (
    <View className="flex-1 bg-background px-4">
      <Header
      variant="primary"
      userName="Stefani Wong"
      onPressRight={() => router.push('../Notifications')}
    />

      {/* Scrollable Content */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-0">
          <BMIIndicator />
        </View>

        <View className="items-center justify-center mt-6">
          <BannerCard
            text="Today Target"
            width={340}
            height={60}
            textColor="#000"
            backgroundColor={["#EAF0FF", "#9DCEFF"]}
            GradientButton={
              <GradientButton
                title="Check"
                 onPress={() => router.push('../ActivityTracker')}
                style={{ width: 90, height: 30 }}
                textStyle={{ fontSize: 14, fontFamily: "Poppins-SemiBold" }}
              />
            }
          />
        </View>

        <View className="mt-10">
          <View className="flex-row items-center  mb-2">
            <Text className="text-primary text-lg font-poppins-semibold">
              Activity Status
            </Text>
          </View>
          <HeartRateCard />
        </View>

        <View className="flex-row mt-10 space-x-4 mb-4">
          {/* Left Side */}
          <View className="flex-1">
            <WaterIntakeTracker />
          </View>

          {/* Right Side */}
          <View className="flex-1 justify-between space-y-8">
            <SleepCard />
            <CaloriesCard />
          </View>
        </View>

        <SectionHeader
          title="Workout Progress"
          variant="secondary"
          onPress={(option) => console.log("Selected:", option)}
        />

        <View className="flex-1 justify-between mb-4">
          <WorkoutProgressGraph />
        </View>

        <SectionHeader
          title="Latest Workout"
          onPress={() => router.push('workouttracker') }
        />
        <View className="space-y-4 mt-4 px-2">
          <WorkoutCards
            className="my-2"
            Icon={workoutIcons.fullBody}
            title="Fullbody Workout"
            calories="180 Calories Burn"
            duration="20 minutes"
            progress={50}
            selected={selectedCard === "fullbody"}
            onPress={() => setSelectedCard("fullbody")}
          />
          <WorkoutCards
            className="my-2"
            Icon={workoutIcons.lowerBody}
            title="Lowerbody Workout"
            calories="200 Calories Burn"
            duration="30 minutes"
            progress={70}
            selected={selectedCard === "lowerbody"}
            onPress={() => setSelectedCard("lowerbody")}
          />
          <WorkoutCards
            className="my-2"
            Icon={workoutIcons.abs}
            title="Ab Workout"
            calories="100 Calories Burn"
            duration="40 minutes"
            progress={70}
            selected={selectedCard === "abs"}
            onPress={() => setSelectedCard("abs")}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;
