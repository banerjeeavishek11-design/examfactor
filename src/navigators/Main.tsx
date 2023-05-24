import React from 'react';
import { Example, Login, Category } from '../screens';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

// @refresh reset
const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="Home" component={Example} /> */}
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Category" component={Category} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
