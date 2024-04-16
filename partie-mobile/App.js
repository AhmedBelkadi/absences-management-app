import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from './src/screens/SplashScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ClassesScreen from './src/screens/ClassesScreen';
import AbsencesScreen from './src/screens/AbsencesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome';
import NavigationService from './NavigationService'; 
import EditScreen from './src/screens/EditScreen';
import ClassScreen from './src/screens/ClassScreen';
import ScanQrCodeScreen from './src/screens/ScanQrCodeScreen';
import { LogBox } from 'react-native';

LogBox.ignoreAllLogs();


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const App = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      NavigationService.navigate('Welcome'); 
    }, 4000);
  
    return () => clearTimeout(timer); 
  }, []);

  return (
    <NavigationContainer ref={NavigationService.setTopLevelNavigator}>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false ,gestureEnabled: false}} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false  ,gestureEnabled: false}} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false  ,gestureEnabled: false}} />
        <Stack.Screen name="Home" component={HomeTabNavigator} options={{ headerShown: false  ,gestureEnabled: false}} />  
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false  ,gestureEnabled: false}} />        
      
          <Stack.Screen name="Edit" component={EditScreen}  options={{ headerShown: false  ,gestureEnabled: false}} />
          <Stack.Screen name="Class" component={ClassScreen} />
          <Stack.Screen name="ScanQrCodeScreen" component={ScanQrCodeScreen} options={{ headerShown: false  ,gestureEnabled: false}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const HomeTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home';
          } else if (route.name === 'Classes') {
            iconName = focused ? 'book' : 'book';
          } 
          else if (route.name === 'Scan Qr Code') {
            iconName = focused ? 'qrcode' : 'qrcode';
          } 
          else if (route.name === 'Absences') {
            iconName = focused ? 'calendar' : 'calendar';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'user' : 'user';
          }

          // Return the corresponding icon component
          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
      tabBarOptions={{
        activeTintColor: '#042552',
        inactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Classes" component={ClassesScreen} />
      <Tab.Screen name="Scan Qr Code" component={ScanQrCodeScreen} options={{ headerShown: false  ,gestureEnabled: false}} />
      <Tab.Screen name="Absences" component={AbsencesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />


    </Tab.Navigator>
  );
};

export default App;

