import { Text, TouchableOpacity, View } from 'react-native';
import { Close, DateTime } from '../../constants';

const ReminderCard = ({ message = 'Next Photos Fall On July 08', onClose }) => {
  return (
    <View
      className="rounded-2xl px-4 py-6"
      style={{
        backgroundColor: '#FFE5E5',
        width: '100%',
        position: 'relative',
      }}
    >
      <TouchableOpacity
        onPress={onClose}
        style={{ position: 'absolute', top: 12, right: 12 }}
      >
        <Close />
      </TouchableOpacity>

      {/* Content Row */}
      <View className="flex-row items-center">
        <View className="mr-3">
          <DateTime />
        </View>

        <View className="flex-1">
          <Text className="text-red-600 font-poppins-medium text-md mb-1">Reminder!</Text>
          <Text className="text-black font-poppins-medium">{message}</Text>
        </View>
      </View>
    </View>
  );
};

export default ReminderCard;
