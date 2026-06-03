import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import api from '../../services/api';
import colors from '../../theme/colors';

const initialForm = {
  title: '',
  category: '',
  location: '',
  description: ''
};

const CreateRequestScreen = ({ navigation }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async () => {
    setLoading(true);
    try {
      await api.post('/requests', form);
      setForm(initialForm);
      Alert.alert('Request created', 'Heroes can now view and accept your request.');
      navigation.navigate('Requests');
    } catch (error) {
      Alert.alert('Could not create request', error.response?.data?.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerMark}>
          <Text style={styles.headerMarkText}>+</Text>
        </View>
        <Text style={styles.eyebrow}>New booking</Text>
        <Text style={styles.title}>Create service request</Text>
        <Text style={styles.subtitle}>Describe the job clearly so the right hero can accept it.</Text>
      </View>

      <View style={styles.form}>
        <TextField
          label="Title"
          placeholder="Fix leaking sink"
          value={form.title}
          onChangeText={(value) => updateField('title', value)}
        />
        <TextField
          label="Category"
          placeholder="Plumbing"
          value={form.category}
          onChangeText={(value) => updateField('category', value)}
        />
        <TextField
          label="Location"
          placeholder="Building, street, city"
          value={form.location}
          onChangeText={(value) => updateField('location', value)}
        />
        <TextField
          label="Description"
          multiline
          placeholder="What needs to be done?"
          value={form.description}
          onChangeText={(value) => updateField('description', value)}
        />
        <Button title="Create request" loading={loading} onPress={onSubmit} />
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
    fontSize: 22,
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

export default CreateRequestScreen;
