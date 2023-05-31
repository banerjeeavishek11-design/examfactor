import React from 'react';
import { Example, Login, Category, LandingAssessment, ProductInfosite, ProductInfositeAfterEnroll, Instructions, Demo, CountdownScreen } from '../screens';
import { createStackNavigator } from '@react-navigation/stack';
import UnauthorizedStack from './UnauthorizedStack';
import AuthorizedStack from './AuthorizecStack';
import { Assessment } from '../components';
const Stack = createStackNavigator();

// @refresh reset
const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UnauthorizedStack" component={UnauthorizedStack} />
      <Stack.Screen name="Category" component={Category} />
      <Stack.Screen name="ProductInfositeBeforeEnroll" component={ProductInfosite} />
      <Stack.Screen name="ProductInfositeAfterEnroll" component={ProductInfositeAfterEnroll} />
      <Stack.Screen name="Demo" component={Demo} />
      <Stack.Screen name="CountdownScreen" component={CountdownScreen} />
      <Stack.Screen name="Assessment" component={Assessment} />
      <Stack.Screen name="Instructions" component={Instructions} />

      {/* <Stack.Screen name="AuthorizedStack" component={AuthorizedStack} /> */}
    </Stack.Navigator>
  );
};

export default MainNavigator;
