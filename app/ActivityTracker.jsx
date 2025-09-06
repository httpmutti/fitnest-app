import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import {
    BackIcon,
    Boots,
    DotsIcon,
    foodIcons,
    Glass,
    SettingsIcon
} from "../constants";
import BannerCard from "./components/BannerCard";
import GradientButton from "./components/GradientButton";
import Header from "./components/Header";
import SectionHeader from "./components/SectionHeader ";
import WeeklyProgressChart from "./components/WeeklyProgressChart";
import NotificationItem from "./NotificationItem";

const ActivityTracker = () => {
  const navigation = useNavigation();

  const InfoBox = ({ icon: Icon, title, subtitle, style }) => (
    <View style={[styles.infoBox, style]}>
      <View style={styles.iconContainer}>
        <Icon />
      </View>
      <View>
        <MaskedView
          maskElement={
            <Text style={[styles.title, { backgroundColor: "transparent" }]}>
              {title}
            </Text>
          }
        >
          <LinearGradient
            colors={["#92A3FD", "#9DCEFF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={[styles.title, { opacity: 0 }]}>{title}</Text>
          </LinearGradient>
        </MaskedView>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-background px-2">
      <View className="mt-8">
        <Header
          variant="secondary"
          title="Activity Tracker"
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
        <View style={styles.bannerWrapper}>
          <BannerCard
            text="Today Target"
            width={340}
            height={200}
            textStyle={{
              fontFamily: "Poppins-SemiBold",
              marginTop: 20,
              paddingHorizontal: 6,
            }}
            textColor="#000"
            backgroundColor={["#EAF0FF", "#9DCEFF"]}
            containerStyle={{ alignItems: "flex-start" }}
            buttonContainerStyle={{ marginTop: 20, paddingHorizontal: 6 }}
            GradientButton={
              <GradientButton
                title="+"
                onPress={() => {}}
                variant="secondary"
                style={{ width: 40, height: 40, borderRadius: 5 }}
                textStyle={{
                  fontSize: 18,
                  fontFamily: "Poppins-Regular",
                  paddingHorizontal: 6,
                }}
              />
            }
          />

          {/* Info Boxes positioned over BannerCard */}
          <View style={styles.infoOverlay}>
            <InfoBox icon={Glass} title="8L" subtitle="Water Intake" />
            <InfoBox icon={Boots} title="2400" subtitle="Foot Steps" />
          </View>
        </View>

        <View>
          <SectionHeader
            title="Activity Progress"
            variant="secondary"
            onPress={(option) => console.log("Selected:", option)}
          />
          <WeeklyProgressChart />
        </View>

        <SectionHeader
          title="Activity Progress"
          variant="primary"
          onPress={(option) => console.log("Selected:", option)}
        />
        <View className="px-4 mt-6">
          <NotificationItem
            variant="card"
            selected
            title="Drinking 300ml Water"
            subtitle="About 3 minutes ago"
            leftIcon={foodIcons.Food2}
            rightIcon={DotsIcon}
          />
          <NotificationItem
            variant="card"
            selected
            title="Eat Snack (Fitbar)"
            subtitle="About 10 minutes ago"
            leftIcon={foodIcons.Food1}
            rightIcon={DotsIcon}
          />
          <NotificationItem
            variant="card"
            selected
            title="Eat Freis (KFC)"
            subtitle="About 14 minutes ago"
            leftIcon={foodIcons.Food2}
            rightIcon={DotsIcon}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  bannerWrapper: {
    alignItems: "center",
    marginTop: 16,
    position: "relative",
  },
  infoOverlay: {
    position: "absolute",
    bottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "85%",
  },
  infoBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    height: 90,
    borderRadius: 20,
    paddingHorizontal: 16,
    marginHorizontal: 6,
    elevation: 3,
  },
  iconContainer: {
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontFamily: "Poppins-Medium",
    color: "#000",
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#7B6F72",
  },
});

export default ActivityTracker;
