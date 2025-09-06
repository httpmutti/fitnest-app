import { Text, TouchableOpacity, View } from 'react-native';
import SwitchButton from './SwitchButton';

const SettingsItem = ({
  title,
  value,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  type = 'button',
  onPress = () => {},
  switchValue,
  onToggle,
  bgColor = '#F7F8F8', 
}) => {
  return (
    <TouchableOpacity
      activeOpacity={type === 'switch' ? 1 : 0.6}
      onPress={type === 'switch' ? null : onPress}
      style={{ backgroundColor: bgColor }}
      className="rounded-2xl flex-row justify-between items-center px-4 py-4 mb-3"
    >
      {/* Left Section */}
      <View className="flex-row items-center flex-1">
        {LeftIcon && (
          <View className="mr-3">
            <LeftIcon />
          </View>
        )}
        <Text className="text-gray font-poppins-light">{title}</Text>
      </View>

      {/* Right Section */}
      <View className="flex-row items-center">
        {type === 'switch' ? (
          <SwitchButton value={switchValue} onToggle={onToggle} />
        ) : (
          <>
            <Text className="text-secondary font-poppins-light text-sm mr-2">{value}</Text>
            {RightIcon && <RightIcon />}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default SettingsItem;
