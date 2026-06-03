import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';

const Screen = ({ children, scroll = true }) => {
  const Wrapper = scroll ? ScrollView : View;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Wrapper
        contentContainerStyle={scroll ? styles.scrollContent : undefined}
        keyboardShouldPersistTaps={scroll ? 'handled' : undefined}
        showsVerticalScrollIndicator={false}
        style={!scroll ? styles.viewContent : undefined}
      >
        {children}
      </Wrapper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 32,
    gap: 20
  },
  viewContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    gap: 20
  }
});

export default Screen;
