import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
// import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import WelcomeScreen from './screens/WelcomeScreen';
import UserScreen from './screens/UserScreen';

// const Drawer = createDrawerNavigator();
const BottomTab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* <Drawer.Navigator screenOptions={{ */}
      <BottomTab.Navigator screenOptions={{
        headerStyle: {
          backgroundColor: '#3c0a6b'
        },
        headerTintColor: 'white',
        tabBarActiveTintColor: '#3c0a6b',
        // drawerActiveBackgroundColor: '#f0e1ff',
        // drawerActiveTintColor: '#3c0a6b',
        // drawerStyle: {
        //   backgroundColor: '#ccc'
        // }
      }}>
        {/* <Drawer.Screen */}
        <BottomTab.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{
            // drawerLabel: "Welcome Screen",
            // drawerIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} />
            tabBarIcon: ({color, size}) => (
              <Ionicons name="home" color={color} size={size} />
            ),
          }}
        />
        {/* <Drawer.Screen */}
        <BottomTab.Screen
          name="User"
          component={UserScreen}
          options={{
            // drawerLabel: "User Screen",
            // drawerIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} />
            tabBarIcon: ({color, size}) => (
              <Ionicons name="person" color={color} size={size} />
            ),
          }}
        />
      </BottomTab.Navigator>
      {/* </Drawer.Navigator> */}
    </NavigationContainer>
  );
}