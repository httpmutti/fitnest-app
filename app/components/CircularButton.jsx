import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

const CircularButton = ({ onPress, fill = 75 }) => {
  return (
    <AnimatedCircularProgress
      size={70}
      width={3}
      fill={fill}
      tintColor="#92A3FD"
      backgroundColor="#ffffff20"
      rotation={0}
      lineCap="round"
    >
      {() => (
        <Pressable onPress={onPress} style={styles.pressable}>
          <LinearGradient
            colors={['#92A3FD', '#9DCEFF']}
            style={styles.gradient}
          >
            <Ionicons name="chevron-forward" size={28} color="#fff" />
          </LinearGradient>
        </Pressable>
      )}
    </AnimatedCircularProgress>
  );
};

const styles = StyleSheet.create({
  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    borderRadius: 30,
  },
  gradient: {
    width: 50,
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CircularButton;
