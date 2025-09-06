import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Image, Text, View } from "react-native";
import PagerView from "react-native-pager-view";
import { goalSlides } from "../../constants";
import Button from "../components/Button";

const GoalSelection = () => {
  const router = useRouter();
  const pagerRef = useRef(null);
  const [page, setPage] = useState(0);

  const handleConfirm = () => {
    if (page < goalSlides.length - 1) {
      pagerRef.current?.setPage(page + 1);
    } else {
      router.push("/(auth)/sign-in");
    }
  };

  return (
    <View className="flex-1 bg-white">
      <Text className="text-center text-xl font-poppins-bold mt-10 text-primary">
        What is your goal ?
      </Text>
      <Text className="text-center font-poppins-light text-secondary px-16 mt-1 mb-2">
        It will help us to choose a best program for you
      </Text>

      <PagerView
        ref={pagerRef}
        style={{ flex: 1, marginVertical: 0 }}
        initialPage={0}
        scrollEnabled={true}
        onPageSelected={(e) => setPage(e.nativeEvent.position)}
        className="px-4"
      >
        {goalSlides.map((item) => (
          <View
            key={item.id}
            className="items-center justify-center  mx-4 rounded-2xl py-10 relative"
          >
            <Image
              source={item.image}
              className="absolute mt-10 mb-4 w-5/6 h-[130%]"
              resizeMode="cover"
            />

            <View className="absolute bottom-16 px-16 items-center ">
              <Text className="text-lg font-poppins-semibold  text-white mb-2 text-center">
                {item.title}
              </Text>
              <Text className="text-md text-white text-center font-poppins-light">
                {item.description}
              </Text>
            </View>
          </View>
        ))}
      </PagerView>

      <View className="px-6 mb-4 mt-6">
        <Button
          variant="primary"
          title={page === goalSlides.length - 1 ? "Confirm" : "Confirm"}
          onPress={handleConfirm}
        />
      </View>
    </View>
  );
};

export default GoalSelection;
