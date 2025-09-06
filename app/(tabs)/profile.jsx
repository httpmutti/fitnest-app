import { useNavigation } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import {
  BackIcon,
  foodIcons,
  SettingsIcon,
  settingsIcons,
} from "../../constants";
import Header from "../components/Header";
import ProfileHeader from "../components/ProfileHeader ";
import SettingsSection from "../components/SettingsSection ";

const Profile = () => {
  const navigation = useNavigation();
  const [popupEnabled, setPopupEnabled] = useState(true);

  return (
    <View className="flex-1 bg-background px-2">
      <View className="mt-8">
        <Header
          variant="secondary"
          title="Profile"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => navigation.goBack()}
        />
      </View>

      <ScrollView className="flex-1 px-4 ">
        <View className="pb-6">
          <ProfileHeader
            name="Stefani Wong"
            program="Lose a Fat Program"
            AvatarIcon={foodIcons.Food2}
            buttonTitle="Edit"
            onEdit={() => console.log("Edit pressed")}
            stats={[
              { label: "Height", value: "180cm" },
              { label: "Weight", value: "65kg" },
              { label: "Age", value: "22yo" },
            ]}
          />
        </View>
        <SettingsSection
          heading="Account"
          items={[
            {
              id: "1",
              title: "Personal Data",
              leftIcon: settingsIcons.ProfileS,
              rightIcon: settingsIcons.Chervon,
            },
            {
              id: "2",
              title: "Achievement",
              leftIcon: settingsIcons.Achievement,
              rightIcon: settingsIcons.Chervon,
            },
            {
              id: "3",
              title: "Activity History",
              leftIcon: settingsIcons.Activitty,
              rightIcon: settingsIcons.Chervon,
            },
            {
              id: "4",
              title: "Workout Progress",
              leftIcon: settingsIcons.Workout,
              rightIcon: settingsIcons.Chervon,
            },
          ]}
        />

        <SettingsSection
          heading="Notification"
          items={[
            {
              id: "5",
              title: "Pop-up Notification",
              leftIcon: settingsIcons.NotificationS,
              type: "switch",
              value: popupEnabled,
              onToggle: setPopupEnabled,
            },
          ]}
        />

        <SettingsSection
          heading="Other"
          items={[
            {
              id: "1",
              title: "Contact Us",
              leftIcon: settingsIcons.Message,
              rightIcon: settingsIcons.Chervon,
            },
            {
              id: "2",
              title: "Privacy Policy",
              leftIcon: settingsIcons.Privacy,
              rightIcon: settingsIcons.Chervon,
            },
            {
              id: "3",
              title: "Settings",
              leftIcon: settingsIcons.Setting,
              rightIcon: settingsIcons.Chervon,
            },
          ]}
        />
      </ScrollView>
    </View>
  );
};

export default Profile;
