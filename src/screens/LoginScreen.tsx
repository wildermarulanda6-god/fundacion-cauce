import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthLayout } from '@/components/AuthLayout';
import { FormField } from '@/components/FormField';
import type { AuthStackParamList } from '@/navigation/types';
import { loginSchema } from '@/schemas/auth';
import type { LoginValues } from '@/schemas/auth';
import { useAuthStore } from '@/store/useAuthStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: LoginScreenProps) {
  const { control, handleSubmit } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  });
  const { mutate, isPending, error } = useMutation({
    mutationFn: (values: LoginValues) => useAuthStore.getState().login(values),
  });

  const submit = handleSubmit((values) => mutate(values));
  const handlePress = () => {
    void submit();
  };

  return (
    <AuthLayout title="Fundación Cauce" subtitle="Inicia sesión para ver los proyectos">
      <FormField
        control={control}
        name="email"
        label="Correo"
        placeholder="demo@cauce.org"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <FormField control={control} name="password" label="Contraseña" secureTextEntry autoCapitalize="none" />
      {error ? <Text style={styles.error}>{error.message}</Text> : null}
      <Pressable
        onPress={handlePress}
        disabled={isPending}
        style={({ pressed }) => [styles.button, (pressed || isPending) && styles.pressed]}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>{isPending ? 'Entrando…' : 'Iniciar sesión'}</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Register')} style={styles.link} accessibilityRole="button">
        <Text style={styles.linkText}>¿No tienes cuenta? Regístrate</Text>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  error: { ...TYPOGRAPHY.label, color: COLORS.coral },
  button: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.cauce,
  },
  pressed: { opacity: 0.7 },
  buttonText: { ...TYPOGRAPHY.label, color: COLORS.papel },
  link: { alignItems: 'center', paddingVertical: SPACING.sm },
  linkText: { ...TYPOGRAPHY.label, color: COLORS.cauce },
});