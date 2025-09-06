import { Dimensions, ScrollView, Text, View } from 'react-native';
import { LineChart, ProgressChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const HealthDashboard = () => {
  return (
    <ScrollView className="flex-1 bg-white p-4">
      {/* Water Intake */}
      <View className="bg-white rounded-2xl shadow-md p-4 mb-4">
        <Text className="text-lg font-semibold text-gray-700">Water Intake</Text>
        <Text className="text-xl font-bold text-blue-500 mb-4">4 Liters</Text>

        <View className="h-64 w-4 bg-gray-200 rounded-full overflow-hidden mx-auto mb-4">
          <View className="absolute bottom-0 left-0 w-full bg-purple-400" style={{ height: '80%' }} />
        </View>

        <View className="space-y-2">
          <Text className="text-xs text-gray-400">6am - 8am <Text className="text-pink-400">600ml</Text></Text>
          <Text className="text-xs text-gray-400">9am - 11am <Text className="text-pink-400">500ml</Text></Text>
          <Text className="text-xs text-gray-400">11am - 2pm <Text className="text-pink-400">1000ml</Text></Text>
          <Text className="text-xs text-gray-400">2pm - 4pm <Text className="text-pink-400">700ml</Text></Text>
          <Text className="text-xs text-gray-400">4pm - now <Text className="text-pink-400">900ml</Text></Text>
        </View>
      </View>

      {/* Sleep */}
      <View className="bg-white rounded-2xl shadow-md p-4 mb-4">
        <Text className="text-lg font-semibold text-gray-700">Sleep</Text>
        <Text className="text-xl font-bold text-blue-500 mb-4">8h 20m</Text>
        <LineChart
          data={{
            labels: ['12am', '3am', '6am', '9am', '12pm'],
            datasets: [
              {
                data: [0.2, 0.6, 0.8, 0.7, 0.3],
              },
            ],
          }}
          width={screenWidth - 64}
          height={140}
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 2,
            color: () => `rgba(139, 92, 246, 1)`,
            labelColor: () => `#9ca3af`,
            propsForDots: {
              r: '4',
              strokeWidth: '2',
              stroke: '#a78bfa',
            },
          }}
          bezier
          style={{ borderRadius: 12 }}
        />
      </View>

      {/* Calories */}
      <View className="bg-white rounded-2xl shadow-md p-4">
        <Text className="text-lg font-semibold text-gray-700">Calories</Text>
        <Text className="text-xl font-bold text-blue-500 mb-4">760 kCal</Text>
        <View className="items-center">
          <ProgressChart
            data={{ data: [0.77] }}
            width={screenWidth - 64}
            height={150}
            strokeWidth={12}
            radius={45}
            chartConfig={{
              backgroundColor: '#fff',
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              color: () => `rgba(139, 92, 246, 1)`,
              strokeWidth: 2,
            }}
            hideLegend={true}
          />
          <Text className="text-sm text-gray-600 mt-2">230kCal left</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default HealthDashboard;