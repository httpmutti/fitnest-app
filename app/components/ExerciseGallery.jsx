import { FlatList, Image, Text, View } from 'react-native';

const ExerciseGallery = ({ date, images = [] }) => {
  return (
    <View className="mb-6 px-2">
      <Text className="text-md font-medium text-secondary mb-2">{date}</Text>
      
      <FlatList
        data={images}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12 }} 
        renderItem={({ item }) => (
          <Image
            source={item}
            className="w-28 h-28 rounded-xl"
            resizeMode="cover"
          />
        )}
      />
    </View>
  );
};

export default ExerciseGallery;
