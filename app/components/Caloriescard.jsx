import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import GradientProgressRing from './GradientProgressRing';

const CaloriesCard = () => {
  const totalCalories = 990;
  const consumedCalories = 760;

  const [remaining, setRemaining] = useState(null); 

  const handleRemainingUpdate = (consumedValue) => {
    setRemaining(totalCalories - consumedValue);
  };

  return (
    <View style={styles.card}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Calories</Text>
        <MaskedView
          maskElement={
            <Text style={styles.gradientText}>{consumedCalories} kcal</Text>
          }
        >
          <LinearGradient
            colors={['#92A3FD', '#9DCEFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={[styles.gradientText, { opacity: 0 }]}>
              {consumedCalories} kcal
            </Text>
          </LinearGradient>
        </MaskedView>
      </View>

      <View style={styles.ringContainer}>
        <GradientProgressRing
          total={totalCalories}
          consumed={consumedCalories}
          size={100}
          strokeWidth={10}
          onRemainingCalculated={handleRemainingUpdate}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 18,
    width: 160,
    height: 180,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
    marginLeft: 18,
    justifyContent:'space-between'
  },
  textContainer: {
    alignItems: 'flex-start',
    paddingBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    fontFamily: 'Poppins-Medium',
  },
  gradientText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Poppins-SemiBold',
  },
  ringContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
});

export default CaloriesCard;
