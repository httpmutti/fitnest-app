import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../app/components/Button";
import { goalSlides } from "../constants";

const { width, height } = Dimensions.get("window");
const itemWidth = width * 0.8;
const itemHeight = height * 0.75;
const padding = (width - itemWidth) / 2;
const offset = itemWidth;

const GoalSelection = () => {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState({
    current: 0,
    previous: null,
  });
  const scrollX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef(null);

  useEffect(() => {
    animate();
  }, [activeIndex]);

  const animate = () => {
    scale.setValue(0);
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 1,
      bounciness: 15,
    }).start();
  };

  const onScroll = (e) => {
    const x = e.nativeEvent.contentOffset.x;
    const newIndex = Math.floor(x / itemWidth + 0.5);
    if (activeIndex.current !== newIndex) {
      setActiveIndex({ current: newIndex, previous: activeIndex.current });
    }
  };

  const handleConfirm = () => {
    if (activeIndex.current < goalSlides.length - 1) {
      scrollRef.current?.scrollTo({
        x: (activeIndex.current + 1) * offset,
        animated: true,
      });
    } else {
      router.push("/(auth)/sign-in");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.heading}>What is your goal?</Text>
        <Text style={styles.subHeading}>
          It will help us to choose a best program for you
        </Text>
      </View>

      {/* Animated Backgrounds */}
      {goalSlides.map((slide, i) => (
        <Animated.View
          key={slide.id}
          style={[
            styles.bgCircle,
            {
              backgroundColor: slide.bgColor || "#FFFFFF",
              zIndex: i === activeIndex.current ? 0 : -1,
              transform: [{ scale: i === activeIndex.current ? scale : 1 }],
            },
          ]}
        />
      ))}

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        decelerationRate="fast"
        snapToInterval={offset}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollView}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false, listener: onScroll }
        )}
      >
        {goalSlides.map((slide, i) => (
          <Item key={slide.id} data={slide} i={i} scrollX={scrollX} />
        ))}
      </Animated.ScrollView>

      <View style={styles.buttonWrapper}>
        <Button
          variant="primary"
          title={
            activeIndex.current === goalSlides.length - 1 ? "Confirm" : "Next"
          }
          onPress={handleConfirm}
        />
      </View>
    </View>
  );
};

function Item({ i, data, scrollX }) {
  const scale = scrollX.interpolate({
    inputRange: [(i - 1) * offset, i * offset, (i + 1) * offset],
    outputRange: [0.9, 1, 0.9],
    extrapolate: "clamp",
  });

  return (
    <Animated.View style={[styles.item, { transform: [{ scale }] }]}>
      <Image source={data.image} style={styles.image}  />
      <View style={styles.textWrapper}>
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.description}>{data.description}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  headerContainer: {
    position: "absolute",
    top: -20,
    left: 0,
    right: 0,
    zIndex: 10,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  heading: {
    color: "black",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 40,
  },
  subHeading: {
    color: "#ccc",
    textAlign: "center",
    marginTop: 3,
    paddingHorizontal: 32,
    fontSize: 14,
  },
  scrollView: {
    paddingHorizontal: padding,
    alignItems: "center",
    paddingVertical: 20,
    zIndex: 1,
  },
  item: {
    width: itemWidth,
    height: itemHeight,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "flex-end",
    alignItems: "center",
    overflow: "hidden",
    marginTop: 85,
  },
  image: {
    position: "absolute",
    width: "120%",
    height: "100%",
    resizeMode: "cover",

  },
  textWrapper: {
    padding: 20,
    width: "100%",
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 18,
  },
  description: {
    color: "#eee",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 25,
  },

  buttonWrapper: {
    paddingHorizontal: 24,
    marginBottom: 4,
    marginTop: 10,
  },
});

export default GoalSelection;
