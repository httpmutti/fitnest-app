import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Stop, LinearGradient as SvgGradient } from 'react-native-svg';

const GradientProgressRing = ({ size = 100, strokeWidth = 10, total = 990, consumed = 760,  }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = consumed / total;
  const strokeDashoffset = circumference * (1 - progress);
  const remaining = total - consumed;



  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Defs>
          <SvgGradient id="grad" x1="1" y1="1" x2="0" y2="0">
            <Stop offset="0%" stopColor="#C58BF2" />
            <Stop offset="100%" stopColor="#B4C0FE" />
          </SvgGradient>
        </Defs>

        {/* Background track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#F0F0F0"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#grad)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          rotation={-90}
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>

      {/* Center gradient circle */}
      <LinearGradient
        colors={['#92A3FD', '#9DCEFF']}
        start={{ x: 1, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={[
          styles.innerCircle,
          {
            width: size * 0.7,
            height: size * 0.7,
            borderRadius: (size * 0.7) / 2,
          },
        ]}
      >
        <Text style={styles.calorieValue}>{remaining}kCal</Text>
        <Text style={styles.leftLabel}>left</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  innerCircle: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calorieValue: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
  },
  leftLabel: {
    color: '#fff',
    fontSize: 10,
  },
});

export default GradientProgressRing;
