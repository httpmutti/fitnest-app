import { Text, TouchableOpacity, View } from 'react-native';
import { NotificationIcon } from '../../constants';

const Header = ({
  variant = 'primary',
  title = '',
  leftIcon,
  rightIcon,
  rightSecondIcon,
  userName = 'Stefani Wong',
  onPressLeft = () => {},
  onPressRight = () => {},
  onPressSecondRight = () => {},
  titleColor = '#000', // New prop for dynamic title color
}) => {
  if (variant === 'primary') {
    return (
      <View className="flex-row justify-between items-center">
        <View>
          <Text className="text-lg text-secondary font-poppins-light">
            Welcome Back,
          </Text>
          <Text
            className="text-xl font-poppins-semibold"
            style={{ color: titleColor }}
          >
            {userName}
          </Text>
        </View>
        <TouchableOpacity className="shadow-sm mb-5" onPress={onPressRight}>
          <NotificationIcon width={80} height={80} />
        </TouchableOpacity>
      </View>
    );
  }

  // Secondary Variant
  return (
    <View className="relative justify-center items-center h-14">
      {/* Left Icon */}
      <TouchableOpacity onPress={onPressLeft} className="absolute left-4">
        {leftIcon}
      </TouchableOpacity>

      {/* Centered Title */}
      <Text
        className="text-xl font-poppins-semibold absolute left-1/2 -translate-x-1/2"
        style={{ color: titleColor }}
      >
        {title}
      </Text>

      {/* Right Icons */}
      <View className="absolute right-4 flex-row items-center">
        {rightSecondIcon && (
          <TouchableOpacity onPress={onPressSecondRight} className="mr-3">
            {rightSecondIcon}
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={onPressRight}>{rightIcon}</TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;
