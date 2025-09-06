import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';
import GradientButton from './GradientButton';

const ProfileHeader = ({ name, program, AvatarIcon, stats, buttonTitle = "Edit", onEdit }) => {
  return (
    <View className="flex-col pt-6 pb-2">
      {/* Top Row */}
      <View className="flex-row justify-between items-center mb-6">
        <View className="flex-row items-center">
          <View className="w-14 h-14 rounded-full overflow-hidden mr-3">
            <AvatarIcon width={56} height={56} />
          </View>
          <View>
            <Text className="text-black font-poppins-semibold text-base">{name}</Text>
            <Text className="text-gray-500 font-poppins-regular text-sm">{program}</Text>
          </View>
        </View>

        <GradientButton
          title={buttonTitle}
          variant='secondary'
          onPress={onEdit}
          style={{ width: 90, height: 30 }}
          textStyle={{ fontSize: 14, fontFamily: 'Poppins-SemiBold' }}
        />
      </View>

      {/* Stats Row */}
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {stats.map((item, index) => (
          <GradientCard key={index} label={item.label} value={item.value} />
        ))}
      </View>
    </View>
  );
};

const GradientCard = ({ label, value }) => {
  return (
    <View
      style={{
        width: 110,
        paddingVertical: 18,
        borderRadius: 20,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,    
        elevation: 3,      
        marginHorizontal: 3,
      }}
    >
      <MaskedView
        maskElement={
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'Poppins-SemiBold',
              color: 'black',
              textAlign: 'center',
            }}
          >
            {value}
          </Text>
        }
      >
        <LinearGradient
          colors={['#92A3FD', '#9DCEFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'Poppins-SemiBold',
              opacity: 0,
              textAlign: 'center',
            }}
          >
            {value}
          </Text>
        </LinearGradient>
      </MaskedView>

      <Text className="text-secondary font-poppins-regular text-sm mt-1 text-center">
        {label}
      </Text>
    </View>
  );
};
;

export default ProfileHeader;
