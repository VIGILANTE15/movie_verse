import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';
import { validateRegister } from '../../utils/validation';

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleRegister = async () => {
    const error = validateRegister(form);
    if (error) {
      Alert.alert('Validasi gagal', error);
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      navigation.navigate('MainTabs');
    } catch (err) {
      Alert.alert('Register gagal', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <TextInput placeholder="Nama" placeholderTextColor={colors.mutedText} style={styles.input} value={form.name} onChangeText={(text) => updateField('name', text)} />
      <TextInput autoCapitalize="none" keyboardType="email-address" placeholder="Email" placeholderTextColor={colors.mutedText} style={styles.input} value={form.email} onChangeText={(text) => updateField('email', text)} />
      <TextInput placeholder="Password" placeholderTextColor={colors.mutedText} secureTextEntry style={styles.input} value={form.password} onChangeText={(text) => updateField('password', text)} />
      <TextInput placeholder="Konfirmasi password" placeholderTextColor={colors.mutedText} secureTextEntry style={styles.input} value={form.confirmPassword} onChangeText={(text) => updateField('confirmPassword', text)} />
      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={submitting}>
        <Text style={styles.buttonText}>{submitting ? 'Loading...' : 'Register'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 24,
  },
  input: {
    backgroundColor: colors.input,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    marginBottom: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginTop: 8,
    paddingVertical: 14,
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
});
