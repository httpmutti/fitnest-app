import { router, useNavigation } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import {
    BackIcon,
    comparisonIcons,
    SettingsIcon,
    settingsIcons,
} from "../constants";
import BedtimeModal from "./components/BedtimeModal";
import Button from "./components/Button";
import Header from "./components/Header";
import MonthModal from "./components/MonthModal";
import RepeatModal from "./components/RepeatModal";
import SettingsItem from "./components/ScheduleItems";
import SleepDurationModal from "./components/SleepDurationModal";

const Comparison = () => {
  const navigation = useNavigation();

  const [bedtimeVisible, setBedtimeVisible] = useState(false);
  const [sleepVisible, setSleepVisible] = useState(false);
  const [repeatVisible, setRepeatVisible] = useState(false);
  const [monthVisible, setMonthVisible] = useState(false);
  const [vibrate, setVibrate] = useState(true);

  const [bedtime, setBedtime] = useState("-- : --");
  const [sleepDuration, setSleepDuration] = useState("-- : --");
  const [repeatDays, setRepeatDays] = useState("-- : --");
  const [selectedMonth, setSelectedMonth] = useState("-- : --");

  return (
    <View className="flex-1 bg-background px-2">
      <View className="mt-8">
        <Header
          variant="secondary"
          title="Comparision"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          onPressLeft={() => navigation.goBack()}
        />
      </View>

      <ScrollView className="flex-1">
        <View className="p-4">
          <SettingsItem
            title="Bedtime"
            value={bedtime}
            leftIcon={comparisonIcons.BedTime}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setBedtimeVisible(true)}
          />
          <SettingsItem
            title="Hours of sleep"
            value={
              typeof sleepDuration === "string"
                ? sleepDuration
                : `${sleepDuration.hours} hours ${sleepDuration.minutes} minutes`
            }
            leftIcon={comparisonIcons.SleepClock}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setSleepVisible(true)}
          />

          <SettingsItem
            title="Repeat"
            value={repeatDays}
            leftIcon={comparisonIcons.Repeat}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setRepeatVisible(true)}
          />
          <SettingsItem
            title="Vibrate When Alarm Sound"
            type="switch"
            leftIcon={comparisonIcons.Vibrate}
            switchValue={vibrate}
            onToggle={setVibrate}
          />
          <SettingsItem
            title="Select Month 1"
            value={selectedMonth}
            leftIcon={comparisonIcons.Calendar}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setMonthVisible(true)}
          />
          <SettingsItem
            title="Select Month 2"
            value={selectedMonth}
            leftIcon={comparisonIcons.Calendar}
            rightIcon={settingsIcons.Chervon}
            onPress={() => setMonthVisible(true)}
          />

          {/* Modals */}
          <BedtimeModal
            visible={bedtimeVisible}
            onClose={() => setBedtimeVisible(false)}
            onConfirm={(time) =>
              setBedtime(
                new Date(time).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              )
            }
          />
          <SleepDurationModal
            visible={sleepVisible}
            onClose={() => setSleepVisible(false)}
            onConfirm={(duration) => setSleepDuration(duration)}
          />
          <RepeatModal
            visible={repeatVisible}
            onClose={() => setRepeatVisible(false)}
            onConfirm={(days) => setRepeatDays(days)}
          />
          <MonthModal
            visible={monthVisible}
            onClose={() => setMonthVisible(false)}
            onConfirm={(month) => setSelectedMonth(month)}
          />
        </View>
      </ScrollView>
        <View className="px-4 pb-6">
            <Button
            title="Compare"
            onPress={() => router.push("/result")}
            variant="primary"
            className="items-center justify-center rounded-full "
            disabled={false}
            textClassName="font-poppins-semibold text-lg "
            />
        </View>
    </View>
  );
};

export default Comparison;
