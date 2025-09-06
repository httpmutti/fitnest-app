import { StyleSheet, Text, View } from "react-native";

const BannerCard = ({
  text = "Today Target",
  width = 300,
  height = 60,
  textColor = "#000",
  backgroundColor = ["#E0ECFB", "#F5F5FF"],
  borderRadius = 22,
  GradientButton = null,
  containerStyle,
  textStyle,
  buttonContainerStyle,
}) => {
  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius,
          backgroundColor: backgroundColor[0],
        },
        containerStyle,
      ]}
    >
      <Text style={[styles.text, { color: textColor }, textStyle]}>{text}</Text>
      {GradientButton && (
        <View style={[styles.buttonContainer, buttonContainerStyle]}>
          {GradientButton}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: "400",
    fontFamily: "Poppins-Medium",
  },
  buttonContainer: {
    marginLeft: 10,
  },
});

export default BannerCard;
