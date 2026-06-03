import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/Screen';
import colors from '../../theme/colors';

const values = [
  {
    title: 'Our vision',
    text: 'To make trusted local services simple, reliable, and accessible for every household.'
  },
  {
    title: 'Our mission',
    text: 'Hukoom connects people with skilled local heroes through a clean service experience built around clarity and speed.'
  },
  {
    title: 'Our purpose',
    text: 'We help customers get everyday jobs handled while giving service professionals a better way to find meaningful work.'
  }
];

const AboutUsScreen = () => (
  <Screen>
    <View style={styles.header}>
      <View style={styles.headerMark}>
        <Text style={styles.headerMarkText}>H</Text>
      </View>
      <Text style={styles.eyebrow}>About Hukoom</Text>
      <Text style={styles.title}>Local help with trust at the center</Text>
      <Text style={styles.subtitle}>
        Hukoom is designed as a modern service marketplace for home, work, and community needs.
      </Text>
    </View>

    <View style={styles.introCard}>
      <Text style={styles.introTitle}>What we stand for</Text>
      <Text style={styles.introText}>
        We believe service should feel organized, transparent, and human. From creating requests to
        matching with heroes, every part of Hukoom is shaped to reduce friction and build confidence.
      </Text>
    </View>

    <View style={styles.values}>
      {values.map((item) => (
        <View key={item.title} style={styles.valueCard}>
          <Text style={styles.valueTitle}>{item.title}</Text>
          <Text style={styles.valueText}>{item.text}</Text>
        </View>
      ))}
    </View>
  </Screen>
);

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 22,
    backgroundColor: colors.navy,
    gap: 7,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 4
  },
  headerMark: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface
  },
  headerMarkText: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900'
  },
  eyebrow: {
    color: colors.backgroundAlt,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0
  },
  title: {
    color: colors.surface,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    textAlign: 'center'
  },
  subtitle: {
    color: colors.backgroundAlt,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center'
  },
  introCard: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: colors.surface,
    gap: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 2
  },
  introTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900'
  },
  introText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21
  },
  values: {
    gap: 14
  },
  valueCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    gap: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 1
  },
  valueTitle: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0
  },
  valueText: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22
  }
});

export default AboutUsScreen;
