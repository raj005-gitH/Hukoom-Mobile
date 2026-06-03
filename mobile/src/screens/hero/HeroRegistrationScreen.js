import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import colors from '../../theme/colors';

const HeroRegistrationScreen = () => {
  const { user, updateUser, logout } = useAuth();
  const [form, setForm] = useState({ services: '', city: '', bio: '' });
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        services: form.services.split(',').map((service) => service.trim()).filter(Boolean),
        city: form.city,
        bio: form.bio
      };
      const { data } = await api.post('/heroes/register', payload);
      await updateUser(data.user);
      Alert.alert('Hero profile ready', 'You can now accept open service requests.');
    } catch (error) {
      Alert.alert('Hero registration failed', error.response?.data?.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Hero registration</Text>
        <Text style={styles.subtitle}>
          {user?.role === 'hero'
            ? 'Update your availability profile.'
            : 'Become a hero and accept local service requests.'}
        </Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.userMeta}>{user?.email}</Text>
        <Text style={styles.badge}>{user?.role === 'hero' ? 'Hero' : 'User'}</Text>
      </View>

      <View style={styles.form}>
        <TextField
          label="Services"
          placeholder="Plumbing, electrical, cleaning"
          value={form.services}
          onChangeText={(value) => updateField('services', value)}
        />
        <TextField
          label="City"
          placeholder="Dubai"
          value={form.city}
          onChangeText={(value) => updateField('city', value)}
        />
        <TextField
          label="Bio"
          multiline
          placeholder="A short note about your experience"
          value={form.bio}
          onChangeText={(value) => updateField('bio', value)}
        />
        <Button
          title={user?.role === 'hero' ? 'Update hero profile' : 'Register as hero'}
          loading={loading}
          onPress={onSubmit}
        />
        <Button title="Logout" variant="secondary" onPress={logout} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    gap: 8
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16
  },
  panel: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 16,
    gap: 6
  },
  userName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  userMeta: {
    color: colors.muted
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    color: colors.primary,
    fontWeight: '800'
  },
  form: {
    gap: 16
  }
});

export default HeroRegistrationScreen;
