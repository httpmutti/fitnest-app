import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

const ProgressBar = ({ label = "Average Progress", percent = 62, status = "Good" }) => {
  const clampedPercent = Math.min(Math.max(percent, 0), 100);

  return (
    <View style={styles.wrapper}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.status}>{status}</Text>
      </View>

      {/* Progress Track */}
      <View style={styles.track}>
        {/* Filled Progress */}
        <View style={[styles.fillWrapper, { width: `${clampedPercent}%` }]}>
          <LinearGradient
            colors={['#92A3FD','#C58BF2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          >
            <Text style={styles.percentText}>{`${clampedPercent}%`}</Text>
          </LinearGradient>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  label: {
    fontSize: 14,
    paddingBottom: 4,
    color: '#000',
    fontFamily: 'Poppins-SemiBold',
  },
  status: {
    fontSize: 12,
    color: '#22c55e', 
    fontFamily: 'Poppins-Medium',
  },
  track: {
    width: '100%',
    height: 20,
    backgroundColor: '#F7F8F8',
    borderRadius: 999,
    overflow: 'hidden',
    position: 'relative',
  },
  fillWrapper: {
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
  },
  gradient: {
    height: '100%',
    width: '100%',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentText: {
    fontSize: 10,
    color: '#fff',
    fontFamily: 'Poppins-Medium',
  },
});

export default ProgressBar;
