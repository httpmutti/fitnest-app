import { LinearGradient } from 'expo-linear-gradient';
import { useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';

const SettingsSection = ({ heading, items }) => {
  return (
    <View
      className="bg-background rounded-2xl p-4 mb-4"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
      }}
    >
      <Text className="text-primary text-lg font-poppins-semibold mb-4">{heading}</Text>

      {items.map((item) => {
        const LeftIcon = item.leftIcon;
        const RightIcon = item.rightIcon;

        const RowContent = (
          <View className="flex-row justify-between items-center py-3">
            <View className="flex-row items-center">
              {LeftIcon && (
                <View className="mr-3">
                  <LeftIcon />
                </View>
              )}
              <Text className="text-secondary text-base">{item.title}</Text>
            </View>

            {item.type === 'switch' ? (
              <CustomSwitch value={item.value} onToggle={item.onToggle} />
            ) : (
              RightIcon && (
                <View>
                  <RightIcon />
                </View>
              )
            )}
          </View>
        );

        return item.type === 'switch' ? (
          <View key={item.id}>{RowContent}</View>
        ) : (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.4}
            onPress={item.onPress || (() => {})}
            
          >
            {RowContent}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const CustomSwitch = ({ value, onToggle }) => {
  const offset = useRef(new Animated.Value(value ? 22 : 2)).current;

  const toggle = () => {
    Animated.timing(offset, {
      toValue: value ? 2 : 22, 
      duration: 200,
      useNativeDriver: false,
    }).start();
    onToggle(!value);
  };

  return (
    <TouchableOpacity
      onPress={toggle}
      activeOpacity={0.8}
      className="w-[58px] h-[30px] rounded-full justify-center px-[2px] overflow-hidden"
    >
      <View className="absolute w-full h-full rounded-full">
        {value ? (
          <LinearGradient
            colors={['#C58BF2', '#EEA4CE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ width: '100%', height: '100%', borderRadius: 999 }}
          />
        ) : (
          <View className="bg-gray-300 w-full h-full rounded-full" />
        )}
      </View>

      <Animated.View
        style={{ left: offset }}
        className="w-[26px] h-[24px] bg-white rounded-full"
      />
    </TouchableOpacity>
  );
};


export default SettingsSection;
