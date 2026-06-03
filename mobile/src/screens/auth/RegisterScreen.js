import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import Button from "../../components/Button";
import Screen from "../../components/Screen";
import TextField from "../../components/TextField";
import { useAuth } from "../../context/AuthContext";
import colors from "../../theme/colors";

const RegisterScreen = ({ navigation }) => {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async () => {
    setLoading(true);
    try {
      await register(form);
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("MESSAGE:", error.message);
      console.log("RESPONSE:", error.response?.data);

      Alert.alert(
        "Registration Failed",
        JSON.stringify(error.response?.data || error.message),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>
          Start as a user, then become a hero anytime.
        </Text>
      </View>

      <View style={styles.form}>
        <TextField
          label="Name"
          value={form.name}
          onChangeText={(value) => updateField("name", value)}
        />
        <TextField
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(value) => updateField("email", value)}
        />
        <TextField
          label="Phone"
          keyboardType="phone-pad"
          value={form.phone}
          onChangeText={(value) => updateField("phone", value)}
        />
        <TextField
          label="Password"
          secureTextEntry
          value={form.password}
          onChangeText={(value) => updateField("password", value)}
        />
        <Button title="Register" loading={loading} onPress={onSubmit} />
        <Button
          title="Back to login"
          variant="secondary"
          onPress={() => navigation.goBack()}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
  },
  form: {
    marginTop: 18,
    gap: 16,
  },
});

export default RegisterScreen;
