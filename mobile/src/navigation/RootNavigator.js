import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HeroRegistrationScreen from '../screens/hero/HeroRegistrationScreen';
import CreateRequestScreen from '../screens/requests/CreateRequestScreen';
import RequestsScreen from '../screens/requests/RequestsScreen';
import colors from '../theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: colors.background }
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

const AppTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.surface },
      headerTitleStyle: { color: colors.text },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { borderTopColor: colors.border }
    }}
  >
    <Tab.Screen
      name="Requests"
      component={RequestsScreen}
      options={{ title: 'Requests', tabBarLabel: 'Requests' }}
    />
    <Tab.Screen
      name="CreateRequest"
      component={CreateRequestScreen}
      options={{ title: 'Create Request', tabBarLabel: 'Create' }}
    />
    <Tab.Screen
      name="HeroRegistration"
      component={HeroRegistrationScreen}
      options={{ title: 'Hero Registration', tabBarLabel: 'Hero' }}
    />
  </Tab.Navigator>
);

const RootNavigator = () => {
  const { isAuthenticated, isBootstrapping } = useAuth();

  if (isBootstrapping) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return isAuthenticated ? <AppTabs /> : <AuthStack />;
};

export default RootNavigator;
