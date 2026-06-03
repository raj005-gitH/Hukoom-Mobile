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
      <View style={styles.header}>
        <Text style={styles.brand}>Hukoom</Text>
        <Text style={styles.subtitle}>Local help, handled fast.</Text>
      </View>

      <View style={styles.form}>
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
  header: {
    marginTop: 36,
    gap: 8
  },
  brand: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 17
  },
  form: {
    marginTop: 24,
    gap: 16
  }
});

export default LoginScreen;
