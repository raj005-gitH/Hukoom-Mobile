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
  form: {
    gap: 16
  }
});

export default CreateRequestScreen;
