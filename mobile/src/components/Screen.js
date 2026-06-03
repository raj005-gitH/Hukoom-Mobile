import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../theme/colors';

const Screen = ({ children, scroll = true }) => {
  const Wrapper = scroll ? ScrollView : View;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Wrapper
        contentContainerStyle={scroll ? styles.content : undefined}
        style={!scroll ? styles.content : undefined}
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
  content: {
    flex: 1,
    flexGrow: 1,
    padding: 20,
    gap: 16
  }
});

export default Screen;
