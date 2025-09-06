import { Tabs, usePathname, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, View } from "react-native";

import { SearchIcon, tabIcons } from "../../constants";
import "../globals.css";

const TabLayout = () => {
  const router = useRouter();
  const pathname = usePathname();
  const isSearchActive = pathname === "/search";

  return (
    <>
      <StatusBar style="dark" backgroundColor="#FFFFFF" />
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: "#fff",
            height: 60,
            borderTopWidth: 0,
            position: "relative",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.05,
            shadowRadius: 5,
            elevation: 5, // Android shadow
          },
          tabBarIcon: ({ focused }) => {
            const icon = tabIcons[route.name];
            if (!icon) return null;

            return (
              <View style={{ marginTop: 15 }}>
                {focused ? icon.active : icon.inactive}
              </View>
            );
          },
        })}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="cam" />
        <Tabs.Screen name="search" options={{ tabBarButton: () => null }} />
        <Tabs.Screen name="activity" />
        <Tabs.Screen name="profile" />
      </Tabs>

      {/* Floating Search Button */}
      <View className="absolute bottom-0 left-1/2 -translate-x-1/2 z-50">
        <Pressable
          onPress={() => router.push("/search")}
          className={`items-center justify-center ${
            isSearchActive
              ? "shadow-md shadow-blue-300"
              : "shadow-sm shadow-blue-300"
          }`}
        >
          <SearchIcon width={90} height={90} />
        </Pressable>
      </View>
    </>
  );
};

export default TabLayout;
