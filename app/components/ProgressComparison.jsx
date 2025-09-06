import { StyleSheet, Text, View } from 'react-native';

const ProgressComparison = ({ label, mayPercent, junePercent }) => {
  const total = mayPercent + junePercent;
  const mayWidth = `${(mayPercent / total) * 100}%`;
  const juneWidth = `${(junePercent / total) * 100}%`;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.percentageRow}>
        <Text style={styles.percent}>{mayPercent}%</Text>
        <Text style={styles.percent}>{junePercent}%</Text>
      </View>

      <View style={styles.barBackground}>
        <View style={[styles.mayBar, { width: mayWidth }]} />
        <View style={[styles.juneBar, { width: juneWidth }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  label: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937', // text-gray-800
    marginBottom: 8,
  },
  percentageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  percent: {
    fontSize: 14,
    color: '#6b7280', // text-gray-500
  },
  barBackground: {
    height: 12,
    width: '100%',
    backgroundColor: '#e5e7eb', // bg-gray-200
    borderRadius: 9999,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  mayBar: {
    backgroundColor: '#f9a8d4', // bg-pink-300
    height: '100%',
  },
  juneBar: {
    backgroundColor: '#60a5fa', // bg-blue-400
    height: '100%',
  },
});

export default ProgressComparison;
