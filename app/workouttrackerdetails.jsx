import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  BackIcon,
  comparisonIcons,
  itemsIcons,
  LinearGradientBG,
  Love,
  setIcons,
  SettingsIcon,
  settingsIcons,
  WorkoutDetailsImg,
} from "../constants";
import AnimatedModal from "./components/AnimatedModal";
import Button from "./components/Button";
import DayTimeMonthModal from "./components/DayTimeMonthModal";
import DifficultyLevelModal from "./components/DifficultyLevelModal ";
import Header from "./components/Header";
import SettingsItem from "./components/ScheduleItems";
import SectionHeader from "./components/SectionHeader ";

const equipmentItems = [
  { id: "1", title: "Barbell", Icon: itemsIcons.Dumble },
  { id: "2", title: "Skipping Rope", Icon: itemsIcons.Rope },
  { id: "3", title: "Bottle 1 Litre", Icon: itemsIcons.Bottle },
];

const exerciseSteps = [
  {
    id: "1",
    icon: setIcons.Set1,
    title: "Warm Up",
    subtitle: "05:00",
  },
  {
    id: "2",
    icon: setIcons.Set2,
    title: "Jumping Jack",
    subtitle: "12x",
  },
  {
    id: "3",
    icon: setIcons.Set3,
    title: "Skipping",
    subtitle: "15x",
  },
  {
    id: "4",
    icon: setIcons.Set4,
    title: "Squats",
    subtitle: "20x",
  },
  {
    id: "5",
    icon: setIcons.Set5,
    title: "Arm Raises",
    subtitle: "00:53",
  },
  {
    id: "6",
    icon: setIcons.Set6,
    title: "Rest and Drink",
    subtitle: "02:00",
  },
  {
    id: "7",
    icon: setIcons.Set7,
    title: "Incline Push-Ups",
    subtitle: "12x",
  },
  {
    id: "8",
    icon: setIcons.Set8,
    title: "Push-Ups",
    subtitle: "15x",
  },
];

const WorkOutTrackerDetails = () => {
  const [dtmVisible, setDtmVisible] = useState(false);
  const [dtmSelection, setDtmSelection] = useState("-- : --");
  const [difficultyVisible, setDifficultyVisible] = useState(false);
  const [difficultyLevel, setDifficultyLevel] = useState("Select Level");
  const RightArrow = setIcons.Corvet;
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      showsVerticalScrollIndicator={false}
    >
      <View style={StyleSheet.absoluteFill}>
        <LinearGradientBG width="100%" height="100%" />
      </View>

      <StatusBar style="light" />
      <View className="mt-8 items">
        <Header
          variant="secondary"
          title="Workout Tracker"
          titleColor="#fff"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => router.back()}
        />
      </View>
      <View className="px-8">
        <WorkoutDetailsImg />
      </View>
      <View className="items-center">
        <AnimatedModal>
          <View className=" mt-2 mb-4">
            <View className=" px-4 mb-4">
              <View className="flex-row items-center justify-between">
                <Text className="text-xl font-poppins-semibold text-primary">
                  Fullbody Workout
                </Text>

                {/* Icon on the right side */}
                <TouchableOpacity activeOpacity={0.8} onPress={() => {}}>
                  <Love />
                </TouchableOpacity>
              </View>

              {/* Subtitle just below title */}
              <Text className="text-sm text-secondary font-poppins-medium mt-0.5">
                11 Exercises | 32mins | 320 Calories Burn
              </Text>
            </View>
          </View>

          <SettingsItem
            title="Select Date & Time"
            bgColor="#EAF0FF"
            value={
              typeof dtmSelection === "object"
                ? `${dtmSelection.day} ${dtmSelection.month}, ${dtmSelection.time}`
                : dtmSelection
            }
            leftIcon={comparisonIcons.Calendar}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setDtmVisible(true)}
          />

          <DayTimeMonthModal
            visible={dtmVisible}
            onClose={() => setDtmVisible(false)}
            onConfirm={(data) => setDtmSelection(data)}
          />

          <SettingsItem
            title="Difficulty Level"
            bgColor="#F7EAFA"
            value={difficultyLevel}
            leftIcon={comparisonIcons.Difficulty}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setDifficultyVisible(true)}
          />

          <DifficultyLevelModal
            visible={difficultyVisible}
            onClose={() => setDifficultyVisible(false)}
            onConfirm={(level) => setDifficultyLevel(level)}
          />

          <View className="mb-6">
            <SectionHeader
              title="You'll Need"
              seeMoreText={`${equipmentItems.length} Items`}
              onPress={() => router.push("workouttracker")}
            />
          </View>

          <FlatList
            data={equipmentItems}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => {
              const IconComponent = item.Icon;
              return (
                <View style={{ marginHorizontal: 8, alignItems: "flex-start" }}>
                  <Pressable
                    style={{
                      width: 128,
                      height: 120,
                      backgroundColor: "#F7F8F8",
                      borderRadius: 14,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <IconComponent />
                  </Pressable>
                  <Text
                    style={{
                      marginTop: 6,
                      fontSize: 14,
                      fontWeight: "500",
                      textAlign: "left",
                      paddingLeft: 4,
                      width: 128,
                    }}
                  >
                    {item.title}
                  </Text>
                </View>
              );
            }}
            keyExtractor={(item) => item.id}
          />

           <View className="mb-6 mt-4">
            <SectionHeader
              title="Exercise"
              seeMoreText= "3 Sets"
              onPress={() => router.push("exercise")}
            />
          </View>
            <View className="px-2 ">
                <FlatList
            data={exerciseSteps}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  activeOpacity={0.10}
                  onPress={() => {
                    // Handle press here (e.g., navigate or show details)
                    console.log("Pressed:", item.title);
                  }}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginVertical: 12,
                  }}
                >
                  {/* Left Image Icon */}
                  <Image
                    source={item.icon}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 12,
                    }}
                    resizeMode="cover"
                  />

                  {/* Title and Subtitle */}
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={{ fontSize: 16, fontWeight: "600" }}>
                      {item.title}
                    </Text>
                    <Text style={{ fontSize: 14, color: "#666", marginTop: 4 }}>
                      {item.subtitle}
                    </Text>
                  </View>

                  {/* Right Arrow as SVG Icon Component */}
                  <RightArrow />
                </TouchableOpacity>
              );
            }}
            ListHeaderComponent={() => (
              <Text
                style={{
                  marginBottom: 8,
                  fontWeight: "600",
                  fontSize: 15,
                  paddingTop: 8,
                }}
              >
                Set 1
              </Text>
            )}
          />
            </View>
            <View className="mt-10">
                <Button
                title="Compare"
                onPress={() => router.push("/result")}
                variant="primary"
                className="items-center justify-center rounded-full "
                disabled={false}
                textClassName="font-poppins-semibold text-lg "
                />
            </View>
        </AnimatedModal>
      </View>
    
    </ScrollView>
  );
};

export default WorkOutTrackerDetails;
