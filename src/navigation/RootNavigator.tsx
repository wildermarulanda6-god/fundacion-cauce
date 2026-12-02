import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoadingState } from '@/components/LoadingState';
import { BeneficiariesScreen } from '@/screens/BeneficiariesScreen';
import { DonorsScreen } from '@/screens/DonorsScreen';
import { FavoritesScreen } from '@/screens/FavoritesScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { LoginScreen } from '@/screens/LoginScreen';
import { ProjectDetailScreen } from '@/screens/ProjectDetailScreen';
import { ProjectFormScreen } from '@/screens/ProjectFormScreen';
import { RegisterScreen } from '@/screens/RegisterScreen';
import { ReportsScreen } from '@/screens/ReportsScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';
import { COLORS } from '@/theme';
import type { AuthStackParamList, RootStackParamList, TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

const headerOptions = {
  headerStyle: { backgroundColor: COLORS.cauce },
  headerTintColor: COLORS.papel,
  headerTitleStyle: { fontWeight: '700' as const },
};

function Tabs() {
  const favoriteCount = useAppStore((state) => state.favoriteIds.length);

  return (
    <Tab.Navigator
      screenOptions={{
        ...headerOptions,
        tabBarActiveTintColor: COLORS.cauce,
        tabBarInactiveTintColor: COLORS.pizarra,
        tabBarIcon: () => null,
        tabBarIconStyle: styles.hiddenIcon,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen name="Projects" component={HomeScreen} options={{ title: 'Proyectos', headerShown: false }} />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Favoritos', tabBarBadge: favoriteCount > 0 ? favoriteCount : undefined }}
      />
      <Tab.Screen name="Donors" component={DonorsScreen} options={{ title: 'Donantes' }} />
      <Tab.Screen name="Beneficiaries" component={BeneficiariesScreen} options={{ title: 'Beneficiarios' }} />
      <Tab.Screen name="Reports" component={ReportsScreen} options={{ title: 'Informes' }} />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="ProjectDetail" component={ProjectDetailScreen} options={{ title: 'Proyecto' }} />
      <Stack.Screen
        name="ProjectForm"
        component={ProjectFormScreen}
        options={({ route }) => ({ title: route.params?.projectId ? 'Editar proyecto' : 'Nuevo proyecto' })}
      />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Ajustes' }} />
    </Stack.Navigator>
  );
}

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

export function RootNavigator() {
  const status = useAuthStore((state) => state.status);

  useEffect(() => {
    void useAuthStore.getState().restoreSession();
  }, []);

  if (status === 'loading') {
    return <LoadingState />;
  }

  return <NavigationContainer>{status === 'signedIn' ? <AppNavigator /> : <AuthNavigator />}</NavigationContainer>;
}

const styles = StyleSheet.create({
  hiddenIcon: { display: 'none' },
  tabLabel: { fontSize: 13, fontWeight: '600', paddingBottom: 6 },
});