import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import { useAuth } from '../../context/AuthContext';
import colors from '../../theme/colors';

const LoginScreen = ({ navigation }) => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async () => {
    setLoading(true);
    try {
      await login(form);
    } catch (error) {
      Alert.alert('Login failed', error.response?.data?.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.hero}>
        <View style={styles.brandRow}>
          <View style={styles.logoMark}>
            <Text style={styles.logoText}>H</Text>
          </View>
          <View>
            <Text style={styles.brand}>Hukoom</Text>
            <Text style={styles.brandMeta}>Service marketplace</Text>
          </View>
        </View>
        <Text style={styles.title}>Book trusted local help, fast.</Text>
        <Text style={styles.subtitle}>Manage home services, requests, and hero support from one clean workspace.</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>Welcome back</Text>
          <Text style={styles.formSubtitle}>Sign in to continue to your dashboard.</Text>
        </View>
        <TextField
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(value) => updateField('email', value)}
        />
        <TextField
          label="Password"
          secureTextEntry
          value={form.password}
          onChangeText={(value) => updateField('password', value)}
        />
        <Button title="Login" loading={loading} onPress={onSubmit} />
        <Button
          title="Create account"
          variant="secondary"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  hero: {
    marginTop: 20,
    padding: 22,
    borderRadius: 24,
    backgroundColor: colors.navy,
    gap: 18,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 4
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  logoMark: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface
  },
  logoText: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900'
  },
  brand: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '900'
  },
  brandMeta: {
    color: colors.backgroundAlt,
    fontSize: 13,
    fontWeight: '700'
  },
  title: {
    color: colors.surface,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900'
  },
  subtitle: {
    color: colors.backgroundAlt,
    fontSize: 15,
    lineHeight: 22
  },
  form: {
    marginTop: 4,
    padding: 18,
    borderRadius: 22,
    backgroundColor: colors.surface,
    gap: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 2
  },
  formHeader: {
    gap: 4
  },
  formTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900'
  },
  formSubtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20
  }
});

export default LoginScreen;
