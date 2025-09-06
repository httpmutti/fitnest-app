import { router, useNavigation } from "expo-router";
import { FlatList, ScrollView, View } from "react-native";
import { BackIcon, ecerciseImg, SettingsIcon } from "../../constants";
import BannerCard from "../components/BannerCard";
import ExerciseGallery from "../components/ExerciseGallery";
import GradientButton from "../components/GradientButton";
import Header from "../components/Header";
import ProgressCard from "../components/ProgressCard";
import ReminderCard from "../components/ReminderCard";
import SectionHeader from "../components/SectionHeader ";

const data = [
  {
    date: "2 June",
    images: [
      ecerciseImg.exercise1,
      ecerciseImg.exercise2,
      ecerciseImg.exercise3,
    ],
  },
  {
    date: "5 May",
    images: [
      ecerciseImg.exercise4,
      ecerciseImg.exercise5,
      ecerciseImg.exercise6,
    ],
  },
];

const Cam = () => {
  const handleLearnMore = () => {
    // Navigate to another screen, show modal, or open link
    console.log("Learn More clicked");
  };
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-background px-2">
      <View className="mt-8">
        <Header
          variant="secondary"
          title="Progress Photo"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => navigation.goBack()}
        />
      </View>

      <ScrollView className="flex-1 px-4 ">
        <View className="mt-4">
          <ReminderCard
            message="Next Photos Fall On July 08"
            onClose={() => console.log("Reminder closed!")}
          />
        </View>
        <View className=" mt-6">
          <ProgressCard onPressLearnMore={handleLearnMore} />
        </View>
        <View className="items-center justify-center mt-6">
          <BannerCard
            text="Compare my Photo"
            width={340}
            height={60}
            textColor="#000"
            backgroundColor={["#EAF0FF", "#9DCEFF"]}
            GradientButton={
              <GradientButton
                title="Compare"
                variant="secondary"
                onPress={() => router.push("/comparison")}
                style={{ width: 90, height: 30 }}
                textStyle={{ fontSize: 14, fontFamily: "Poppins-Regular" }}
              />
            }
          />
        </View>
        <View className="mb-2 mt-4">

        <SectionHeader
          title="Gallery"
          onPress={() => {
            // navigate to all workouts screen or console.log('Pressed')
          }}
        />
        </View>
        <FlatList
          data={data}
          keyExtractor={(item, index) => item.date + index}
          renderItem={({ item }) => (
            <ExerciseGallery date={item.date} images={item.images} />
          )}
          contentContainerStyle={{ paddingVertical: 16 }}
          showsVerticalScrollIndicator={false}
        />
      </ScrollView>
    </View>
  );
};

export default Cam;
