import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MODAL_MAX_HEIGHT = SCREEN_HEIGHT * 0.97; 

const AnimatedModal = ({ children }) => {
  return (
    <View style={[styles.modal, { maxHeight: MODAL_MAX_HEIGHT }]}>
      {/* Drag Handle */}
      <View style={styles.dragHandleContainer}>
        <View style={styles.dragHandle} />
      </View>

      {/* Scrollable content inside modal */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  modal: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    overflow: 'hidden',
    elevation: 5,
  },
  dragHandleContainer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 10,
  },
  dragHandle: {
    width: 50,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  scrollContent: {
    justifyContent: 'flex-start',
    paddingBottom: 20,
    paddingTop: 16,
  },
});

export default AnimatedModal;
