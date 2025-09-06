import { useNavigation } from "expo-router";
import { ScrollView, View } from "react-native";
import { BackIcon, DotsIcon, SettingsIcon, workoutIcons } from "../constants";
import Header from "./components/Header";
import NotificationItem from "./NotificationItem";

const Notifications = () => {
  const navigation = useNavigation();
  return (
    <View className="flex-1 bg-background px-2">
      <View className="mt-8">
        <Header
          variant="secondary"
          title="Notifications"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40, marginTop: 15 }}
        showsVerticalScrollIndicator={false}
        className="bg-white"
      >
        <NotificationItem
          leftIcon={workoutIcons.fullBody}
          rightIcon={DotsIcon}
          title="Hey, it’s time for lunch"
          subtitle="About 1 minute ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.lowerBody}
          rightIcon={DotsIcon}
          title="Don’t miss your lowerbody workout"
          subtitle="About 3 hours ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.abs}
          rightIcon={DotsIcon}
          title="Hey, let’s add some meals for your b..."
          subtitle="About 3 hours ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.fullBody}
          rightIcon={DotsIcon}
          title="Congratulations, You have finished A..."
          subtitle="29 May"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.fullBody}
          rightIcon={DotsIcon}
          title="Hey, it’s time for lunch"
          subtitle="About 1 minute ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.lowerBody}
          rightIcon={DotsIcon}
          title="Don’t miss your lowerbody workout"
          subtitle="About 3 hours ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.abs}
          rightIcon={DotsIcon}
          title="Hey, let’s add some meals for your b..."
          subtitle="About 3 hours ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.fullBody}
          rightIcon={DotsIcon}
          title="Congratulations, You have finished A..."
          subtitle="29 May"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.fullBody}
          rightIcon={DotsIcon}
          title="Hey, it’s time for lunch"
          subtitle="About 1 minute ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.lowerBody}
          rightIcon={DotsIcon}
          title="Don’t miss your lowerbody workout"
          subtitle="About 3 hours ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.abs}
          rightIcon={DotsIcon}
          title="Hey, let’s add some meals for your b..."
          subtitle="About 3 hours ago"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
        <NotificationItem
          leftIcon={workoutIcons.fullBody}
          rightIcon={DotsIcon}
          title="Congratulations, You have finished A..."
          subtitle="29 May"
          onDelete={() => console.log("Deleted")}
          onHide={() => console.log("Hidden")}
        />
      </ScrollView>
    </View>
  );
};

export default Notifications;
