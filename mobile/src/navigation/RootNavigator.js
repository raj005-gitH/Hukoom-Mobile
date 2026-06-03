import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AboutUsScreen from '../screens/about/AboutUsScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HeroRegistrationScreen from '../screens/hero/HeroRegistrationScreen';
import CreateRequestScreen from '../screens/requests/CreateRequestScreen';
import RequestsScreen from '../screens/requests/RequestsScreen';
import colors from '../theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabIcons = {
  Requests: '🏠',
  CreateRequest: '📝',
  HeroRegistration: '👤',
  AboutUs: 'ℹ️'
};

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
    screenOptions={({ route }) => ({
      headerStyle: {
        backgroundColor: colors.background,
        height: 36
      },
      headerShadowVisible: false,
      headerTitleAlign: 'center',
      headerTitleStyle: { color: colors.text, fontSize: 14, fontWeight: '800' },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelStyle: { fontSize: 11, fontWeight: '800', marginTop: 2 },
      tabBarItemStyle: {
        borderRadius: 18,
        marginHorizontal: 3,
        marginVertical: 6,
        paddingVertical: 4
      },
      tabBarStyle: {
        height: 72,
        paddingTop: 4,
        paddingBottom: 8,
        paddingHorizontal: 8,
        borderTopColor: colors.border,
        backgroundColor: colors.surface,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.06,
        shadowRadius: 14,
        elevation: 8
      },
      tabBarIcon: ({ focused, color }) => (
        <View
          style={{
            width: 28,
            height: 24,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: focused ? colors.primaryLight : 'transparent'
          }}
        >
          <Text style={{ color, fontSize: 16, fontWeight: '900' }}>
            {tabIcons[route.name] || ''}
          </Text>
        </View>
      )
    })}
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
      options={{ title: 'Profile', tabBarLabel: 'Profile' }}
    />
    <Tab.Screen
      name="AboutUs"
      component={AboutUsScreen}
      options={{ title: 'About Us', tabBarLabel: 'About' }}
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
