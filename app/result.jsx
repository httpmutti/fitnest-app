import { router, useNavigation } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { BackIcon, SettingsIcon, ShareIcon } from "../constants";
import Button from "./components/Button";
import Header from "./components/Header";
import PhotoComponent from "./components/PhotoComponent";
import SegmentedToggle from "./components/SegmentedToggle";
import StatisticComponent from "./StatisticComponent";


const Result = () => {
  const navigation = useNavigation();
  const [selected, setSelected] = useState("photo");

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View style={{ marginTop: 32 }}>
        <Header
          variant="secondary"
          title="Result"
          leftIcon={<BackIcon />}
          rightIcon={<SettingsIcon />}
          rightSecondIcon={<ShareIcon />}
          onPressLeft={() => navigation.goBack()}
        />
      </View>

      <View style={{ backgroundColor: "white", paddingHorizontal: 14, paddingTop: 24, flex: 1 }}>
        <SegmentedToggle selected={selected} setSelected={setSelected} />

        <ScrollView showsVerticalScrollIndicator={false}>
          {selected === "photo" ? <PhotoComponent /> : <StatisticComponent />}
        </ScrollView>
      </View>

      <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
        <Button
          title="Back to Home"
          onPress={() => router.push("/home")}
          variant="primary"
          className="items-center justify-center rounded-full"
          disabled={false}
          textClassName="font-poppins-semibold text-lg"
        />
      </View>
    </View>
  );
};

export default Result;
