import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Image, Text, View } from "react-native";
import PagerView from "react-native-pager-view";
import CircularButton from "../app/components/CircularButton";
import { onboarding } from "../constants";

const Welcome = () => {
  const router = useRouter();
  const pagerRef = useRef(null);
  const [page, setPage] = useState(0);

  const handleNext = () => {
    if (page < onboarding.length - 1) {
      pagerRef.current?.setPage(page + 1);
    } else {
      router.push("/(auth)/sign-up");
    }
  };

  return (
    <View className="flex-1 bg-background">
      <PagerView
        ref={pagerRef}
        style={{ flex: 1 }}
        initialPage={0}
        scrollEnabled={true} 
        onPageSelected={(e) => setPage(e.nativeEvent.position)}
      >
        {onboarding.map((item) => (
          <View
            key={item.id}
            className="flex-1 justify-start items-center pt-0"
          >
            <Image source={item.image} className="w-full" resizeMode="cover" />
            <View className="mt-6 items-start px-6">
              <Text className="text-2xl font-poppins-bold text-primary text-center mb-2">
                {item.title}
              </Text>
              <Text className="text-base text-secondary font-poppins-light text-start">
                {item.description}
              </Text>
            </View>
          </View>
        ))}
      </PagerView>

      <View className="absolute bottom-10 right-6">
        <CircularButton
          onPress={handleNext}
          fill={((page + 1) / onboarding.length) * 100}
        />
      </View>
    </View>
  );
};

export default Welcome;
