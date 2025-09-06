import { FlatList, StyleSheet, Text, View } from "react-native";

const StepItem = ({ index, title, description, isLast }) => {
  const stepNumber = (index + 1).toString().padStart(2, "0");

  return (
    <View style={styles.itemContainer}>
      <View style={styles.progressWrapper}>
        <View style={styles.stepNumberWrapper}>
          <Text style={styles.stepNumber}>{stepNumber}</Text>
        </View>

        <View style={styles.progressColumn}>
          <View style={styles.outerCircle}>
            <View style={styles.innerCircle} />
          </View>

          {!isLast && (
            <View style={styles.dotsContainer}>
              {Array.from({ length: 10 }).map((_, i) => (
                <View key={i} style={styles.dot} />
              ))}
            </View>
          )}
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const ProgressStepList = ({ steps }) => {
  return (
    <FlatList
      data={steps}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item, index }) => (
        <StepItem
          index={index}
          title={item.title}
          description={item.description}
          isLast={index === steps.length - 1}
        />
      )}
      contentContainerStyle={styles.listContainer}
    />
  );
};

export default ProgressStepList;

const styles = StyleSheet.create({
  listContainer: {
    paddingVertical: 16,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 36,
  },
  progressWrapper: {
  width: 60,
  flexDirection: "row",
  alignItems: "flex-start",
  justifyContent: "flex-start",
},

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  stepNumber: {
    fontSize: 13,
    color: "#C89CFF",
    fontWeight: "600",
    marginRight: 8,
  },
  outerCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#C89CFF",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  innerCircle: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#C89CFF",
  },
  dottedLine: {
    width: 2,
    height: 60,
    borderStyle: "dotted",
    borderColor: "#C89CFF",
    borderLeftWidth: 2,
    marginTop: 4,
  },
  textContainer: {
    flex: 1,
    paddingLeft: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1D1D1D",
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: "#7B6F72",
    lineHeight: 18,
  },
  dotsContainer: {
    marginTop: 4,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 4,
  },

  dot: {
    width: 2,
    height: 4,
    borderRadius: 1,
    backgroundColor: "#C89CFF",
  },
});
