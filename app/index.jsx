import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Button from "../app/components/Button";


export default function Index() {
  const router = useRouter();
  return (
    <LinearGradient
      colors={["#92A3FD", "#9DCEFF"]}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 0 }}
      style={styles.container}
    >
      <StatusBar style="dark" />

      <View style={styles.content}>
        <Text style={styles.title}>
          Fitnest
          <Text style={styles.highlight}>X</Text>
        </Text>
        <Text style={styles.subtitle}>Everybody Can Train</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Get Started"
           onPress={() => router.push("/home")}
          variant="seondary" 
            className=" bg-white items-center justify-center rounded-full "
          disabled={false}
          textClassName="font-poppins-semibold text-lg "
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 40,
    fontFamily: "Poppins-SemiBold",
    color: "#1D1617",
  },
  highlight: {
    color: "#FFFFFF",
    fontSize: 50,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 20,
    fontFamily: "Poppins",
    color: "#ADA4A5",
  },
});
