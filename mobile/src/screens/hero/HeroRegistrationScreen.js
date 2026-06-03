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
        <View style={styles.headerMark}>
          <Text style={styles.headerMarkText}>★</Text>
        </View>
        <Text style={styles.eyebrow}>Hero profile</Text>
        <Text style={styles.title}>Hero registration</Text>
        <Text style={styles.subtitle}>
          {user?.role === 'hero'
            ? 'Update your availability profile.'
            : 'Become a hero and accept local service requests.'}
        </Text>
      </View>

      <View style={styles.panel}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'H'}</Text>
        </View>
        <View style={styles.userBlock}>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userMeta}>{user?.email}</Text>
          <Text style={styles.badge}>{user?.role === 'hero' ? 'Verified hero' : 'Customer account'}</Text>
        </View>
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
    fontSize: 20,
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
  panel: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 18,
    gap: 14,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 2
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryLight
  },
  avatarText: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900'
  },
  userBlock: {
    flex: 1,
    gap: 5
  },
  userName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900'
  },
  userMeta: {
    color: colors.muted,
    fontSize: 13
  },
  badge: {
    alignSelf: 'flex-start',
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999
  },
  form: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: colors.surface,
    gap: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 2
  }
});

export default HeroRegistrationScreen;
