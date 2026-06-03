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
        <View style={styles.logoMark}>
          <Text style={styles.logoText}>H</Text>
        </View>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>
          Join Hukoom to book trusted services and manage every request in one place.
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
    marginTop: 16,
    padding: 22,
    borderRadius: 24,
    backgroundColor: colors.navy,
    gap: 10,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 4,
  },
  logoMark: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  logoText: {
    color: colors.primary,
    fontSize: 21,
    fontWeight: "900",
  },
  title: {
    color: colors.surface,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
  },
  subtitle: {
    color: colors.backgroundAlt,
    fontSize: 15,
    lineHeight: 22,
  },
  form: {
    marginTop: 0,
    padding: 18,
    borderRadius: 22,
    backgroundColor: colors.surface,
    gap: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 2,
  },
});

export default RegisterScreen;
