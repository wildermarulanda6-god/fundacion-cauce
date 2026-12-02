import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthLayout } from '@/components/AuthLayout';
import { FormField } from '@/components/FormField';
import type { AuthStackParamList } from '@/navigation/types';
import { registerSchema } from '@/schemas/auth';
import type { RegisterValues } from '@/schemas/auth';
import { useAuthStore } from '@/store/useAuthStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';

type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { control, handleSubmit } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    mode: 'onTouched',
  });
  const { mutate, isPending, error } = useMutation({
    mutationFn: (values: RegisterValues) =>
      useAuthStore.getState().register({ name: values.name, email: values.email, password: values.password }),
  });

  const submit = handleSubmit((values) => mutate(values));
  const handlePress = () => {
    void submit();
  };

  return (
    <AuthLayout title="Crear cuenta" subtitle="Únete a Fundación Cauce">
      <FormField control={control} name="name" label="Nombre" placeholder="Tu nombre completo" />
      <FormField
        control={control}
        name="email"
        label="Correo"
        placeholder="tucorreo@ejemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <FormField control={control} name="password" label="Contraseña" secureTextEntry autoCapitalize="none" />
      <FormField
        control={control}
        name="confirmPassword"
        label="Repite la contraseña"
        secureTextEntry
        autoCapitalize="none"
      />
      {error ? <Text style={styles.error}>{error.message}</Text> : null}
      <Pressable
        onPress={handlePress}
        disabled={isPending}
        style={({ pressed }) => [styles.button, (pressed || isPending) && styles.pressed]}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>{isPending ? 'Creando…' : 'Crear cuenta'}</Text>
      </Pressable>
      <Pressable onPress={() => navigation.goBack()} style={styles.link} accessibilityRole="button">
        <Text style={styles.linkText}>Ya tengo cuenta</Text>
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